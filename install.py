from pathlib import Path
import hashlib, json, os, shutil, sys, subprocess, tempfile, time

HERE = Path(__file__).resolve().parent
TARGET = Path(os.environ.get('OPENTANDEM_ASAR','C:/Program Files/OpenTandem/resources/app.asar'))
EXE = Path(os.environ.get('OPENTANDEM_EXE','C:/Program Files/OpenTandem/OpenTandem.exe'))
SC_DIR = Path(os.environ.get('STARCURTAIN_DIR','.'))
SC_EXE = SC_DIR / 'StarCurtain.exe'
SC_BAK = SC_DIR / 'StarCurtain.exe.bak-before-underlay'
SC_NEW = HERE / 'StarCurtain-v33.exe'
HASHES = json.loads((HERE / 'hashes.json').read_text(encoding='utf-8'))


def sha256(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def allowed_hashes():
    s = {HASHES['before'], HASHES['patched']}
    for h in HASHES.get('previous', []):
        s.add(h)
    return s


def apply_mode(dst: Path, mode: str):
    if mode == 'r':
        src = HERE / 'before.asar'
        expected = HASHES['before']
        label = '升级前备份（七曜彩虹 MAX + 桌面增强）'
    else:
        src = HERE / 'with-dark-prism.asar'
        expected = HASHES['patched']
        label = '双模式 v3.5：可调炫彩琉璃玻璃（星幕实时调透明/模糊）+ 输入框纯白字 + 未来圆SC + 1920×1080 居中'

    if not src.is_file():
        raise FileNotFoundError(f'缺少补丁包: {src}')
    data = src.read_bytes()
    if hashlib.sha256(data).hexdigest() != expected:
        raise ValueError(f'补丁包校验失败: {src.name}')

    current = dst.read_bytes()
    if hashlib.sha256(current).hexdigest() not in allowed_hashes():
        raise ValueError('检测到 OpenTandem 的 app.asar 已发生变化（可能已升级），已保留现状未覆写。')

    if current == data:
        return label, True

    with tempfile.NamedTemporaryFile(dir=dst.parent, delete=False) as tf:
        tf.write(data)
        tmp = Path(tf.name)
    try:
        if tmp.read_bytes() != data or dst.read_bytes() != current:
            raise ValueError('写入期间文件发生变化，已中止。')
        os.replace(tmp, dst)
        if dst.read_bytes() != data:
            raise ValueError('替换后校验未通过。')
    finally:
        tmp.unlink(missing_ok=True)
    return label, False


def sync_starcurtain_exe(mode: str):
    """同步更新或回滚外置星幕程序 StarCurtain.exe（纯独立托盘工具，不影响 OpenTandem 会话）"""
    if not SC_DIR.is_dir():
        return
    src = SC_BAK if mode == 'r' else SC_NEW
    if not src.is_file():
        return
    if SC_EXE.is_file() and sha256(SC_EXE) == sha256(src):
        return
    try:
        subprocess.run(['taskkill', '/F', '/IM', 'StarCurtain.exe'], capture_output=True)
        time.sleep(0.5)
        if mode != 'r' and SC_EXE.is_file() and not SC_BAK.is_file():
            shutil.copy2(SC_EXE, SC_BAK)
        shutil.copy2(src, SC_EXE)
        print(f'[成功] 已同步{"回滚" if mode == "r" else "升级"} StarCurtain.exe（支持底层交棒 + 背景/玻璃不透明度与模糊度实时滑块）')
        subprocess.Popen([str(SC_EXE)], cwd=str(SC_DIR), close_fds=True)
    except Exception as ex:
        print(f'[提示] 自动同步 StarCurtain.exe 未完成（不影响 OpenTandem 底层背景生效）：{ex}')


if '--test' in sys.argv:
    with tempfile.TemporaryDirectory() as td:
        q = Path(td) / 'app.asar'
        q.write_bytes((HERE / 'before.asar').read_bytes())
        assert sha256(q) == HASHES['before']
        apply_mode(q, '1')
        assert sha256(q) == HASHES['patched']
        apply_mode(q, 'r')
        assert sha256(q) == HASHES['before']
        apply_mode(q, '1')
        assert sha256(q) == HASHES['patched']
    print('SELF-TEST OK: before -> v3.5 -> before -> v3.5')
    sys.exit(0)

print('================================================================')
print('  OpenTandem · 双模式可调炫彩琉璃玻璃 + 星幕底层直嵌安装器 v3.5')
print('  纯白输入字 · 托盘/设置窗实时调玻璃透明度与模糊度 · 未来圆SC')
print('================================================================')
print('请先从右下角系统托盘完全退出 OpenTandem，再继续操作。')
print('  [回车] / 1 : 安装/升级到 v3.5（可调炫彩玻璃 + 纯白输入字 + 1920×1080）')
print('  R          : 一键回滚至安装前状态（保留七曜彩虹 MAX 与桌面增强）')
choice = input('请输入选项后回车: ').strip().lower() or '1'
if choice not in ('1', 'r'):
    print('已取消。')
    sys.exit(0)

try:
    label, already = apply_mode(TARGET, choice)
except PermissionError:
    print('\n[提示] app.asar 正在被占用！请确认已从右下角系统托盘彻底退出 OpenTandem，再双击重试。')
    sys.exit(1)
except Exception as e:
    print(f'\n[错误] {e}')
    sys.exit(1)

print(f'\n[成功] {"当前已是 " if already else "已切换为 "}{label}（SHA256 校验通过）！')
sync_starcurtain_exe(choice)
if EXE.is_file():
    subprocess.Popen([str(EXE)], cwd=str(EXE.parent), close_fds=True)
    print('正在为你重新启动 OpenTandem...')
