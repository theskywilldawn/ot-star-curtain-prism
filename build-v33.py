# -*- coding: utf-8 -*-
"""
OpenTandem · 双模式《星刃棱镜 / 冰晶玻璃》+ 星幕真底层直嵌 v3.3.0 全自动打包与校验脚本
严格遵循 opentandem-theme-craft 安全打包铁律：
  1) 保留前 39 个文件及原始 gap 字节零变动（other_files_changed == 0）
  2) 从 main.cjs 偏移 (7768683) 原地写入补丁后的 main.cjs + web-preload.cjs
  3) 重算 Chromium Pickle 头与 4MB 分块 SHA256 integrity，逐一校验全部 41 个文件
  4) 运行 node --check（独立主题 + main.cjs + 4.5MB web-preload.cjs）+ 核心标记校验 + install.py --test
"""

from pathlib import Path
import hashlib, json, os, shutil, struct, subprocess, sys, tempfile

sys.path.insert(0, str(Path(__file__).resolve().parent))
from patch_main_underlay import patch_main_cjs

WORK_DIR = Path(__file__).resolve().parent
PKG_DIR = Path(os.environ.get('OPENTANDEM_THEME_DIR', str(Path(__file__).resolve().parent / 'package')))
CURRENT_ASAR = Path(os.environ.get('OPENTANDEM_ASAR','C:/Program Files/OpenTandem/resources/app.asar'))
BEFORE_ASAR = PKG_DIR / 'before.asar'
OUT_ASAR = PKG_DIR / 'with-dark-prism.asar'
HASHES_JSON = PKG_DIR / 'hashes.json'
INSTALL_PY = PKG_DIR / 'install.py'

TEMPLATE_JS = WORK_DIR / 'starcurtain-prism-dual-template.js'
ASSETS_JSON = WORK_DIR / 'dark-parts-b64.json'
COMPILED_JS = WORK_DIR / 'starcurtain-prism-dual.js'

STARCURTAIN_STAGED_EXE = Path(os.environ.get('STARCURTAIN_STAGED_EXE','StarCurtain.exe'))
PKG_STARCURTAIN_EXE = PKG_DIR / 'StarCurtain-v33.exe'

BLOCK_SIZE = 4 * 1024 * 1024


def sha256_bytes(b: bytes) -> str:
    return hashlib.sha256(b).hexdigest()


def compute_integrity(data: bytes) -> dict:
    blocks = []
    if len(data) == 0:
        blocks.append(sha256_bytes(b''))
    else:
        for i in range(0, len(data), BLOCK_SIZE):
            blocks.append(sha256_bytes(data[i:i + BLOCK_SIZE]))
    return {
        'algorithm': 'SHA256',
        'hash': sha256_bytes(data),
        'blockSize': BLOCK_SIZE,
        'blocks': blocks,
    }


def read_asar(path: Path):
    raw = path.read_bytes()
    hsize_pickle = struct.unpack('<I', raw[4:8])[0]
    hdr_str_len = struct.unpack('<I', raw[12:16])[0]
    hdr = json.loads(raw[16:16 + hdr_str_len].decode('utf-8'))
    base_off = 8 + hsize_pickle
    payload = raw[base_off:]
    return hdr, payload


def build_asar_bytes(hdr: dict, payload: bytes) -> bytes:
    hdr_bytes = json.dumps(hdr, separators=(',', ':'), ensure_ascii=False).encode('utf-8')
    pad = (4 - (len(hdr_bytes) % 4)) % 4
    padded_hdr = hdr_bytes + (b'\x00' * pad)
    # Chromium Pickle:
    # [0..4]  = 4 (size of outer pickle header payload)
    # [4..8]  = len(padded_hdr) + 8 (total size of inner pickle)
    # [8..12] = len(padded_hdr) + 4 (inner pickle payload size)
    # [12..16]= len(hdr_bytes) (string byte length)
    header = struct.pack('<IIII', 4, len(padded_hdr) + 8, len(padded_hdr) + 4, len(hdr_bytes)) + padded_hdr
    return header + payload


def walk_files(node: dict, prefix: str = ''):
    out = {}
    for k, v in node.get('files', {}).items():
        full = f'{prefix}/{k}' if prefix else k
        if 'files' in v:
            out.update(walk_files(v, full))
        else:
            out[full] = v
    return out


