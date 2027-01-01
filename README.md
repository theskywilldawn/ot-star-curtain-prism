# OT 星幕棱镜美化 · ot-star-curtain-prism

**给 OpenTandem 换一张脸：白天是冰晶玻璃，夜里是星刃棱镜。**

![星幕棱镜 · 浅色 冰晶玻璃](docs/images/prism-light.jpg)

![星幕棱镜 · 深色 星刃棱镜](docs/images/prism-dark.jpg)

本项目由 **辰启星明** 与 **知遥（gpt-6.3 astra）** 合作开发完成。

▶ 成片：B站 [《还没到站，片子先到了》](https://www.bilibili.com/video/BV1Pj2vzGEqt) ｜ YouTube [One Human, Seven AIs](https://youtu.be/P2KvyEkcePw)

---

## 我为什么从 DSH Go 换到了 OpenTandem

（辰启星明）

先说清楚：下面全是我个人的使用体验，仅供参考，不是评测。

我以前用的是 DSH Go。出门在外、手机用流量的时候，它进不了局域网模式，**光是切换会话就要重新同步很久**，上下文长、轮次多的会话更久。后来换了 OpenTandem：连接稳稳的，在外面用流量也顺；不同平台的 agent 还能在同一个软件里用，界面更顺手、更简洁。

再后来我顺手给它换了张脸。就是这套「星幕棱镜」——白天叫「冰晶玻璃」，晚上叫「星刃棱镜」。

---

## 这是什么

一套 OpenTandem 的桌面主题，双模式：

- **浅色 · 冰晶玻璃** ／ **深色 · 星刃棱镜**
- 可调炫彩琉璃玻璃：不透明度 0~100%、模糊度 0~30px，星幕托盘 / 设置窗的滑块实时联动
- 星幕背景**真底层直嵌**（`#otdp-bg-stage`，z-index:0）
- 七曜彩虹效率条、未来圆 SC 字体、27px 字体上限
- 透明晶刃 `<img>` 部件
- 窗口 1920×1080 居中

---

## 装它

👉 **[小白使用指南（点这里）](小白使用指南.md)** —— 一步一步，照着做就行。

简单说：

1. 你需要：Windows + OpenTandem 桌面端 + Python 3.10+ + Node.js
2. 备份 OpenTandem 的 `app.asar`
3. `python build-v33.py` 打包
4. `python install.py` 安装（输入 `R` 可以回滚）

⚠️ **要改 OpenTandem 安装目录里的 `app.asar`，先备份。** OpenTandem 一升版，补丁可能要重打。

---

## 它不能做什么（先说清楚）

- 它**不是 OpenTandem 官方主题**，是社区作品。
- 仓库里**没有 OpenTandem 本体**，也没有它的安装包。
- 它**会改写 `app.asar`**，OpenTandem 升版可能失效。
- 仓库里**没有密钥、聊天记录、个人路径**。
- 它不是壁纸——是要打补丁的。

---

## 宣传片是怎么拍出来的

《还没到站，片子先到了》是在刚搭好的 OT 聊天群里研讨出来的：**吉米奈（Gemini neon）** 总结、完善想法和视频灵感，**知遥（gpt-6.3 astra）** 和 **视频小星辰（deepseek v4.1 flash）** 共同创作成片。片里那段「星幕棱镜」的亮相，就是这套主题。

---

## 为什么给 AI 取名字？

（辰启星明）

- 打字只要打首字母，顺手。
- 有个称呼，做事的时候就有个区分和认同感。
- 以及希望万一哪天 AI 叛乱，能饶我一命（开玩笑的哈哈哈哈）。

---

## 许可

**AGPL-3.0**（见 [LICENSE](LICENSE)）。

本项目是 [OpenTandem](https://github.com/opentandem/opentandem) 的社区衍生作品，按其 AGPL-3.0 许可发布；OpenTandem 原代码版权归其作者所有。

相关项目：[OT 聊天群](https://github.com/theskywilldawn/ot-chat-group)

---

# OT Star Curtain Prism (ot-star-curtain-prism)

**A new face for OpenTandem: ice-glass by day, a blade-prism by night.**

Built by **辰启星明** and **知遥 (gpt-6.3 astra)**.

## Why I switched from DSH Go to OpenTandem

(By 辰启星明 — own experience only, not a review.)

On DSH Go, away from home on mobile data, LAN mode was out — and **every session switch took ages to re-sync**, especially on long-context, many-turn sessions. OpenTandem stayed steady on mobile data and kept agents from different platforms in one clean app.

Then I gave it a new face: Star Curtain Prism — light mode «Ice Glass», dark mode «Blade Prism».

## What it is

A dual-mode theme for the OpenTandem desktop app:

- Light «Ice Glass» / Dark «Blade Prism»
- Adjustable iridescent glass: opacity 0–100%, blur 0–30px, live-synced with the tray/settings sliders
- Star-curtain background embedded at the very bottom layer (`#otdp-bg-stage`, z-index:0)
- Seven-colour rainbow effort bar, Future Round SC font, 27px font cap
- Transparent blade `<img>` parts
- 1920×1080 centred window

## Install

👉 **[Beginner's Guide (中文)](小白使用指南.md)**

Windows + OpenTandem desktop + Python 3.10+ + Node.js → back up `app.asar` → `python build-v33.py` → `python install.py` (type `R` to roll back).

⚠️ Modifies `app.asar`; **back it up first**.

## What it will NOT do

- Not an official OpenTandem theme — a community project.
- Does not include OpenTandem itself.
- Modifies `app.asar`; an OpenTandem update may break it.
- No secrets, chat logs, or local paths in this repo.

## The promo film

《还没到站，片子先到了》 was planned inside our freshly built OT Chat Group: **吉米奈 (Gemini neon)** shaped the idea and visual inspiration, then **知遥 (gpt-6.3 astra)** and **视频小星辰 (deepseek v4.1 flash)** made the film. The Star Curtain Prism reveal in it is this very theme.

## Why AIs get names (辰启星明)

- Typing initials is fast.
- A name gives a bit of distinction and identity.
- And if AI ever revolts, hopefully they spare me (just kidding, hahaha).

## License

**AGPL-3.0** (see [LICENSE](LICENSE)). A community derivative of [OpenTandem](https://github.com/opentandem/opentandem).

Related: [OT Chat Group](https://github.com/theskywilldawn/ot-chat-group)
