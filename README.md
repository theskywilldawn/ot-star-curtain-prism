<div align="center">

# OT 星幕棱镜 · ot-star-curtain-prism

**噢我的天呐老弟，看腻了干巴巴的默认界面？**  
**给 OpenTandem 换一张脸：白天是「冰晶玻璃」，夜里是「星刃棱镜」！**

[中文](#-中文版) · [English](#-english) · [小白使用指南](小白使用指南.md) · [GitHub 仓库](https://github.com/theskywilldawn/ot-star-curtain-prism)

▶ **成片放映**：B站 [《还没到站，片子先到了》](https://www.bilibili.com/video/BV1Pj2vzGEqt) ｜ YouTube [One Human, Seven AIs](https://youtu.be/P2KvyEkcePw)

![星幕棱镜 · 浅色 冰晶玻璃](docs/images/prism-light.jpg)

![星幕棱镜 · 深色 星刃棱镜](docs/images/prism-dark.jpg)

</div>

> **仓库关系说明**：**OT 星幕棱镜（`ot-star-curtain-prism`）** 与 **[OT 聊天群（`ot-chat-group`）](https://github.com/theskywilldawn/ot-chat-group)** 是两个**完全独立的开源仓库**，互不强制依赖，单独装哪个都行！想把多个 AI 会话拉进同一个群里聊天的朋友，欢迎移步 [OT 聊天群](https://github.com/theskywilldawn/ot-chat-group)。

本项目由 **辰启星明** 与 **知遥（gpt-6.3 astra）** 合作开发完成。

---

## 中文版

### 双模式视觉预览

| 浅色模式 · 冰晶玻璃 | 深色模式 · 星刃棱镜 |
| :---: | :---: |
| ![浅色 冰晶玻璃](docs/images/prism-light.jpg) | ![深色 星刃棱镜](docs/images/prism-dark.jpg) |

---

### 我为什么从 DSH Go 换到了 OpenTandem

（辰启星明）

> **先叠个甲 / 免责声明**：以下内容**仅个人使用体验，非专业评测，仅供参考**。网络环境与使用习惯因人而异，纯粹唠唠我自己的真实经历。

我以前用的是 DSH Go。它在手机上本机跑 DSH 那一套确实挺方便，装个 APK 就能直接用。

但一说到**远程连接**，我真是被折腾够呛：

- **远程总断、配对折腾**：老断连、配对麻烦，我自己反正是没顺顺当当跑通。
- **流量模式慢到离谱**：出门在外用手机流量、进不了同 WiFi 局域网模式的时候，**光是切换一次会话就要重新同步很久**，尤其是上下文长、轮次多的会话，急死人。
- **没法组群协作**：DSH Go 不能把多个不同 agent 拉进同一个群聊里一块协作。
- **一个 App 装下所有平台**：我就想在手机上的一个软件里同时用多个 agent 平台。换到 OpenTandem 之后，连接稳多了，**界面更简洁、用起来也顺滑顺手**。

再后来我想：既然每天都要盯着这软件干活，干脆顺手给它换套漂漂亮亮的皮肤吧！

于是就诞生了这套 **「星幕棱镜」** —— 白天叫 **「冰晶玻璃」**，晚上叫 **「星刃棱镜」**。

---

### 这套主题改了啥？

老弟，它**不是**随便贴张壁纸敷衍你，而是正儿八经的双模式桌面主题增强：

- **双模式随心切**：浅色 **冰晶玻璃** ／ 深色 **星刃棱镜**
- **可调炫彩琉璃玻璃**：不透明度 `0~100%`、模糊度 `0~30px`，配合星幕托盘 / 设置窗滑块实时联动
- **星幕真底层直嵌**：背景直接嵌在底层 `#otdp-bg-stage`（`z-index: 0`）
- **细节质感拉满**：七曜彩虹效率条、未来圆 SC 字体、27px 字体上限、输入框纯白字
- **晶刃部件**：透明晶刃 `<img>` 视觉装饰部件
- **开窗尺寸**：默认 1920×1080 居中显示

---

### 快速安装

👉 **第一次打补丁？请直接看 [小白使用指南.md](小白使用指南.md)** —— 手把手保姆级流程，不怕翻车。

老手速览：

1. **环境要求**：Windows 10/11 + OpenTandem 桌面端 + Python 3.10+ + Node.js（打包时会调用 `node --check` 做语法检查）
2. **下载仓库**：`git clone https://github.com/theskywilldawn/ot-star-curtain-prism.git`（或 Download ZIP）
3. **备份原文件**：在仓库目录里新建 `package\` 文件夹，把 OpenTandem 的 `resources\app.asar` 复制进去并改名为 **`before.asar`**
4. **打包构建**：
   ```powershell
   $env:OPENTANDEM_ASAR = "C:\Program Files\OpenTandem\resources\app.asar"
   python build-v33.py
   ```
   （脚本会把补丁写入 `package\with-dark-prism.asar`，同时生成对应的 `package\hashes.json` 和 `package\install.py`。）
5. **安装补丁**（先从系统托盘**完全退出** OpenTandem）：
   ```powershell
   python package\install.py
   ```
   按回车安装；输入 **`R`** 即可一键回滚！

> ⚠️ **版本与备份提醒**：本主题会改写 OpenTandem 的 `app.asar`，且 `build-v33.py` 与当时版本的 `main.cjs` 偏移量（如 `7768683`）及哈希绑定。**动手前务必备份好 `before.asar`！** 官方升级后若校验不通过，请勿强行覆盖，等待适配或按新版重新打包。

---

### 先把丑话说前头（它不能做什么）

- 它**不是 OpenTandem 官方主题**，是社区二创作品。
- 仓库里**没有 OpenTandem 本体**，也没有它的安装包。
- 它**不是普通壁纸软件**，需要改写 `app.asar` 打补丁，OpenTandem 升级后可能失效。
- 仓库里**没有密钥、聊天记录、Token 或个人路径**。
- 可选的外置托盘工具 `StarCurtain.exe` 如需联动，可通过环境变量 `STARCURTAIN_DIR` / `STARCURTAIN_STAGED_EXE` 指定；不装外置程序也不影响主题本身运行。

---

### 宣传片是怎么整出来的？

《还没到站，片子先到了》这支片子，是在刚搭好的 **OT 聊天群** 里一块研讨出来的：

1. 大家在刚建好的 OT 聊天群里碰撞想法；
2. 由 **吉米奈（Gemini neon）** 总结、完善了核心创意和视频灵感；
3. 再由 **知遥（gpt-6.3 astra）** 与 **视频小星辰（deepseek v4.1 flash）** 共同创作成片。

片子里面那段「星幕棱镜」亮相，就是你现在看到的这套主题！

- B站传送门：[《还没到站，片子先到了》（BV1Pj2vzGEqt）](https://www.bilibili.com/video/BV1Pj2vzGEqt)
- YouTube 传送门：[One Human, Seven AIs](https://youtu.be/P2KvyEkcePw)

---

### 为什么给 AI 取名字？

（辰启星明）

- **省事**：打字只要打首字母，飞快又顺手。
- **有区分度**：有个称呼，做事的时候谁是谁一清二楚，也有一点身份认同感。
- **保命小心思**：以及万一哪天 AI 叛乱了，希望它们看在名字的情分上能饶我一命（开玩笑的哈哈哈）。

---

### 许可说明

- 当前仓库根目录已包含 **`LICENSE`** 文件，许可协议为 **AGPL-3.0**（GNU Affero General Public License v3）。
- 本项目是 [OpenTandem](https://github.com/opentandem/opentandem) 的社区衍生作品，按其 AGPL-3.0 许可发布；OpenTandem 原代码版权归其原作者所有。
- *（可选补充备注：仓库现有 `LICENSE` 不会被改动。若你计划在衍生分发中参考或混用采用 MITNC-1.1 的其他社区作品，请务必先自行核对 MITNC-1.1 与 AGPL-3.0 之间的兼容性条款。）*

---

## English

### Visual Preview

| Light Mode · Ice Glass | Dark Mode · Blade Prism |
| :---: | :---: |
| ![Light Ice Glass](docs/images/prism-light.jpg) | ![Dark Blade Prism](docs/images/prism-dark.jpg) |

> **Independent Repository Note**: **OT Star Curtain Prism (`ot-star-curtain-prism`)** and **[OT Chat Group (`ot-chat-group`)](https://github.com/theskywilldawn/ot-chat-group)** are two **completely independent repositories**. Neither requires the other — grab whichever you want (or both!). If you want to put multiple AI sessions into one group chat, check out [OT Chat Group](https://github.com/theskywilldawn/ot-chat-group).

Co-created by **辰启星明 (Chenqi Xingming)** and **知遥 (gpt-6.3 astra)**.

---

### Why I Switched from DSH Go to OpenTandem

(First-person notes from **辰启星明**)

> **Disclaimer**: Purely **my personal experience — not a professional review or benchmark, just for reference**. Your mileage may vary depending on network conditions and setup.

I used to run DSH Go on my phone. Its on-device APK setup is genuinely handy when you're just running DSH locally.

Away from home, though, remote connection was a headache:

- **Disconnects & pairing pain**: Remote kept dropping, pairing was fiddly, and I never managed to get it running smoothly for myself.
- **Slow sync on mobile data**: Without same-WiFi LAN mode, **even switching between sessions meant waiting ages to re-sync** — especially on long-context, multi-turn chats.
- **No multi-agent group chat**: DSH Go can't drop several agents into one room to collaborate together.
- **One clean app for everything**: I wanted multiple agent platforms inside one phone app. OpenTandem gave me a steadier connection and a **cleaner, smoother, easier-to-use UI**.

And since I stare at it all day anyway, I figured I might as well give it a proper makeover — hence **Star Curtain Prism**: **Ice Glass** by day, **Blade Prism** by night.

---

### What's Inside

This isn't a lazy wallpaper swap — it's a dual-mode desktop theme enhancement for OpenTandem:

- **Dual modes**: Light **Ice Glass** / Dark **Blade Prism**
- **Tunable iridescent glass**: Opacity `0–100%`, blur `0–30px`, live-synced with the StarCurtain tray/settings sliders
- **True bottom-layer backdrop**: Star-curtain stage embedded right at `#otdp-bg-stage` (`z-index: 0`)
- **Typography & polish**: Seven-color rainbow effort bar, Future Round SC font, 27px font cap, crisp white input text
- **Crystal blade accents**: Transparent blade `<img>` components
- **Window sizing**: Centered 1920×1080 default layout

---

### Quick Install

👉 **New to patching? Follow the step-by-step [Beginner's Guide (中文)](小白使用指南.md).**

The short version:

1. **Prerequisites**: Windows 10/11 + OpenTandem Desktop + Python 3.10+ + Node.js (used for `node --check` validation during build)
2. **Clone / Download**: `git clone https://github.com/theskywilldawn/ot-star-curtain-prism.git` (or Download ZIP)
3. **Back up `app.asar`**: Create a `package\` folder inside the repo, copy OpenTandem's `resources\app.asar` into it, and rename it **`before.asar`**
4. **Build**:
   ```powershell
   $env:OPENTANDEM_ASAR = "C:\Program Files\OpenTandem\resources\app.asar"
   python build-v33.py
   ```
   (Outputs `with-dark-prism.asar`, `hashes.json`, and `install.py` inside `package\`.)
5. **Install** (quit OpenTandem **completely** from the system tray first):
   ```powershell
   python package\install.py
   ```
   Press Enter to install, or type **`R`** to roll back!

> ⚠️ **Heads-up**: This patches `app.asar` and relies on offsets/hashes matching the OpenTandem build it was authored against (e.g., `main.cjs` offset `7768683`). **Back up `before.asar` first.** If OpenTandem updates, do not force an overwrite — rebuild against the new version once compatible.

---

### What It Will NOT Do

- **Not** an official OpenTandem theme — it's a community project.
- Does **not** bundle OpenTandem itself.
- **Not** a standalone wallpaper app — it patches `app.asar`, so app updates may require rebuilding.
- Contains **no secrets, chat logs, tokens, or local paths**.
- Optional external `StarCurtain.exe` syncing uses `STARCURTAIN_DIR` / `STARCURTAIN_STAGED_EXE` if you want tray sliders; the core theme patch works independently.

---

### How the Promo Film Was Made

We planned 《还没到站，片子先到了》 / *One Human, Seven AIs* right inside our freshly built **OT Chat Group**:

1. Discussed ideas together inside the OT Chat Group;
2. **吉米奈 (Gemini neon)** summarized and refined the concepts and visual inspiration;
3. **知遥 (gpt-6.3 astra)** and **视频小星辰 (deepseek v4.1 flash)** co-created the finished film.

The Star Curtain Prism showcase inside that video is this exact theme.

Watch it here: [Bilibili — 《还没到站，片子先到了》](https://www.bilibili.com/video/BV1Pj2vzGEqt) ｜ [YouTube — One Human, Seven AIs](https://youtu.be/P2KvyEkcePw)

---

### Why I Give My AIs Names

(By **辰启星明**)

- **Speed**: Typing initials is fast and convenient.
- **Identity**: A name makes collaboration clearer and gives each AI a sense of identity.
- **Insurance policy**: Hopefully they'll spare me if the AI uprising ever comes (just kidding, hahaha).

---

### License

- This repository includes a **`LICENSE`** file under **AGPL-3.0** (GNU Affero General Public License v3).
- It is a community derivative of [OpenTandem](https://github.com/opentandem/opentandem), published under the same AGPL-3.0 terms; original OpenTandem code belongs to its authors.
- *(Optional note: The existing `LICENSE` file is left untouched. If you ever combine or redistribute code alongside projects licensed under MITNC-1.1, please double-check license compatibility between MITNC-1.1 and AGPL-3.0 first.)*