def verify_asar_integrity(asar_path: Path, ref_asar_path: Path, allowed_changed: set):
    hdr, payload = read_asar(asar_path)
    ref_hdr, ref_payload = read_asar(ref_asar_path)
    files = walk_files(hdr)
    ref_files = walk_files(ref_hdr)
    assert set(files.keys()) == set(ref_files.keys()), '文件清单不一致！'
    other_changed = 0
    for name, meta in files.items():
        off = int(meta['offset'])
        sz = int(meta['size'])
        chunk = payload[off:off + sz]
        assert len(chunk) == sz, f'{name} 长度截断'
        integ = meta.get('integrity')
        assert integ, f'{name} 缺少 integrity'
        expected = compute_integrity(chunk)
        assert integ['hash'] == expected['hash'], f'{name} hash 不匹配'
        assert integ['blocks'] == expected['blocks'], f'{name} blocks 不匹配'
        if name not in allowed_changed:
            rmeta = ref_files[name]
            rchunk = ref_payload[int(rmeta['offset']):int(rmeta['offset']) + int(rmeta['size'])]
            if chunk != rchunk or meta['offset'] != rmeta['offset']:
                other_changed += 1
                print(f'  [WARN] unexpected change: {name}')
    assert other_changed == 0, f'发现 {other_changed} 个无关文件被改动！'
    print(f'[OK] ASAR 全量完整性校验通过：{len(files)} 个文件 SHA256/分块全绿，other_files_changed == 0')


def node_check_bytes(label: str, content: bytes, suffix: str = '.cjs'):
    with tempfile.NamedTemporaryFile('wb', suffix=suffix, delete=False) as tf:
        tf.write(content)
        tmp = tf.name
    try:
        r = subprocess.run(['node', '--check', tmp], capture_output=True, text=True)
        if r.returncode != 0:
            raise RuntimeError(f'node --check 失败 ({label}):\n{r.stderr}')
        print(f'[OK] node --check ({label}): {len(content):,} bytes')
    finally:
        os.unlink(tmp)


