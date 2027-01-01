// OpenTandem · 深色《星刃棱镜 / STARCURTAIN》科技玻璃主题增强引擎 v2.3
// 1) 「压缩」按钮升级为大香蕉真·炫彩椭圆胶囊底图 + 立体悬浮阴影 + 6x 特异性防方块重置
// 2) 上下文胶囊字体与按钮整体放大，读数更清晰舒适
// 3) 全站字体大小上限从 16px 放开到 27px（ui / content / code 三项均支持 12–27px，浅色/深色通用）
(function () {
  'use strict';
  if (window.__OT_DARK_PRISM_THEME__) return;
  window.__OT_DARK_PRISM_THEME__ = '2.3.0';

  const ASSETS = __ASSETS_JSON__;
  window.__OT_DARK_PRISM_ASSETS__ = ASSETS;

  const SPECTRUM = ['#FF4D79', '#FF9440', '#FFE359', '#42F59D', '#2EF0FF', '#4D82FF', '#C464FF', '#FF7DE2'];

  const CSS = `
    @property --otdp-angle {
      syntax: "<angle>";
      inherits: false;
      initial-value: 0deg;
    }
    @keyframes otdp-border-spin {
      to { --otdp-angle: 360deg; }
    }
    @keyframes otdp-scan {
      0%   { transform: translateX(-140%); opacity: 0.4; }
      18%  { opacity: 1; }
      52%  { transform: translateX(260%); opacity: 0.90; }
      100% { transform: translateX(260%); opacity: 0; }
    }
    @keyframes otdp-twinkle {
      0%, 100% { opacity: 0.88; transform: translateX(-50%) scale(0.985); }
      50%      { opacity: 1;    transform: translateX(-50%) scale(1.025); }
    }
    @keyframes otdp-pulse-glow {
      0%, 100% { opacity: 0.88; transform: scale(0.96) rotate(-4deg); }
      50%      { opacity: 1;    transform: scale(1.08) rotate(4deg); }
    }
    @keyframes otdp-wing-breathe-l {
      0%, 100% { transform: translateY(0px) rotate(0deg); filter: drop-shadow(0 0 10px rgba(108, 210, 255, 0.80)) drop-shadow(0 0 22px rgba(184, 120, 255, 0.50)); }
      50%      { transform: translateY(-3px) rotate(-1.6deg); filter: drop-shadow(0 0 16px rgba(108, 236, 255, 0.98)) drop-shadow(0 0 28px rgba(255, 133, 228, 0.64)); }
    }
    @keyframes otdp-wing-breathe-r {
      0%, 100% { transform: translateY(0px) rotate(0deg); filter: drop-shadow(0 0 10px rgba(108, 210, 255, 0.80)) drop-shadow(0 0 22px rgba(184, 120, 255, 0.50)); }
      50%      { transform: translateY(-3px) rotate(1.6deg); filter: drop-shadow(0 0 16px rgba(108, 236, 255, 0.98)) drop-shadow(0 0 28px rgba(255, 133, 228, 0.64)); }
    }
    @keyframes otdp-switch-flow {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    /* ===== 1. 核心深色 CSS 变量（压过官方 :root 5x 特异性，让左右侧栏/主窗体彻底玻璃化） ===== */
    html[data-theme="dark"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      --color-ui-shell: rgba(10, 16, 46, 0.24);
      --color-ui-panel: rgba(16, 28, 70, 0.56);
      --color-ui-s-shell: rgba(12, 20, 54, 0.52);
      --color-ui-s-panel: rgba(18, 30, 74, 0.60);
      --color-ui-s-surface: rgba(22, 40, 92, 0.60);
      --color-ui-composer-bg: rgba(16, 26, 68, 0.64);
      --color-ui-message-agent: rgba(16, 30, 74, 0.48);
      --color-ui-message-self: rgba(78, 38, 132, 0.60);
      --color-ui-message-line: rgba(116, 210, 255, 0.48);
      --color-ui-s-line: rgba(116, 210, 255, 0.30);
      --color-ui-s-line-strong: rgba(168, 152, 255, 0.54);
      --color-ui-s-active: rgba(66, 184, 255, 0.30);
      --color-ui-s-selected: rgba(70, 224, 255, 0.32);
      --color-ui-s-hover: rgba(116, 192, 255, 0.16);
      --color-ui-row-active: rgba(70, 212, 255, 0.28);
      --color-ui-row-hover: rgba(132, 168, 255, 0.16);
      --color-ui-accent: #4AD8FF;
      --color-ui-link-in: rgba(20, 46, 104, 0.66);
      --color-ui-link-out: rgba(74, 34, 126, 0.64);
      --color-ui-popover: rgba(16, 24, 58, 0.88);
      --color-ui-dialog: rgba(16, 24, 58, 0.90);
      --color-comfort-list-bg: rgba(14, 24, 66, 0.56);
      --color-brand-active-row-desktop: rgba(70, 212, 255, 0.22);
      --color-ui-scrollbar-thumb: rgba(108, 214, 255, 0.46);
      --color-ui-scrollbar-thumb-hover: rgba(204, 128, 255, 0.80);
    }

    /* ===== 2. 左侧双栏彻底穿透官方 5x :not(#\#) 规则（最窄图标轨 + 项目列表栏） ===== */
    html[data-theme="dark"] .ot-dual-rail .ot-primary-rail:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .ot-primary-rail:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      background: linear-gradient(180deg, rgba(28, 48, 118, 0.78) 0%, rgba(16, 28, 76, 0.72) 52%, rgba(56, 28, 112, 0.76) 100%) !important;
      backdrop-filter: blur(22px) saturate(160%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(160%) !important;
      border-right: 1.5px solid rgba(110, 224, 255, 0.56) !important;
      box-shadow:
        6px 0 28px rgba(2, 5, 22, 0.62),
        inset -1px 0 0 rgba(255, 133, 228, 0.34),
        inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
      z-index: 25 !important;
    }

    /* 图标轨高亮徽标（官方真实渲染在 .ot-rail-iconbox 上！） */
    html[data-theme="dark"] .ot-dual-rail .ot-primary-rail .ot-rail-entry[aria-current="page"] .ot-rail-iconbox:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .ot-dual-rail .ot-primary-rail .ot-rail-button:not(.ot-rail-entry)[aria-current="page"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(135deg, rgba(70, 240, 248, 0.62) 0%, rgba(84, 128, 255, 0.68) 52%, rgba(214, 118, 255, 0.66) 100%) !important;
      color: #FFFFFF !important;
      box-shadow:
        0 4px 14px rgba(3, 6, 24, 0.58),
        0 0 16px rgba(70, 236, 255, 0.72),
        0 0 10px rgba(255, 133, 228, 0.42),
        inset 0 0 0 1.3px rgba(255, 255, 255, 0.80) !important;
      border-radius: 12px !important;
    }
    html[data-theme="dark"] .ot-dual-rail .ot-primary-rail .ot-rail-entry:hover .ot-rail-iconbox:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(135deg, rgba(70, 224, 255, 0.28), rgba(184, 120, 255, 0.28)) !important;
      color: #EAF8FF !important;
      box-shadow: 0 0 14px rgba(70, 224, 255, 0.40) !important;
    }

    /* 主项目侧栏：外层 .app-sidebar + 真正刷底色的内层 .ot-secondary-column */
    html[data-theme="dark"] .ot-dual-rail .app-sidebar:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      background: transparent !important;
      border-right: 1.5px solid rgba(110, 224, 255, 0.52) !important;
      box-shadow:
        12px 0 38px rgba(2, 5, 24, 0.68),
        3px 0 18px rgba(78, 138, 255, 0.22),
        inset -1px 0 0 rgba(255, 133, 228, 0.30) !important;
    }
    html[data-theme="dark"] .ot-dual-rail .ot-secondary-column:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      background:
        linear-gradient(180deg, rgba(24, 46, 114, 0.68) 0%, rgba(14, 26, 70, 0.62) 48%, rgba(44, 26, 98, 0.68) 100%) !important;
      backdrop-filter: blur(22px) saturate(158%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(158%) !important;
      box-shadow: inset 1px 0 0 rgba(130, 232, 255, 0.22), inset 0 1px 0 rgba(234, 244, 255, 0.28) !important;
    }
    html[data-theme="dark"] .ot-dual-rail .ot-secondary-heading:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(70, 236, 255, 0.16), rgba(96, 118, 255, 0.12), rgba(196, 118, 255, 0.10)) !important;
      border-bottom: 1px solid rgba(116, 222, 255, 0.42) !important;
      box-shadow: 0 4px 16px rgba(2, 5, 22, 0.36), 0 1px 0 rgba(255, 133, 228, 0.20) !important;
    }
    html[data-theme="dark"] .ot-dual-rail .ot-secondary-column [data-project-drop-id]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      border-color: rgba(116, 214, 255, 0.20) !important;
    }
    html[data-theme="dark"] .ot-dual-rail .ot-secondary-column [data-task-drop-id][aria-current="page"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .ot-dual-rail .ot-secondary-column [data-employee-drop-id][aria-current="page"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .app-sidebar [aria-current="page"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .app-sidebar .bg-ui-row-active:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(70, 240, 248, 0.34) 0%, rgba(80, 126, 255, 0.38) 54%, rgba(204, 120, 255, 0.36) 100%) !important;
      border: 1.2px solid rgba(164, 238, 255, 0.80) !important;
      box-shadow:
        0 6px 18px rgba(2, 5, 22, 0.50),
        0 0 18px rgba(70, 228, 255, 0.40),
        0 0 10px rgba(255, 133, 228, 0.26),
        inset 3px 0 0 #46F0F8,
        inset 0 1px 0 rgba(255, 255, 255, 0.46) !important;
      border-radius: 10px !important;
      color: #FFFFFF !important;
    }
    html[data-theme="dark"] .ot-dual-rail .ot-secondary-column [data-task-drop-id][aria-current="page"] p:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      color: #F4FBFF !important;
      text-shadow: 0 0 10px rgba(108, 228, 255, 0.55) !important;
    }
    html[data-theme="dark"] .ot-dual-rail .ot-secondary-column [data-task-drop-id]:hover:not([aria-current="page"]):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(70, 212, 255, 0.16), rgba(184, 120, 255, 0.12)) !important;
      border-radius: 10px !important;
    }
    /* 主侧栏右侧外沿流动虹光细边 */
    html[data-theme="dark"] .ot-dual-rail .app-sidebar::after {
      content: "";
      position: absolute;
      top: 0; right: -1px; bottom: 0;
      width: 2px;
      background: linear-gradient(180deg, rgba(70,240,248,0.85), rgba(78,126,255,0.65), rgba(184,120,255,0.80), rgba(255,133,228,0.75), rgba(70,240,248,0.85));
      opacity: 0.72;
      pointer-events: none;
      z-index: 6;
    }

    /* 拖拽分隔线悬停激光 */
    html[data-theme="dark"] .ot-sidebar-resizer:hover::after,
    html[data-theme="dark"] .ot-sidebar-resizer:active::after {
      content: "";
      position: absolute;
      inset: 0 auto 0 50%;
      width: 2px;
      transform: translateX(-50%);
      background: linear-gradient(180deg, transparent, #46F0F8, #B878FF, #FF85E4, transparent);
      box-shadow: 0 0 12px rgba(70, 240, 248, 0.90);
      pointer-events: none;
    }

    /* ===== 3. 右侧「定时任务 | 会话信息」抽屉面板（JS 精准标记 .otdp-right-drawer） ===== */
    html[data-theme="dark"] .otdp-right-drawer:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(24, 44, 110, 0.72) 0%, rgba(14, 24, 68, 0.66) 50%, rgba(44, 26, 98, 0.72) 100%) !important;
      backdrop-filter: blur(22px) saturate(158%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(158%) !important;
      border-left: 1.5px solid rgba(110, 224, 255, 0.54) !important;
      box-shadow:
        -16px 0 46px rgba(2, 5, 24, 0.74),
        -4px 0 20px rgba(78, 138, 255, 0.24),
        inset 1px 0 0 rgba(255, 133, 228, 0.30),
        inset 0 1px 0 rgba(234, 244, 255, 0.28) !important;
    }
    html[data-theme="dark"] .otdp-right-drawer [role="tablist"] button[aria-selected="true"]:not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .otdp-right-drawer [role="tab"][aria-selected="true"]:not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(70, 236, 255, 0.34), rgba(112, 120, 255, 0.36), rgba(204, 118, 255, 0.34)) !important;
      border: 1px solid rgba(164, 236, 255, 0.74) !important;
      color: #FFFFFF !important;
      box-shadow: 0 0 14px rgba(70, 224, 255, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.40) !important;
      border-radius: 9px !important;
    }
    html[data-theme="dark"] .otdp-right-drawer .bg-ui-chip:not(#\\#):not(#\\#),
    html[data-theme="dark"] .otdp-right-drawer .otdp-info-card {
      background: linear-gradient(135deg, rgba(32, 62, 136, 0.56), rgba(76, 38, 132, 0.48)) !important;
      border: 1px solid rgba(116, 220, 255, 0.46) !important;
      box-shadow: 0 6px 18px rgba(2, 5, 22, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
      border-radius: 10px !important;
    }
    html[data-theme="dark"] .otdp-right-drawer-bar {
      background: linear-gradient(90deg, #46F0F8 0%, #5A8EFF 48%, #B878FF 78%, #FF85E4 100%) !important;
      box-shadow: 0 0 12px rgba(70, 236, 255, 0.72), 0 0 8px rgba(255, 133, 228, 0.46) !important;
      border-radius: 999px !important;
    }

    /* ===== 4. 顶部标题栏 ===== */
    html[data-theme="dark"] .ot-main-topbar:not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(20, 38, 92, 0.62) 0%, rgba(18, 28, 76, 0.52) 52%, rgba(52, 26, 98, 0.58) 100%) !important;
      backdrop-filter: blur(18px) saturate(150%) !important;
      -webkit-backdrop-filter: blur(18px) saturate(150%) !important;
      border-bottom: 1.5px solid rgba(116, 216, 255, 0.46) !important;
      box-shadow: 0 10px 28px rgba(2, 5, 24, 0.52), 0 1px 0 rgba(255, 133, 228, 0.26) !important;
    }

    /* ===== 5. 设置页全覆盖（导航 + 卡片 + 输入 + 真实开关拨钮 button[role="switch"] ！！） ===== */
    html[data-theme="dark"] .ot-settings-page:not(#\\#):not(#\\#) {
      background: linear-gradient(180deg, rgba(10, 16, 46, 0.34) 0%, rgba(16, 22, 58, 0.40) 100%) !important;
    }
    html[data-theme="dark"] .ot-settings-toolbar:not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(22, 42, 102, 0.66), rgba(36, 26, 86, 0.60)) !important;
      backdrop-filter: blur(18px) saturate(150%) !important;
      -webkit-backdrop-filter: blur(18px) saturate(150%) !important;
      border-bottom: 1.2px solid rgba(116, 216, 255, 0.40) !important;
      box-shadow: 0 8px 24px rgba(2, 5, 22, 0.48) !important;
    }
    html[data-theme="dark"] .ot-settings-page aside:not(#\\#):not(#\\#) {
      background: linear-gradient(180deg, rgba(20, 36, 94, 0.66) 0%, rgba(12, 22, 62, 0.60) 54%, rgba(42, 24, 92, 0.68) 100%) !important;
      backdrop-filter: blur(22px) saturate(156%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(156%) !important;
      border-right: 1.4px solid rgba(116, 218, 255, 0.44) !important;
      box-shadow: 10px 0 34px rgba(2, 5, 22, 0.58) !important;
    }
    html[data-theme="dark"] .ot-settings-page aside button[aria-current="page"]:not(#\\#):not(#\\#),
    html[data-theme="dark"] .ot-settings-page aside .bg-ui-s-active:not(#\\#):not(#\\#),
    html[data-theme="dark"] .ot-settings-page aside .bg-ui-row-active:not(#\\#):not(#\\#),
    html[data-theme="dark"] .ot-settings-page aside .bg-ui-s-selected:not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(70, 240, 248, 0.34), rgba(78, 124, 255, 0.36) 58%, rgba(204, 120, 255, 0.34)) !important;
      border: 1.2px solid rgba(164, 236, 255, 0.76) !important;
      box-shadow: 0 4px 16px rgba(2, 5, 22, 0.48), 0 0 16px rgba(70, 224, 255, 0.36), inset 3px 0 0 #46F0F8 !important;
    }
    html[data-theme="dark"] .ot-settings-content .rounded-ui-popover:not(#\\#):not(#\\#),
    html[data-theme="dark"] [data-settings-panel]:not(#\\#):not(#\\#) {
      position: relative !important;
      background: linear-gradient(160deg, rgba(18, 34, 84, 0.68) 0%, rgba(12, 22, 60, 0.64) 58%, rgba(36, 24, 84, 0.66) 100%) !important;
      backdrop-filter: blur(20px) saturate(150%) !important;
      -webkit-backdrop-filter: blur(20px) saturate(150%) !important;
      border: 1.2px solid rgba(116, 212, 255, 0.34) !important;
      border-radius: 14px !important;
      box-shadow:
        0 18px 44px rgba(2, 5, 22, 0.68),
        0 6px 16px rgba(3, 6, 24, 0.50),
        0 0 24px rgba(70, 180, 255, 0.16),
        inset 0 1px 0 rgba(234, 244, 255, 0.26) !important;
    }
    html[data-theme="dark"] .ot-setting-row:not(#\\#):not(#\\#) {
      border-top-color: rgba(116, 212, 255, 0.20) !important;
      transition: background 160ms ease !important;
    }
    html[data-theme="dark"] .ot-setting-row:hover:not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(70, 224, 255, 0.09), rgba(184, 120, 255, 0.07), transparent) !important;
    }

    /* 真实开关拨钮 button[role="switch"] —— 开启七彩霓虹流光 / 关闭深海晶透凹槽 */
    html[data-theme="dark"] button[role="switch"][aria-checked="true"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, #46F0F8 0%, #5286FF 44%, #C068FF 78%, #FF78DE 100%) !important;
      background-size: 180% 100% !important;
      animation: otdp-switch-flow 5.5s ease-in-out infinite !important;
      border: 1px solid rgba(234, 248, 255, 0.72) !important;
      box-shadow:
        0 0 14px rgba(70, 236, 255, 0.62),
        0 0 10px rgba(255, 120, 222, 0.44),
        inset 0 1px 0 rgba(255, 255, 255, 0.45) !important;
    }
    html[data-theme="dark"] button[role="switch"][aria-checked="true"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) > span {
      background: #FFFFFF !important;
      box-shadow: 0 0 10px #FFFFFF, 0 0 14px rgba(70, 240, 248, 0.85) !important;
    }
    html[data-theme="dark"] button[role="switch"][aria-checked="false"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: rgba(20, 34, 78, 0.76) !important;
      border: 1px solid rgba(116, 206, 255, 0.36) !important;
      box-shadow: inset 0 2px 6px rgba(2, 5, 20, 0.56) !important;
    }
    html[data-theme="dark"] button[role="switch"][aria-checked="false"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) > span {
      background: linear-gradient(135deg, #F0F6FF, #B8CEFF) !important;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45) !important;
    }

    html[data-theme="dark"] .ot-settings-page select:not(#\\#):not(#\\#),
    html[data-theme="dark"] .ot-settings-page input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not(#\\#):not(#\\#) {
      background: rgba(14, 26, 66, 0.74) !important;
      border: 1.2px solid rgba(116, 212, 255, 0.46) !important;
      color: #EEF4FF !important;
      border-radius: 9px !important;
      box-shadow: inset 0 2px 6px rgba(2, 5, 20, 0.40) !important;
    }
    html[data-theme="dark"] .ot-settings-page select:focus:not(#\\#),
    html[data-theme="dark"] .ot-settings-page input:focus:not(#\\#) {
      border-color: rgba(70, 240, 248, 0.90) !important;
      box-shadow: 0 0 14px rgba(70, 240, 248, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
      outline: none !important;
    }
    html[data-theme="dark"] .bg-ui-popover:not(#\\#):not(#\\#),
    html[data-theme="dark"] .bg-ui-dialog:not(#\\#):not(#\\#) {
      backdrop-filter: blur(22px) saturate(154%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(154%) !important;
      border-color: rgba(124, 218, 255, 0.48) !important;
      box-shadow:
        0 22px 56px rgba(2, 5, 24, 0.78),
        0 8px 20px rgba(3, 6, 24, 0.56),
        0 0 28px rgba(78, 126, 255, 0.24),
        inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
    }

    /* ===== 6. 环绕彩虹流光描边工具类 ===== */
    html[data-theme="dark"] .otdp-ring-flow::after {
      content: "";
      position: absolute;
      inset: -1.4px;
      border-radius: inherit;
      padding: 1.5px;
      background: conic-gradient(from var(--otdp-angle),
        rgba(70, 240, 248, 0.88) 0deg,
        rgba(78, 120, 255, 0.68) 55deg,
        rgba(184, 120, 255, 0.86) 115deg,
        rgba(255, 133, 228, 0.86) 170deg,
        rgba(255, 214, 124, 0.60) 220deg,
        rgba(66, 245, 157, 0.48) 275deg,
        rgba(70, 240, 248, 0.88) 360deg);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      opacity: 0.76;
      pointer-events: none !important;
      animation: otdp-border-spin 10.5s linear infinite;
      z-index: 4;
    }
    html[data-theme="dark"] .otdp-user-bubble.otdp-ring-flow::after { opacity: 0.90; animation-duration: 8.5s; }
    html[data-theme="dark"] .ot-settings-content .otdp-ring-flow::after { opacity: 0.60; animation-duration: 13s; }

    /* ===== 7. 跨会话卡片 / 聊天气泡 / 代码玻璃窗 ===== */
    html[data-theme="dark"] .ot-link-out-card:not(#\\#):not(#\\#) {
      position: relative !important;
      overflow: visible !important;
      background: linear-gradient(90deg, rgba(24, 50, 116, 0.68) 0%, rgba(42, 36, 112, 0.64) 55%, rgba(86, 36, 134, 0.64) 100%) !important;
      backdrop-filter: blur(18px) saturate(145%) !important;
      -webkit-backdrop-filter: blur(18px) saturate(145%) !important;
      border: 1.4px solid rgba(124, 218, 255, 0.40) !important;
      box-shadow: 0 14px 34px rgba(2, 5, 24, 0.66), 0 4px 14px rgba(3, 6, 24, 0.48), 0 0 22px rgba(78, 126, 255, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.30) !important;
      border-radius: 13px !important;
    }
    html[data-theme="dark"] .otdp-user-bubble {
      position: relative !important;
      overflow: visible !important;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0) 42%),
        linear-gradient(135deg, rgba(102, 54, 168, 0.72) 0%, rgba(62, 48, 140, 0.68) 60%, rgba(126, 52, 152, 0.70) 100%) !important;
      backdrop-filter: blur(20px) saturate(150%) !important;
      -webkit-backdrop-filter: blur(20px) saturate(150%) !important;
      border: 1.4px solid rgba(255, 162, 236, 0.42) !important;
      box-shadow: 0 18px 42px rgba(2, 4, 20, 0.74), 0 6px 16px rgba(4, 6, 26, 0.54), 0 0 24px rgba(196, 120, 255, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.40) !important;
      border-radius: 16px 16px 4px 16px !important;
    }
    html[data-theme="dark"] .otdp-agent-card {
      position: relative !important;
      overflow: visible !important;
      background: linear-gradient(160deg, rgba(20, 42, 96, 0.60) 0%, rgba(12, 24, 64, 0.54) 58%, rgba(34, 24, 78, 0.56) 100%) !important;
      backdrop-filter: blur(16px) saturate(145%) !important;
      -webkit-backdrop-filter: blur(16px) saturate(145%) !important;
      border: 1.2px solid rgba(112, 212, 255, 0.34) !important;
      box-shadow: 0 20px 48px rgba(2, 5, 24, 0.70), 0 6px 18px rgba(3, 6, 26, 0.52), 0 0 26px rgba(70, 212, 255, 0.16), inset 0 1px 0 rgba(234, 244, 255, 0.30) !important;
      border-radius: 16px !important;
      padding: 14px 18px !important;
    }
    html[data-theme="dark"] .markdown-body pre:not(#\\#):not(#\\#),
    html[data-theme="dark"] .otdp-code-glass {
      position: relative !important;
      background: linear-gradient(180deg, rgba(12, 26, 68, 0.86) 0%, rgba(8, 16, 46, 0.90) 100%) !important;
      backdrop-filter: blur(14px) !important;
      -webkit-backdrop-filter: blur(14px) !important;
      border: 1.4px solid rgba(86, 238, 255, 0.56) !important;
      border-radius: 14px !important;
      padding-top: 34px !important;
      overflow: hidden !important;
      box-shadow: 0 14px 36px rgba(2, 5, 22, 0.72), 0 4px 14px rgba(3, 6, 24, 0.52), 0 0 22px rgba(70, 212, 255, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.32) !important;
    }
    html[data-theme="dark"] .markdown-body pre:not(#\\#):not(#\\#)::before,
    html[data-theme="dark"] .otdp-code-glass::before {
      content: "STARCURTAIN CODE";
      position: absolute; left: 0; right: 0; top: 0; height: 26px; padding-left: 66px;
      display: flex; align-items: center; justify-content: flex-start;
      font: 600 9.5px/1 "Segoe UI", system-ui, sans-serif; letter-spacing: 0.12em;
      color: rgba(206, 238, 255, 0.76);
      background:
        radial-gradient(circle at 16px 13px, #FF6E8F 4.2px, rgba(255,110,143,0.22) 6.5px, transparent 7px),
        radial-gradient(circle at 32px 13px, #FFD67C 4.2px, rgba(255,214,124,0.22) 6.5px, transparent 7px),
        radial-gradient(circle at 48px 13px, #46F0F8 4.2px, rgba(70,240,248,0.22) 6.5px, transparent 7px),
        linear-gradient(90deg, rgba(78, 124, 255, 0.36), rgba(70, 240, 248, 0.20) 52%, rgba(184, 120, 255, 0.32));
      border-bottom: 1px solid rgba(116, 218, 255, 0.34);
      pointer-events: none;
    }
    html[data-theme="dark"] .markdown-body pre:not(#\\#):not(#\\#)::after,
    html[data-theme="dark"] .otdp-code-glass::after {
      content: ""; position: absolute; top: 0; left: 0; width: 38%; height: 2px;
      background: linear-gradient(90deg, transparent, #46F0F8, #FFFFFF, #FF85E4, transparent);
      box-shadow: 0 0 10px rgba(108, 238, 255, 0.85);
      animation: otdp-scan 3.6s ease-in-out infinite;
      pointer-events: none;
    }
    html[data-theme="dark"] .markdown-body :not(pre) > code:not(#\\#) {
      background: rgba(38, 86, 162, 0.54) !important; color: #A6F2FF !important;
      border: 1px solid rgba(86, 240, 255, 0.44) !important; border-radius: 6px !important; padding: 1px 6px !important;
    }
    html[data-theme="dark"] .markdown-body blockquote:not(#\\#) {
      position: relative !important;
      background: linear-gradient(90deg, rgba(48, 96, 186, 0.38), rgba(122, 66, 184, 0.24)) !important;
      border: 1px solid rgba(116, 212, 255, 0.26) !important; border-left: none !important;
      border-radius: 10px !important; padding: 9px 14px 9px 17px !important; overflow: hidden !important;
      box-shadow: 0 8px 20px rgba(2, 5, 22, 0.42) !important;
    }
    html[data-theme="dark"] .markdown-body blockquote:not(#\\#)::before {
      content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px;
      border-radius: 10px 0 0 10px;
      background: linear-gradient(180deg, #46F0F8 0%, #6C8EFF 48%, #C478FF 78%, #FF85E4 100%);
      box-shadow: 0 0 12px rgba(108, 224, 255, 0.65); pointer-events: none;
    }

    /* ===== 8. 底部输入框 C 位 ===== */
    html[data-theme="dark"] .otdp-composer-shell {
      position: relative !important; overflow: visible !important;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0) 28%),
        linear-gradient(160deg, rgba(24, 44, 102, 0.76) 0%, rgba(16, 26, 68, 0.78) 56%, rgba(54, 28, 100, 0.74) 100%) !important;
      backdrop-filter: blur(24px) saturate(155%) !important;
      -webkit-backdrop-filter: blur(24px) saturate(155%) !important;
      border: 1.5px solid rgba(118, 218, 255, 0.36) !important; border-radius: 20px !important;
      box-shadow:
        0 22px 58px rgba(2, 4, 22, 0.80),
        0 8px 22px rgba(4, 6, 28, 0.60),
        0 0 36px rgba(78, 126, 255, 0.32),
        0 0 24px rgba(196, 120, 255, 0.24),
        inset 0 1px 0 rgba(255, 255, 255, 0.38) !important;
    }
    html[data-theme="dark"] .otdp-composer-shell::before {
      content: ""; position: absolute; inset: -1.6px; border-radius: inherit; padding: 2px;
      background: conic-gradient(from var(--otdp-angle),
        #46F0F8 0deg, #4E74FF 62deg, #B878FF 128deg, #FF85E4 196deg, #FFD67C 256deg, #42F59D 310deg, #46F0F8 360deg);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
      opacity: 0.96; pointer-events: none; animation: otdp-border-spin 6.8s linear infinite; z-index: 15;
    }

    /* ===== 9. 华丽七彩星光环绕「上下文 + 百分比 + 压缩」胶囊（加大字号 + 大香蕉真椭圆胶囊底图 + 立体阴影） ===== */
    .otdp-zy-capsule:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 7px !important;
      height: 32px !important;
      padding: 0 6px 0 10px !important;
      margin-left: 8px !important;
      border-radius: 999px !important;
      font-size: 13px !important;
      line-height: 1 !important;
      white-space: nowrap !important;
      flex-shrink: 0 !important;
      overflow: visible !important;
      font-variant-numeric: tabular-nums !important;
      -webkit-app-region: no-drag !important;
      background: rgba(120, 140, 180, 0.14) !important;
      border: 1px solid rgba(120, 140, 180, 0.24) !important;
      z-index: 6 !important;
    }
    html[data-theme="dark"] .otdp-zy-capsule:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(135deg, rgba(22, 54, 128, 0.80) 0%, rgba(36, 32, 108, 0.76) 52%, rgba(92, 34, 134, 0.76) 100%) !important;
      border: 1px solid transparent !important;
      box-shadow:
        0 8px 22px rgba(2, 5, 24, 0.62),
        0 0 20px rgba(70, 224, 255, 0.36),
        0 0 14px rgba(255, 118, 220, 0.28),
        inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
      color: #F2F8FF !important;
    }
    html[data-theme="dark"] .otdp-zy-capsule:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#)::before {
      content: "";
      position: absolute;
      inset: -1.4px;
      border-radius: 999px;
      padding: 1.6px;
      background: conic-gradient(from var(--otdp-angle),
        #46F0F8 0deg, #4D82FF 60deg, #C464FF 130deg, #FF7DE2 195deg, #FFE359 258deg, #42F59D 312deg, #46F0F8 360deg);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      pointer-events: none;
      animation: otdp-border-spin 4.6s linear infinite;
    }
    .otdp-zy-spark-cvs {
      position: absolute !important;
      inset: -11px -14px !important;
      width: calc(100% + 28px) !important;
      height: calc(100% + 22px) !important;
      pointer-events: none !important;
      z-index: 9 !important;
    }
    html:not([data-theme="dark"]) .otdp-zy-spark-cvs { display: none !important; }
    .otdp-zy-ring {
      width: 17px !important; height: 17px !important; border-radius: 999px !important; flex-shrink: 0 !important; display: inline-block !important;
      -webkit-mask: radial-gradient(circle, transparent 5.2px, #000 5.6px);
      mask: radial-gradient(circle, transparent 5.2px, #000 5.6px);
      box-shadow: 0 0 9px rgba(70, 240, 248, 0.58) !important;
    }
    .otdp-zy-pct {
      font-weight: 800 !important; font-size: 13.5px !important; letter-spacing: 0.01em !important;
    }
    html[data-theme="dark"] .otdp-zy-pct {
      background: linear-gradient(90deg, #7EF9FF, #CFAEFF, #FF9AE8);
      -webkit-background-clip: text; background-clip: text; color: transparent;
      filter: drop-shadow(0 0 6px rgba(70, 240, 248, 0.45));
    }
    .otdp-zy-txt { font-size: 12.5px !important; font-weight: 500 !important; opacity: 0.94 !important; }
    .otdp-zy-phase { font-size: 11.5px !important; opacity: 0.86 !important; max-width: 108px; overflow: hidden; text-overflow: ellipsis; }

    /* 「压缩」按钮：大香蕉真·炫彩科技椭圆胶囊素材 + 立体阴影（6x 特异性彻底消灭方块！） */
    .otdp-zy-compact:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      height: 24px !important;
      min-width: 62px !important;
      padding: 0 12px !important;
      border-radius: 999px !important;
      border: none !important;
      font-size: 12.5px !important;
      font-weight: 700 !important;
      line-height: 1 !important;
      cursor: pointer !important;
      overflow: visible !important;
      background: linear-gradient(135deg, rgba(96, 152, 245, 0.32), rgba(168, 120, 245, 0.32)) !important;
      color: #1F2A44 !important;
      box-shadow: 0 2px 8px rgba(32, 48, 92, 0.24) !important;
      transition: transform 140ms ease, filter 160ms ease, opacity 160ms ease !important;
    }
    html[data-theme="dark"] .otdp-zy-compact:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: transparent !important;
      color: #FFFFFF !important;
      text-shadow: 0 1px 4px rgba(8, 12, 40, 0.92), 0 0 8px rgba(70, 224, 255, 0.42) !important;
      box-shadow: 0 5px 14px rgba(2, 5, 24, 0.72), 0 2px 6px rgba(2, 5, 24, 0.56) !important;
    }
    .otdp-zy-compact-bg {
      position: absolute !important;
      inset: -1px -2px !important;
      width: calc(100% + 4px) !important;
      height: calc(100% + 2px) !important;
      object-fit: fill !important;
      pointer-events: none !important;
      user-select: none !important;
      border-radius: 999px !important;
      filter: drop-shadow(0 0 6px rgba(70, 224, 255, 0.48)) !important;
      z-index: 0 !important;
    }
    html:not([data-theme="dark"]) .otdp-zy-compact-bg { display: none !important; }
    .otdp-zy-compact-label {
      position: relative !important;
      z-index: 2 !important;
      letter-spacing: 0.04em !important;
    }
    html[data-theme="dark"] .otdp-zy-compact:hover:not(:disabled):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      transform: translateY(-1px) scale(1.03) !important;
      filter: brightness(1.12) drop-shadow(0 0 10px rgba(70, 240, 248, 0.70)) drop-shadow(0 0 8px rgba(255, 128, 224, 0.50)) !important;
    }
    .otdp-zy-compact:disabled:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      opacity: 0.55 !important; cursor: default !important;
    }
    .otdp-zy-cmd:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      height: 22px !important;
      width: 22px !important;
      min-width: 22px !important;
      padding: 0 !important;
      border-radius: 999px !important;
      font-size: 12px !important;
      font-weight: 700 !important;
      line-height: 1 !important;
      border: 1px solid rgba(132, 222, 255, 0.52) !important;
      background: linear-gradient(135deg, rgba(44, 86, 176, 0.62), rgba(92, 48, 152, 0.58)) !important;
      color: #E2F4FF !important;
      box-shadow: 0 3px 10px rgba(2, 5, 24, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
      cursor: pointer !important;
    }
    .otdp-zy-cmd:hover:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(135deg, rgba(70, 180, 255, 0.72), rgba(184, 108, 255, 0.70)) !important;
      color: #FFFFFF !important;
    }

    /* ===== 10. 透明晶刃真实 <img> 部件 ===== */
    .otdp-badge-img, .otdp-wing, .otdp-top-divider {
      pointer-events: none !important; user-select: none !important; object-fit: contain !important;
    }
    .otdp-badge-twin {
      position: absolute; right: 12px; bottom: 14px; width: 64px; height: 64px;
      opacity: 0.52; filter: drop-shadow(0 0 12px rgba(108, 204, 255, 0.72)); z-index: 2;
    }
    .otdp-badge-topstar {
      position: absolute; left: -12px; top: -12px; width: 28px; height: 28px;
      filter: drop-shadow(0 0 8px rgba(108, 224, 255, 0.90)); z-index: 8;
    }
    .otdp-badge-orbit {
      position: absolute; top: -18px; right: -14px; width: 44px; height: 38px;
      filter: drop-shadow(0 0 8px rgba(255, 214, 124, 0.80)) drop-shadow(0 0 12px rgba(184, 120, 255, 0.55));
      animation: otdp-pulse-glow 3.4s ease-in-out infinite; z-index: 8;
    }
    .otdp-badge-corner {
      position: absolute; left: -7px; top: -7px; width: 34px; height: 34px;
      filter: drop-shadow(0 0 8px rgba(108, 224, 255, 0.78)); z-index: 8;
    }
    .otdp-wing { position: absolute; bottom: -4px; width: 68px; height: 108px; z-index: 18; opacity: 0.98; }
    .otdp-wing.left  { left: -45px; animation: otdp-wing-breathe-l 4.4s ease-in-out infinite; }
    .otdp-wing.right { right: -45px; animation: otdp-wing-breathe-r 4.4s ease-in-out infinite; }
    @media (max-width: 960px) {
      .otdp-wing { width: 46px; height: 74px; }
      .otdp-wing.left  { left: -28px; }
      .otdp-wing.right { right: -28px; }
    }
    .otdp-top-divider {
      position: absolute; top: -19px; left: 50%; width: min(460px, 82%); height: 38px;
      transform: translateX(-50%); z-index: 19; opacity: 1;
      filter: drop-shadow(0 0 10px rgba(108, 224, 255, 0.88)) drop-shadow(0 0 20px rgba(196, 120, 255, 0.58));
      animation: otdp-twinkle 3.4s ease-in-out infinite;
    }

    html:not([data-theme="dark"]) .otdp-wing,
    html:not([data-theme="dark"]) .otdp-top-divider,
    html:not([data-theme="dark"]) .otdp-badge-img,
    html:not([data-theme="dark"]) .otdp-spark-canvas {
      display: none !important;
    }

    html[data-theme="dark"] button:not(#\\#):not(#\\#):not(#\\#)[aria-label*="发送"],
    html[data-theme="dark"] button:not(#\\#):not(#\\#):not(#\\#)[aria-label*="Send"] {
      background: linear-gradient(135deg, #FF72D8 0%, #B878FF 52%, #4E74FF 100%) !important;
      box-shadow: 0 4px 14px rgba(2, 5, 22, 0.52), 0 0 18px rgba(255, 114, 216, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.56) !important;
      color: #FFFFFF !important;
    }

    .otdp-spark-canvas {
      position: absolute; inset: -26px -62px; width: calc(100% + 124px); height: calc(100% + 52px);
      pointer-events: none !important; z-index: 17;
    }

    @media (prefers-reduced-motion: reduce) {
      .otdp-composer-shell::before,
      .otdp-ring-flow::after,
      .otdp-zy-capsule::before,
      .otdp-top-divider,
      .otdp-badge-orbit,
      .otdp-wing.left,
      .otdp-wing.right,
      button[role="switch"],
      .markdown-body pre::after,
      .otdp-code-glass::after {
        animation: none !important;
      }
    }
  `;

  function hexToRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbaStr(r, g, b, a) {
    return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
  }
  function sampleSpectrum(u) {
    const s = (((u % 1) + 1) % 1) * SPECTRUM.length;
    const i = Math.floor(s) % SPECTRUM.length;
    const j = (i + 1) % SPECTRUM.length;
    const f = s - Math.floor(s);
    const a = hexToRgb(SPECTRUM[i]), b = hexToRgb(SPECTRUM[j]);
    return [
      Math.round(a[0] + (b[0] - a[0]) * f),
      Math.round(a[1] + (b[1] - a[1]) * f),
      Math.round(a[2] + (b[2] - a[2]) * f),
    ];
  }

  function drawJewelStar(ctx, cx, cy, r, alpha, rgb, fr = 0.055, rot = 0) {
    if (alpha <= 0.02 || r < 0.8) return;
    const [cr, cg, cb] = rgb;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.translate(cx, cy);
    if (rot) ctx.rotate(rot);
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.35);
    halo.addColorStop(0, rgbaStr(255, 255, 255, alpha * 0.96));
    halo.addColorStop(0.24, rgbaStr(cr, cg, cb, alpha * 0.72));
    halo.addColorStop(0.58, rgbaStr(cr, cg, cb, alpha * 0.16));
    halo.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2); ctx.fill();

    const spike = (rx, ry, fill, al, ratio) => {
      ctx.fillStyle = fill; ctx.globalAlpha = Math.max(0, Math.min(1, al));
      ctx.beginPath();
      ctx.moveTo(0, -ry);
      ctx.quadraticCurveTo(rx * ratio, -ry * ratio, rx, 0);
      ctx.quadraticCurveTo(rx * ratio, ry * ratio, 0, ry);
      ctx.quadraticCurveTo(-rx * ratio, ry * ratio, -rx, 0);
      ctx.quadraticCurveTo(-rx * ratio, -ry * ratio, 0, -ry);
      ctx.closePath(); ctx.fill();
    };
    spike(r * 1.42, r * 1.42, `rgb(${cr},${cg},${cb})`, alpha * 0.80, fr * 1.35);
    spike(r * 1.12, r * 1.12, '#FFFFFF', alpha * 0.96, fr);
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(0, 0, Math.max(0.6, r * 0.11), 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function sampleRoundedRect(x, y, w, h, rad, u) {
    const r = Math.max(0, Math.min(rad, w / 2, h / 2));
    const straightX = w - 2 * r;
    const straightY = h - 2 * r;
    const arcLen = 0.5 * Math.PI * r;
    const total = 2 * (straightX + straightY) + 4 * arcLen;
    let d = ((((u % 1) + 1) % 1) * total);
    if (d < straightX) return { x: x + r + d, y };
    d -= straightX;
    if (d < arcLen) { const a = -Math.PI / 2 + (d / arcLen) * (Math.PI / 2); return { x: x + w - r + Math.cos(a) * r, y: y + r + Math.sin(a) * r }; }
    d -= arcLen;
    if (d < straightY) return { x: x + w, y: y + r + d };
    d -= straightY;
    if (d < arcLen) { const a = (d / arcLen) * (Math.PI / 2); return { x: x + w - r + Math.cos(a) * r, y: y + h - r + Math.sin(a) * r }; }
    d -= arcLen;
    if (d < straightX) return { x: x + w - r - d, y: y + h };
    d -= straightX;
    if (d < arcLen) { const a = Math.PI / 2 + (d / arcLen) * (Math.PI / 2); return { x: x + r + Math.cos(a) * r, y: y + h - r + Math.sin(a) * r }; }
    d -= arcLen;
    if (d < straightY) return { x, y: y + h - r - d };
    d -= straightY;
    const a = Math.PI + (d / Math.max(0.001, arcLen)) * (Math.PI / 2);
    return { x: x + r + Math.cos(a) * r, y: y + r + Math.sin(a) * r };
  }

  // 丝绸级连续极光彗尾：单条连续外晕 + 精准无缝衔接渐变带（零重叠竖纹、零珍珠串！）
  function drawRainbowComet(ctx, x, y, w, h, rad, headU, tailLen, dir, colorShift, lw, alpha) {
    const segs = 120;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const step = tailLen / segs;

    // 1) 整条连续外柔光晕（单次 stroke，绝无任何分段接缝！）
    ctx.beginPath();
    for (let s = 0; s <= segs; s++) {
      const pt = sampleRoundedRect(x, y, w, h, rad, headU - dir * (s * step));
      if (s === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
    }
    const [r0, g0, b0] = sampleSpectrum(colorShift);
    const [r1, g1, b1] = sampleSpectrum(colorShift + 0.42);
    const pHead = sampleRoundedRect(x, y, w, h, rad, headU);
    const pTail = sampleRoundedRect(x, y, w, h, rad, headU - dir * tailLen);
    const haloGrad = ctx.createLinearGradient(pHead.x, pHead.y, pTail.x, pTail.y);
    haloGrad.addColorStop(0, rgbaStr(r0, g0, b0, alpha * 0.40));
    haloGrad.addColorStop(0.55, rgbaStr(r1, g1, b1, alpha * 0.16));
    haloGrad.addColorStop(1, rgbaStr(r1, g1, b1, 0));
    ctx.strokeStyle = haloGrad;
    ctx.lineWidth = lw * 3.6;
    ctx.stroke();

    // 2) 主虹光带（lineCap: 'butt' 严格 s -> s+1 无重叠拼接，彻底消除竖纹！）
    ctx.lineCap = 'butt';
    const pts = [];
    for (let s = 0; s <= segs; s++) {
      pts.push(sampleRoundedRect(x, y, w, h, rad, headU - dir * (s * step)));
    }
    for (let s = 0; s < segs; s++) {
      const u0 = s / segs;
      const p0 = pts[s], p1 = pts[s + 1];
      const fade = Math.pow(1 - u0, 1.55);
      const [cr, cg, cb] = sampleSpectrum(colorShift + u0 * 0.44);
      ctx.strokeStyle = rgbaStr(cr, cg, cb, fade * alpha * 0.90);
      ctx.lineWidth = Math.max(0.7, lw * 1.45 * (0.16 + fade * 0.84));
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();

      if (u0 < 0.58) {
        const wf = Math.pow(1 - u0 / 0.58, 1.35);
        ctx.strokeStyle = rgbaStr(255, 255, 255, wf * alpha * 0.82);
        ctx.lineWidth = Math.max(0.5, lw * 0.45 * wf);
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      }
    }

    const glow = ctx.createRadialGradient(pHead.x, pHead.y, 0, pHead.x, pHead.y, lw * 4.8);
    glow.addColorStop(0, 'rgba(255,255,255,1)');
    glow.addColorStop(0.26, rgbaStr(r0, g0, b0, 0.88));
    glow.addColorStop(0.62, rgbaStr(r0, g0, b0, 0.24));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(pHead.x, pHead.y, lw * 4.8, 0, Math.PI * 2); ctx.fill();
    drawJewelStar(ctx, pHead.x, pHead.y, lw * 3.1, alpha * 0.92, [r0, g0, b0], 0.055);
    ctx.restore();
  }

  function ensureStyle() {
    try {
      const head = document.head;
      const root = head || document.documentElement;
      if (!root) return false;
      let st = document.getElementById('otdp-dark-prism-style');
      if (!st) {
        st = document.createElement('style');
        st.id = 'otdp-dark-prism-style';
        st.textContent = CSS;
        root.appendChild(st);
      } else if (head && st.parentElement !== head) {
        head.appendChild(st);
      }
      if (document.documentElement) document.documentElement.dataset.otdp = '2.3.0';
      return true;
    } catch (err) {
      console.warn('[otdp] ensureStyle error:', err);
      return false;
    }
  }

  function makeImg(cls, src) {
    const img = document.createElement('img');
    img.className = cls; img.alt = ''; img.src = src; img.draggable = false;
    img.setAttribute('aria-hidden', 'true');
    return img;
  }

  function attachBadgeOnce(el, key, cls, src) {
    if (!el || el.dataset[key] === '1') return;
    el.dataset[key] = '1';
    el.appendChild(makeImg('otdp-badge-img ' + cls, src));
  }

  // ===== 华丽七彩星光环绕「上下文 + 百分比 + 压缩」胶囊（通过 window.__OTDP_ZY__ 实时驱动） =====
  function findExecModeButton(shell) {
    if (!shell) return null;
    const btns = [...shell.querySelectorAll('button')];
    const hit = btns.find(b => {
      const tx = (b.textContent || '').trim();
      return /完全访问|标准模式|只读|YOLO|Full access|Standard|Read-only/i.test(tx) && b.getBoundingClientRect().width > 20;
    });
    if (hit) return hit;
    // 无权限按钮时兜底挂在额度或模型按钮后
    return btns.find(b => /5h\s*\d+%|周\s*\d+%/.test(b.textContent || '') && b.getBoundingClientRect().width > 20) || null;
  }

  function fmtTok(n) {
    if (n == null || !Number.isFinite(n)) return '—';
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e5 ? 1 : 1).replace(/\.0$/, '') + 'K';
    return String(Math.round(n));
  }

  function startCapsuleSparks(cap, cvs) {
    if (cap.dataset.otdpCapSpark === '1') return;
    cap.dataset.otdpCapSpark = '1';
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sp = Array.from({ length: 7 }, (_, i) => ({
      u: i / 7,
      ph: Math.random() * Math.PI * 2,
      sz: 2.8 + (i % 3) * 1.1,
      hue: i / 7,
    }));
    function tick(ts) {
      if (!cap.isConnected) return;
      try {
        if (document.documentElement && document.documentElement.getAttribute('data-theme') === 'dark') {
          const r = cvs.getBoundingClientRect();
          if (r.width > 40 && r.height > 20) {
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const cw = Math.round(r.width * dpr), ch = Math.round(r.height * dpr);
            if (cvs.width !== cw || cvs.height !== ch) { cvs.width = cw; cvs.height = ch; }
            const ctx = cvs.getContext('2d');
            if (ctx) {
              ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
              ctx.clearRect(0, 0, r.width, r.height);
              const t = ts / 1000;
              for (const s of sp) {
                const u = reduceMotion ? s.u : (s.u + t * 0.14) % 1;
                const pt = sampleRoundedRect(12, 10, r.width - 24, r.height - 20, 14, u);
                const tw = reduceMotion ? 0.85 : Math.pow(0.5 + 0.5 * Math.sin(t * 2.6 + s.ph), 1.8);
                const rgb = sampleSpectrum(s.hue + (reduceMotion ? 0 : t * 0.12));
                drawJewelStar(ctx, pt.x, pt.y, s.sz * (0.72 + tw * 0.45), 0.22 + tw * 0.78, rgb, 0.06);
              }
            }
          }
        }
      } catch (_) {}
      if (!reduceMotion) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function readZyBridge() {
    // 1) 首选共享 DOM 桥接（100% 穿透 Electron contextIsolation 隔离世界！）
    try {
      const bridge = document.getElementById('otdp-zy-bridge');
      const raw = (bridge && bridge.getAttribute('data-zy')) || (document.documentElement && document.documentElement.getAttribute('data-otdp-zy'));
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && typeof obj === 'object') return obj;
      }
    } catch (_) {}
    // 2) 兼容同世界直连（预览页 / 非隔离环境）
    if (window.__OTDP_ZY__ && typeof window.__OTDP_ZY__ === 'object') return window.__OTDP_ZY__;
    return null;
  }

  function syncZyCapsule(shell) {
    if (!shell) return;
    const z = readZyBridge();
    if (!z) return;
    const execBtn = findExecModeButton(shell);
    if (!execBtn) return;
    const anchor = execBtn.closest('span.shrink-0') || execBtn;
    const bar = anchor.parentElement;
    if (!bar) return;

    let cap = document.getElementById('otdp-zy-live-capsule');
    if (!cap || cap.parentElement !== bar) {
      if (cap) cap.remove();
      cap = document.createElement('div');
      cap.id = 'otdp-zy-live-capsule';
      cap.className = 'otdp-zy-capsule';
      cap.innerHTML =
        '<canvas class="otdp-zy-spark-cvs" aria-hidden="true"></canvas>' +
        '<span class="otdp-zy-ring"></span>' +
        '<strong class="otdp-zy-pct"></strong>' +
        '<span class="otdp-zy-txt"></span>' +
        '<span class="otdp-zy-phase" style="display:none"></span>' +
        '<button type="button" class="otdp-zy-compact"><img class="otdp-zy-compact-bg" alt="" aria-hidden="true" draggable="false" src="' + (ASSETS.btnCapsule || '') + '"><span class="otdp-zy-compact-label">压缩</span></button>' +
        '<button type="button" class="otdp-zy-cmd" title="/compact · /ys · /reboot">/</button>';
      anchor.insertAdjacentElement('afterend', cap);
      cap.querySelector('.otdp-zy-compact').addEventListener('click', (ev) => {
        ev.stopPropagation();
        const nativeBtn = document.getElementById('otdp-zy-native-compact');
        if (nativeBtn) { nativeBtn.click(); return; }
        if (window.__OTDP_ZY__ && typeof window.__OTDP_ZY__.compact === 'function') {
          window.__OTDP_ZY__.compact();
        }
      });
      cap.querySelector('.otdp-zy-cmd').addEventListener('click', (ev) => {
        ev.stopPropagation();
        const nativeHelp = document.getElementById('otdp-zy-native-help');
        if (nativeHelp) { nativeHelp.click(); return; }
        if (window.__OTDP_ZY__ && typeof window.__OTDP_ZY__.help === 'function') {
          window.__OTDP_ZY__.help();
        }
      });
      startCapsuleSparks(cap, cap.querySelector('.otdp-zy-spark-cvs'));
    }

    const ring = cap.querySelector('.otdp-zy-ring');
    const pctEl = cap.querySelector('.otdp-zy-pct');
    const txtEl = cap.querySelector('.otdp-zy-txt');
    const phaseEl = cap.querySelector('.otdp-zy-phase');
    const btnC = cap.querySelector('.otdp-zy-compact');
    const pct = z.pct;
    const col = pct == null ? '#46F0F8' : pct >= 90 ? '#FF526A' : pct >= 75 ? '#FFD166' : '#46F0F8';
    ring.style.display = pct != null ? 'inline-block' : 'none';
    if (pct != null) {
      ring.style.background = `conic-gradient(${col} 0% ${Math.min(100, pct)}%, rgba(136,160,210,0.28) ${Math.min(100, pct)}% 100%)`;
      pctEl.style.display = 'inline';
      pctEl.textContent = pct + '%';
    } else {
      pctEl.style.display = 'none';
    }
    txtEl.textContent = z.tokens == null ? '上下文 —' : fmtTok(z.tokens) + (z.max ? '/' + fmtTok(z.max) : '');
    txtEl.title = z.tokens == null ? '暂未上报或获取失败' : `上下文 ${z.tokens} / ${z.max || '未知'} tokens`;
    if (z.isDsh && z.phase) {
      phaseEl.style.display = 'inline';
      phaseEl.textContent = z.phase;
      phaseEl.title = z.phaseTitle || z.phase;
    } else {
      phaseEl.style.display = 'none';
    }
    btnC.disabled = !!z.busy;
    const lblEl = btnC.querySelector('.otdp-zy-compact-label');
    if (lblEl) lblEl.textContent = z.compacting ? '压缩中…' : '压缩';
    else btnC.textContent = z.compacting ? '压缩中…' : '压缩';
    btnC.title = z.compactTitle || '/compact';
  }

  // ===== 识别并美化右侧「定时任务 | 会话信息」抽屉 =====
  function markRightDrawer() {
    const candidates = [...document.querySelectorAll('div, aside, section')];
    for (const el of candidates) {
      if (el.classList.contains('otdp-right-drawer')) continue;
      if (el.closest('.otdp-right-drawer') || el.closest('.app-sidebar') || el.closest('.ot-settings-page')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 250 || r.width > 640 || r.height < window.innerHeight * 0.55) continue;
      if (r.right < window.innerWidth - 28) continue;
      const tx = el.textContent || '';
      if (tx.includes('会话信息') && (tx.includes('定时任务') || tx.includes('上下文大小') || tx.includes('运行环境'))) {
        // 尽量找最贴近侧边抽屉本体的直接外框（避免误标记全屏容器）
        el.classList.add('otdp-right-drawer');
        // 把里面的上下文进度条升级为七曜彩虹发光条
        el.querySelectorAll('div, span').forEach(bar => {
          const br = bar.getBoundingClientRect();
          if (br.height >= 2 && br.height <= 8 && br.width >= 30 && br.width < r.width * 0.92) {
            const bg = getComputedStyle(bar).backgroundColor;
            if (bg && !bg.includes('0)') && (bar.style.width || '').includes('%')) {
              bar.classList.add('otdp-right-drawer-bar');
            }
          }
        });
      }
    }
  }

  function decorateComposer(shell) {
    if (!shell || shell.dataset.otdpComposer === '1') return;
    shell.dataset.otdpComposer = '1';
    shell.classList.add('otdp-composer-shell');

    const cvs = document.createElement('canvas');
    cvs.className = 'otdp-spark-canvas';
    cvs.setAttribute('aria-hidden', 'true');

    shell.appendChild(makeImg('otdp-wing left', ASSETS.wingLeft));
    shell.appendChild(makeImg('otdp-wing right', ASSETS.wingRight));
    shell.appendChild(makeImg('otdp-top-divider', ASSETS.divider));
    shell.appendChild(cvs);

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stars = Array.from({ length: 22 }, (_, i) => {
      const zone = i < 8 ? 'left' : i < 16 ? 'right' : i < 19 ? 'top' : 'bottom';
      return {
        zone, rx: Math.random(), ry: Math.random(),
        size: zone === 'left' || zone === 'right' ? (3.8 + Math.random() * 5.8) : (3.2 + Math.random() * 4.4),
        ph: Math.random() * Math.PI * 2, sp: 0.9 + Math.random() * 1.6,
        hue: (i / 22) + Math.random() * 0.12, rot: (Math.random() - 0.5) * 0.25,
      };
    });
    const dust = Array.from({ length: 18 }, (_, i) => ({
      zone: i < 7 ? 'left' : i < 14 ? 'right' : 'edge',
      rx: Math.random(), ry: Math.random(), r: 0.7 + Math.random() * 1.1,
      ph: Math.random() * Math.PI * 2, sp: 1.4 + Math.random() * 2.0, hue: i / 18,
    }));

    function drawEffects(ts) {
      if (!shell.isConnected) return;
      try {
        if (document.documentElement && document.documentElement.getAttribute('data-theme') === 'dark') {
          const rect = cvs.getBoundingClientRect();
          if (rect.width > 80 && rect.height > 40) {
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
            if (cvs.width !== cw || cvs.height !== ch) { cvs.width = cw; cvs.height = ch; }
            const ctx = cvs.getContext('2d');
            if (ctx) {
              ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
              ctx.clearRect(0, 0, rect.width, rect.height);
              const t = ts / 1000;
              const padX = 62, padY = 26;
              const bx = padX - 1, by = padY - 1;
              const bw = rect.width - padX * 2 + 2, bh = rect.height - padY * 2 + 2;
              const u1 = reduceMotion ? 0.14 : (t / 6.2) % 1;
              const u2 = reduceMotion ? 0.64 : (t / 6.2 + 0.5) % 1;
              const u3 = reduceMotion ? 0.38 : (-(t / 9.4)) % 1;
              drawRainbowComet(ctx, bx, by, bw, bh, 21, u1, 0.16, 1, t * 0.08, 2.2, 0.90);
              drawRainbowComet(ctx, bx, by, bw, bh, 21, u2, 0.16, 1, t * 0.08 + 0.5, 2.0, 0.84);
              drawRainbowComet(ctx, bx + 2, by + 2, bw - 4, bh - 4, 19, u3, 0.11, -1, 0.55 + t * 0.05, 1.15, 0.48);

              for (const st of stars) {
                const twinkle = reduceMotion ? 0.86 : Math.pow(0.5 + 0.5 * Math.sin(t * st.sp + st.ph), 2.2);
                const alpha = reduceMotion ? 0.72 : (0.14 + 0.86 * twinkle);
                let sx, sy;
                if (st.zone === 'left') {
                  sx = 8 + st.rx * 58; sy = 16 + st.ry * (rect.height - 32) + (reduceMotion ? 0 : Math.sin(t * 0.85 + st.ph) * 6);
                } else if (st.zone === 'right') {
                  sx = rect.width - 66 + st.rx * 58; sy = 16 + st.ry * (rect.height - 32) + (reduceMotion ? 0 : Math.cos(t * 0.85 + st.ph) * 6);
                } else if (st.zone === 'top') {
                  sx = 90 + st.rx * (rect.width - 180); sy = 8 + st.ry * 22 + (reduceMotion ? 0 : Math.sin(t * 1.1 + st.ph) * 3.5);
                } else {
                  sx = 90 + st.rx * (rect.width - 180); sy = rect.height - 28 + st.ry * 20 + (reduceMotion ? 0 : Math.cos(t * 1.1 + st.ph) * 3);
                }
                const rgb = sampleSpectrum(st.hue + (reduceMotion ? 0 : t * 0.07));
                drawJewelStar(ctx, sx, sy, st.size * (0.76 + twinkle * 0.36), alpha, rgb, 0.052, st.rot);
              }
              ctx.save();
              ctx.globalCompositeOperation = 'screen';
              for (const d of dust) {
                const alpha = reduceMotion ? 0.48 : (0.16 + 0.64 * Math.pow(0.5 + 0.5 * Math.sin(t * d.sp + d.ph), 2));
                let px, py;
                if (d.zone === 'left') {
                  px = 6 + d.rx * 56; py = 14 + d.ry * (rect.height - 28) + (reduceMotion ? 0 : Math.sin(t * 0.9 + d.ph) * 5);
                } else if (d.zone === 'right') {
                  px = rect.width - 62 + d.rx * 56; py = 14 + d.ry * (rect.height - 28) + (reduceMotion ? 0 : Math.cos(t * 0.9 + d.ph) * 5);
                } else {
                  px = 70 + d.rx * (rect.width - 140); py = (d.ry < 0.5 ? 12 : rect.height - 12) + (reduceMotion ? 0 : Math.sin(t * 1.1 + d.ph) * 4);
                }
                const [cr, cg, cb] = sampleSpectrum(d.hue + (reduceMotion ? 0 : t * 0.06));
                ctx.fillStyle = rgbaStr(cr, cg, cb, alpha);
                ctx.beginPath(); ctx.arc(px, py, d.r, 0, Math.PI * 2); ctx.fill();
              }
              ctx.restore();
            }
          }
        }
      } catch (_) {}
      if (!reduceMotion) requestAnimationFrame(drawEffects);
    }
    requestAnimationFrame(drawEffects);
  }

  function findComposerShell() {
    const ta = [...document.querySelectorAll('[data-composer-editing-fields] textarea, textarea.text-content, textarea')]
      .find(el => {
        if (!el || el.getClientRects().length === 0) return false;
        const r = el.getBoundingClientRect();
        return r.width >= 200 && r.bottom > window.innerHeight * 0.45;
      });
    if (!ta) return null;
    const exact = ta.closest('.rounded-ui-composer.bg-ui-composer-bg, .bg-ui-composer-bg.rounded-ui-composer, .rounded-ui-composer');
    if (exact) {
      const er = exact.getBoundingClientRect();
      if (er.width >= 300 && er.height >= 56 && er.height <= 460) return exact;
    }
    let node = ta.parentElement;
    for (let i = 0; node && i < 8; i++) {
      const cls = String(node.className || '');
      const hasRounded = cls.includes('rounded-') || parseFloat(getComputedStyle(node).borderRadius) >= 14;
      const rect = node.getBoundingClientRect();
      if (hasRounded && rect.width >= 320 && rect.height >= 64 && rect.height <= 460) {
        if (node.querySelector('button')) return node;
      }
      node = node.parentElement;
    }
    return ta.parentElement;
  }

  // ===== 全站字体大小上限解锁器：16px -> 27px（ui / content / code 三项均生效！） =====
  const FONT_EXT_KEY = 'opentandem.font-preferences-otdp';
  const FONT_ORIG_KEY = 'opentandem.font-preferences';
  const FONT_DEFAULTS = { ui: 14, content: 14, code: 12 };
  const FONT_MIN = 12, FONT_MAX = 27;
  const FONT_CATS = ['ui', 'content', 'code'];

  function loadExtFonts() {
    try {
      const ext = JSON.parse(window.localStorage.getItem(FONT_EXT_KEY) || 'null');
      if (ext && typeof ext === 'object') {
        const res = { ...FONT_DEFAULTS };
        for (const k of FONT_CATS) {
          const v = Number(ext[k]);
          if (Number.isInteger(v) && v >= FONT_MIN && v <= FONT_MAX) res[k] = v;
        }
        return res;
      }
      const orig = JSON.parse(window.localStorage.getItem(FONT_ORIG_KEY) || 'null');
      if (orig && typeof orig === 'object') {
        const res = { ...FONT_DEFAULTS };
        for (const k of FONT_CATS) {
          const v = Number(orig[k]);
          if (Number.isInteger(v) && v >= FONT_MIN && v <= FONT_MAX) res[k] = v;
        }
        return res;
      }
    } catch (_) {}
    return { ...FONT_DEFAULTS };
  }

  function saveExtFonts(prefs) {
    try { window.localStorage.setItem(FONT_EXT_KEY, JSON.stringify(prefs)); } catch (_) {}
    // 12..16 的值也同步写回官方 key，保持一致
    try {
      const clamped = {};
      for (const k of FONT_CATS) clamped[k] = Math.max(FONT_MIN, Math.min(16, prefs[k]));
      window.localStorage.setItem(FONT_ORIG_KEY, JSON.stringify(clamped));
    } catch (_) {}
  }

  function applyExtFonts(prefs) {
    if (!document.body) return;
    const p = prefs || loadExtFonts();
    let changed = false;
    for (const k of FONT_CATS) {
      const want = `${p[k]}px`;
      if (document.body.style.getPropertyValue(`--font-preference-${k}`) !== want) {
        document.body.style.setProperty(`--font-preference-${k}`, want, 'important');
        changed = true;
      }
    }
    const scale = String(p.ui / FONT_DEFAULTS.ui);
    if (document.body.style.getPropertyValue('--font-preference-ui-scale') !== scale) {
      document.body.style.setProperty('--font-preference-ui-scale', scale, 'important');
      changed = true;
    }
    return changed;
  }

  function unlockFontSizeSettings() {
    applyExtFonts();
    // 找到设置页「字体大小」section
    const inputs = [...document.querySelectorAll('.ot-settings-content input[type="number"], input[type="number"][min="12"]')];
    const fontInputs = inputs.filter(inp => {
      const sec = inp.closest('section');
      const tx = (sec && sec.textContent) || '';
      return inp.min === '12' && (inp.max === '16' || inp.max === '27' || /字体大小|Font size/i.test(tx));
    });
    if (!fontInputs.length) return;

    const prefs = loadExtFonts();
    const nativeSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;

    fontInputs.forEach((inp, idx) => {
      const cat = FONT_CATS[idx] || FONT_CATS[0];
      if (inp.max !== String(FONT_MAX)) inp.max = String(FONT_MAX);

      // 把输入框显示同步为实际扩展值（若 React 回弹成 16 且用户非正在输入中）
      if (document.activeElement !== inp && prefs[cat] > 16 && inp.value !== String(prefs[cat])) {
        if (nativeSetter) nativeSetter.call(inp, String(prefs[cat]));
        else inp.value = String(prefs[cat]);
      }

      if (inp.dataset.otdpFontUnlocked === '1') return;
      inp.dataset.otdpFontUnlocked = '1';

      const applyFromInput = (commit) => {
        const v = Number(inp.value);
        if (Number.isInteger(v) && v >= FONT_MIN && v <= FONT_MAX) {
          const cur = loadExtFonts();
          cur[cat] = v;
          saveExtFonts(cur);
          applyExtFonts(cur);
          if (commit && v > 16) {
            setTimeout(() => {
              if (document.activeElement !== inp && inp.isConnected) {
                if (nativeSetter) nativeSetter.call(inp, String(v));
                else inp.value = String(v);
              }
            }, 30);
          }
        } else if (commit) {
          const cur = loadExtFonts();
          setTimeout(() => {
            if (document.activeElement !== inp && inp.isConnected) {
              if (nativeSetter) nativeSetter.call(inp, String(cur[cat]));
              else inp.value = String(cur[cat]);
            }
          }, 30);
        }
      };

      inp.addEventListener('input', () => applyFromInput(false));
      inp.addEventListener('change', () => applyFromInput(true));
      inp.addEventListener('blur', () => applyFromInput(true));
      inp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') applyFromInput(true);
      });

      // 更新提示文案：12 到 16 -> 12 到 27
      const sec = inp.closest('section');
      if (sec && sec.dataset.otdpFontHintFixed !== '1') {
        sec.dataset.otdpFontHintFixed = '1';
        sec.querySelectorAll('p').forEach(p => {
          if (p.textContent && p.textContent.includes('16') && /12\s*(到|to)\s*16/i.test(p.textContent)) {
            p.textContent = p.textContent.replace(/12(\s*(?:到|to)\s*)16/gi, (_m, sep) => '12' + sep + '27');
          }
        });
        // 监听「恢复默认」按钮
        sec.querySelectorAll('button').forEach(b => {
          if (/恢复默认|Reset/i.test(b.textContent || '')) {
            b.addEventListener('click', () => {
              saveExtFonts({ ...FONT_DEFAULTS });
              applyExtFonts({ ...FONT_DEFAULTS });
            });
          }
        });
      }
    });
  }

  function scan() {
    try {
      if (!ensureStyle()) return;
      unlockFontSizeSettings();
      const shell = findComposerShell();
      if (shell) syncZyCapsule(shell);
      if (!document.documentElement || document.documentElement.getAttribute('data-theme') !== 'dark') return;

      const sb = document.querySelector('.ot-secondary-column') || document.querySelector('.app-sidebar');
      if (sb) attachBadgeOnce(sb, 'otdpTwin', 'otdp-badge-twin', ASSETS.twinBlades);

      if (shell) decorateComposer(shell);
      markRightDrawer();

      document.querySelectorAll('.ot-link-out-card').forEach(el => {
        el.classList.add('otdp-ring-flow');
        attachBadgeOnce(el, 'otdpStar', 'otdp-badge-topstar', ASSETS.topStar);
      });

      document.querySelectorAll('.markdown-body').forEach(el => {
        if (el.closest('.otdp-composer-shell') || el.closest('.otdp-user-bubble') || el.closest('.otdp-right-drawer')) return;
        if (el.textContent && el.textContent.trim().length > 0 && el.getBoundingClientRect().width > 120) {
          if (!el.parentElement?.closest('.otdp-agent-card')) {
            el.classList.add('otdp-agent-card', 'otdp-ring-flow');
            attachBadgeOnce(el, 'otdpCorner', 'otdp-badge-corner', ASSETS.cornerTL);
          }
        }
      });

      document.querySelectorAll('.bg-ui-message-self, .ui-message-self, [class*="message-self"], [data-message-role="user"] > div').forEach(el => {
        if (el.closest('.otdp-composer-shell') || el.closest('.otdp-right-drawer')) return;
        if (el.parentElement?.closest('.otdp-user-bubble')) return;
        const r = el.getBoundingClientRect();
        if (r.width > 40 && r.height > 20) {
          el.classList.add('otdp-user-bubble', 'otdp-ring-flow');
          attachBadgeOnce(el, 'otdpOrbit', 'otdp-badge-orbit', ASSETS.orbitStar);
        }
      });

      document.querySelectorAll('.ot-settings-content .rounded-ui-popover, [data-settings-panel]').forEach(el => {
        if (el.getBoundingClientRect().width > 180) el.classList.add('otdp-ring-flow');
      });
    } catch (err) {
      console.warn('[otdp] scan error:', err);
    }
  }

  window.addEventListener('otdp-zy-update', () => {
    const shell = findComposerShell();
    if (shell) syncZyCapsule(shell);
  });

  let booted = false;
  function boot() {
    if (booted) return;
    if (!document.documentElement) { setTimeout(boot, 50); return; }
    booted = true;
    try {
      ensureStyle();
      const mo = new MutationObserver(() => {
        clearTimeout(window.__otdpScanTimer);
        window.__otdpScanTimer = setTimeout(scan, 100);
      });
      mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-theme', 'data-otdp-zy', 'data-zy'] });
      scan();
      setInterval(scan, 1000);
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { ensureStyle(); scan(); }, { once: true });
      }
      window.addEventListener('load', () => { ensureStyle(); scan(); }, { once: true });
    } catch (err) {
      booted = false;
      console.warn('[otdp] boot error:', err);
    }
  }

  if (document.documentElement) {
    boot();
  } else {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
    setTimeout(boot, 50);
  }
})();
