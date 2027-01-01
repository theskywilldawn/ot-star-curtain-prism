# OT 星幕棱镜美化（Star Curtain Prism）

OpenTandem 桌面端的社区主题：双模式「星幕棱镜」——浅色「冰晶玻璃」与深色「星刃棱镜」。

- 流光玻璃面板、可调不透明度 / 模糊度
- 星幕背景真底层直嵌（`#otdp-bg-stage`）
- 七曜彩虹效率条、透明晶刃 `<img>` 部件
- 未来圆 SC 字体、27px 字体上限
- 星幕托盘 / 设置窗滑块实时联动

> 社区作品，不是 OpenTandem 官方主题。

## 文件

| 文件 | 说明 |
|---|---|
| `starcurtain-prism-dual-template.js` | 主题源码模板（v3.5 双模式） |
| `starcurtain-prism-dual.js` | 编译后版本（内嵌贴图） |
| `starcurtain-dark-prism*.js` | 早期深色版 |
| `dark-parts-b64.json` | 贴图资源（base64） |
| `patch_main_underlay.py` | 主进程补丁模块（星幕底层视频协议 + 配置同步） |
| `build-v33.py` | 打包与校验脚本：在 app.asar 上写入补丁并重算 SHA256 完整性 |
| `install.py` | 安装 / 回滚 |

## 环境变量

| 变量 | 说明 |
|---|---|
| `OPENTANDEM_ASAR` | OpenTandem 的 `resources/app.asar` |
| `OPENTANDEM_EXE` | OpenTandem 主程序 |
| `OPENTANDEM_THEME_DIR` | 打包输出目录（默认 `./package`） |
| `STARCURTAIN_DIR` | StarCurtain（星幕托盘）目录 |
| `STARCURTAIN_STAGED_EXE` | 星幕的 `StarCurtain.exe` |

## 怎么装

1. 装好 OpenTandem，找到它的 `resources/app.asar`，设好 `OPENTANDEM_ASAR`。
2. 用 `build-v33.py` 生成打过补丁的 asar（需要 Node.js 做语法检查）。
3. `install.py` 写入 OpenTandem；再运行一次带 `r` 参数可回滚到安装前状态。

**先备份 app.asar。** OpenTandem 升级后补丁可能失效，需要重新构建。

## 说明

- 本仓库是 OpenTandem 的衍生作品，按 **AGPL-3.0** 发布。原始 OpenTandem 代码版权归 OpenTandem 作者；本仓库只包含主题与补丁部分，不包含 OpenTandem 本体。
- 仓库里没有密钥、聊天记录或个人路径。

## 许可证

[GNU Affero General Public License v3.0](LICENSE)。