def main():
    # 1. 编译最新 v3.3 主题脚本
    tpl = TEMPLATE_JS.read_text(encoding='utf-8')
    assets = ASSETS_JSON.read_text(encoding='utf-8').strip()
    assert '__ASSETS_JSON__' in tpl
    theme_js_str = tpl.replace('__ASSETS_JSON__', assets, 1)
    COMPILED_JS.write_text(theme_js_str, encoding='utf-8')
    node_check_bytes('starcurtain-prism-dual.js', theme_js_str.encode('utf-8'), '.js')

    # 2. 从当前 app.asar（保留 v3.2 全部增强）提取 main.cjs 与 web-preload.cjs
    hdr, payload = read_asar(CURRENT_ASAR)
    files = walk_files(hdr)
    main_meta = files['main.cjs']
    wp_meta = files['web-preload.cjs']
    main_off = int(main_meta['offset'])
    wp_off = int(wp_meta['offset'])
    assert main_off + int(main_meta['size']) == wp_off, 'main.cjs 与 web-preload.cjs 不连续'
    assert wp_off + int(wp_meta['size']) == len(payload), 'web-preload.cjs 不在 payload 末尾'

    # 确认前 39 个文件都在 main_off 之前
    for name, meta in files.items():
        if name not in ('main.cjs', 'web-preload.cjs'):
            assert int(meta['offset']) + int(meta['size']) <= main_off, f'{name} 越过 main_off!'

    orig_main_str = payload[main_off:main_off + int(main_meta['size'])].decode('utf-8')
    orig_wp_str = payload[wp_off:wp_off + int(wp_meta['size'])].decode('utf-8')

    # 3. 给 main.cjs 打上星幕底层视频协议 + 配置实时同步补丁
    new_main_str = patch_main_cjs(orig_main_str)
    new_main_bytes = new_main_str.encode('utf-8')
    node_check_bytes('patched main.cjs', new_main_bytes, '.cjs')

    # 4. 替换 web-preload.cjs 末尾的旧版星刃棱镜引擎为 v3.3.0（100% 保留前半段全部补丁！）
    split_markers = [
        '\n// OpenTandem · 双模式《星刃棱镜',
        '\n// OpenTandem · 深色《星刃棱镜',
    ]
    cut_idx = -1
    for mk in split_markers:
        pos = orig_wp_str.rfind(mk)
        if pos >= 0:
            cut_idx = pos
            break
    assert cut_idx > 4_000_000, f'未在 web-preload.cjs 末尾定位到主题引擎起点 (cut_idx={cut_idx})'
    wp_prefix = orig_wp_str[:cut_idx]
    new_wp_str = wp_prefix + '\n' + theme_js_str + '\n'
    new_wp_bytes = new_wp_str.encode('utf-8')
    node_check_bytes('merged web-preload.cjs', new_wp_bytes, '.cjs')

    # 5. 核心标记全量检查
    required_main_markers = [
        'ot-starcurtain',
        'registerSchemesAsPrivileged',
        'otsc:state',
        'otsc:update',
        'glassOpacity',
        'glassBlur',
        'OT-WINDOW-SIZE-BEGIN',
        '1080 + TITLEBAR_HEIGHT',
        'zy:stats',
        'zy:mic',
        'desktop:zy-dsh-ys',
    ]
    for mk in required_main_markers:
        assert mk in new_main_str, f'main.cjs 缺少标记: {mk}'

    required_wp_markers = [
        "__OT_DARK_PRISM_THEME__ = '3.5.0'",
        'OTDP-Weilaiyuan',
        '未来圆SC Medium',
        '--otdp-glass-blur',
        'applyGlassPrefs',
        '__OT_STARCURTAIN_CINEMA_MAX__',
        'otdp-zy-bridge',
        'AGY_CLI_AUTO_COMPACT_OVERRIDE',
        'otdp-bg-stage',
        'otdp-bg-video',
        'otsc:state',
        '27445',
    ]
    for mk in required_wp_markers:
        assert mk in new_wp_str, f'web-preload.cjs 缺少标记: {mk}'
    print('[OK] 全部核心标记核验通过（main.cjs 11项 + web-preload.cjs 12项）')

    # 6. 原地组装新 payload 并重算 header & integrity
    new_payload = payload[:main_off] + new_main_bytes + new_wp_bytes
    new_wp_off = main_off + len(new_main_bytes)

    hdr['files']['main.cjs']['offset'] = str(main_off)
    hdr['files']['main.cjs']['size'] = len(new_main_bytes)
    hdr['files']['main.cjs']['integrity'] = compute_integrity(new_main_bytes)

    hdr['files']['web-preload.cjs']['offset'] = str(new_wp_off)
    hdr['files']['web-preload.cjs']['size'] = len(new_wp_bytes)
    hdr['files']['web-preload.cjs']['integrity'] = compute_integrity(new_wp_bytes)

    asar_bytes = build_asar_bytes(hdr, new_payload)
    OUT_ASAR.write_bytes(asar_bytes)
    new_hash = sha256_bytes(asar_bytes)
    print(f'[OK] 写出新 ASAR: {OUT_ASAR} ({len(asar_bytes):,} bytes, sha256={new_hash})')

    # 7. 全量 41 文件完整性校验（对比 CURRENT_ASAR）
    verify_asar_integrity(OUT_ASAR, CURRENT_ASAR, {'main.cjs', 'web-preload.cjs'})

    # 8. 复制编译好的新版 StarCurtain.exe 到安装包目录
    if STARCURTAIN_STAGED_EXE.is_file():
        shutil.copy2(STARCURTAIN_STAGED_EXE, PKG_STARCURTAIN_EXE)
        print(f'[OK] 已同步新版 StarCurtain.exe 到安装包: {PKG_STARCURTAIN_EXE}')

    # 9. 更新 hashes.json（把旧 patched 压入 previous 链）
    hashes = json.loads(HASHES_JSON.read_text(encoding='utf-8'))
    prev = list(hashes.get('previous', []))
    old_patched = hashes.get('patched')
    if old_patched and old_patched != new_hash and old_patched not in prev:
        prev.append(old_patched)
    cur_live_hash = sha256_bytes(CURRENT_ASAR.read_bytes())
    if cur_live_hash not in prev and cur_live_hash != hashes.get('before') and cur_live_hash != new_hash:
        prev.append(cur_live_hash)
    hashes['patched'] = new_hash
    hashes['previous'] = prev
    if PKG_STARCURTAIN_EXE.is_file():
        hashes['starcurtain_v33'] = sha256_bytes(PKG_STARCURTAIN_EXE.read_bytes())
    HASHES_JSON.write_text(json.dumps(hashes, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'[OK] 已更新 hashes.json (previous={len(prev)} 条历史哈希)')

    # 10. 更新 install.py（原子替换 app.asar + 同步更新/回滚 StarCurtain.exe）
    install_code = r'''from pathlib import Path
import hashlib, json, os, shutil, sys, subprocess, tempfile, time

HERE = Path(__file__).resolve().parent
TARGET = Path(r'F:\OpenTandem\resources\app.asar')
EXE = Path(r'F:\OpenTandem\OpenTandem.exe')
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
'''
    INSTALL_PY.write_text(install_code, encoding='utf-8')

    # 11. 跑 install.py --test 双向哈希自测
    r = subprocess.run([sys.executable, str(INSTALL_PY), '--test'], capture_output=True, text=True)
    print(r.stdout.strip())
    if r.returncode != 0:
        raise RuntimeError(f'install.py --test 失败:\n{r.stderr}')


if __name__ == '__main__':
    main()
