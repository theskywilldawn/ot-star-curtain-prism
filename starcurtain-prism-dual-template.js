// OpenTandem · 双模式《星刃棱镜 / 冰晶玻璃》+ 星幕真底层直嵌 + 可调炫彩琉璃玻璃 v3.5
// 1) 保留 v3.2~v3.4 全套双模式光翼/流光/大香蕉椭圆压缩胶囊/上下文直连/27px字体上限/未来圆SC Medium/星幕DOM最底层直嵌
// 2) 新增「玻璃窗不透明度 (0~100%) + 模糊度 (0~30px)」实时热调变量，直接联动星幕托盘右键与设置窗滑块
// 3) 深色输入框文字升级为锐利纯白色 (#FFFFFF) + 亮青星光光标，彻底告别发灰字体
(function () {
  'use strict';
  if (window.__OT_DARK_PRISM_THEME__) return;
  window.__OT_DARK_PRISM_THEME__ = '3.5.0';
  const LIGHT_SPECTRUM = ['#00B4FF', '#3F6BFF', '#9B4DFF', '#FF4FC3', '#F5A623', '#00C49A', '#00B4FF'];
  const isDarkTheme = () => document.documentElement && document.documentElement.getAttribute('data-theme') === 'dark';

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

    /* ===== 2. 左侧双栏彻底穿透官方 5x :not(#\\#) 规则（最窄图标轨 + 项目列表栏） ===== */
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
    html[data-theme="dark"] .ot-main-topbar:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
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
    html[data-theme="dark"] .otdp-composer-shell:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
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
    html[data-theme="dark"] .otdp-composer-shell:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#)::before {
      content: ""; position: absolute; inset: -1.6px; border-radius: inherit; padding: 2px;
      background: conic-gradient(from var(--otdp-angle),
        #46F0F8 0deg, #4E74FF 62deg, #B878FF 128deg, #FF85E4 196deg, #FFD67C 256deg, #42F59D 310deg, #46F0F8 360deg);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
      opacity: 0.96; pointer-events: none; animation: otdp-border-spin 6.8s linear infinite; z-index: 15;
    }

    /* ===== 9. 华丽七彩星光环绕「上下文 + 百分比 + 压缩」胶囊（加大字号 + 大香蕉真椭圆胶囊底图 + 立体阴影） ===== */
    /* 窄聊天栏（例如右侧抽屉拉得特别宽时）自动换行不挤扁按钮、不裁掉压缩胶囊 */
    .otdp-composer-shell .otdp-zy-bar-wrap:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      flex-wrap: wrap !important;
      row-gap: 6px !important;
    }
    .otdp-composer-shell .otdp-zy-bar-wrap > span:not(#\\#),
    .otdp-composer-shell .otdp-zy-bar-wrap button:not(#\\#) {
      white-space: nowrap !important;
    }
    .otdp-zy-capsule:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 7px !important;
      height: 32px !important;
      padding: 0 6px 0 10px !important;
      margin-left: 4px !important;
      max-width: 100% !important;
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

    /* 双模式 v3.0：浅色模式启用《STARCURTAIN / GLASS UI》冰晶玻璃，不再隐藏装饰 */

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


    /* =====================================================================
       浅色冰晶《STARCURTAIN / GLASS UI》v3.0 — 严格限定 html:not([data-theme="dark"])
       深色《星刃棱镜》v2.4.1 规则 100% 保持原样零回归！
       ===================================================================== */
    html:not([data-theme="dark"]):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      --color-ui-shell: rgba(235, 243, 255, 0.24);
      --color-ui-panel: rgba(244, 249, 255, 0.68);
      --color-ui-s-shell: rgba(236, 244, 255, 0.62);
      --color-ui-s-panel: rgba(244, 249, 255, 0.72);
      --color-ui-s-surface: rgba(248, 251, 255, 0.74);
      --color-ui-composer-bg: rgba(245, 250, 255, 0.78);
      --color-ui-message-agent: rgba(244, 249, 255, 0.68);
      --color-ui-message-self: rgba(230, 212, 255, 0.76);
      --color-ui-message-line: rgba(98, 152, 242, 0.42);
      --color-ui-s-line: rgba(98, 148, 236, 0.28);
      --color-ui-s-line-strong: rgba(124, 132, 238, 0.46);
      --color-ui-s-active: rgba(66, 178, 255, 0.22);
      --color-ui-s-selected: rgba(88, 162, 255, 0.24);
      --color-ui-s-hover: rgba(96, 156, 248, 0.14);
      --color-ui-row-active: rgba(66, 186, 255, 0.22);
      --color-ui-row-hover: rgba(108, 156, 248, 0.12);
      --color-ui-accent: #3F7BFF;
      --color-ui-s-text: #162348;
      --color-ui-s-secondary: #384B7A;
      --color-ui-s-muted: #556898;
      --color-ui-link-in: rgba(220, 238, 255, 0.76);
      --color-ui-link-out: rgba(236, 222, 255, 0.76);
      --color-ui-popover: rgba(248, 251, 255, 0.92);
      --color-ui-dialog: rgba(248, 251, 255, 0.94);
      --color-comfort-list-bg: rgba(238, 246, 255, 0.66);
      --color-brand-active-row-desktop: rgba(74, 188, 255, 0.20);
      --color-brand-blue-ink: #1C42A8;
      --color-ui-scrollbar-thumb: rgba(102, 156, 242, 0.44);
      --color-ui-scrollbar-thumb-hover: rgba(162, 108, 245, 0.72);
    }

    @keyframes otdp-wing-breathe-l-light {
      0%, 100% { transform: translateY(0px) rotate(0deg); filter: brightness(1.08) saturate(1.12) drop-shadow(0 4px 10px rgba(68, 118, 228, 0.38)) drop-shadow(0 0 12px rgba(168, 108, 255, 0.28)); }
      50%      { transform: translateY(-3px) rotate(-1.6deg); filter: brightness(1.14) saturate(1.18) drop-shadow(0 6px 14px rgba(56, 178, 248, 0.50)) drop-shadow(0 0 18px rgba(255, 112, 212, 0.38)); }
    }
    @keyframes otdp-wing-breathe-r-light {
      0%, 100% { transform: translateY(0px) rotate(0deg); filter: brightness(1.08) saturate(1.12) drop-shadow(0 4px 10px rgba(68, 118, 228, 0.38)) drop-shadow(0 0 12px rgba(168, 108, 255, 0.28)); }
      50%      { transform: translateY(-3px) rotate(1.6deg); filter: brightness(1.14) saturate(1.18) drop-shadow(0 6px 14px rgba(56, 178, 248, 0.50)) drop-shadow(0 0 18px rgba(255, 112, 212, 0.38)); }
    }
    /* 浅色左侧双栏：冰白蓝紫磨砂玻璃 + 亮青紫棱镜竖边 + 景深投影 */
    html:not([data-theme="dark"]) .ot-dual-rail .ot-primary-rail:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .ot-primary-rail:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      background: linear-gradient(180deg, rgba(244, 249, 255, 0.80) 0%, rgba(232, 242, 255, 0.74) 54%, rgba(246, 236, 255, 0.80) 100%) !important;
      backdrop-filter: blur(22px) saturate(145%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(145%) !important;
      border-right: 1.5px solid rgba(102, 178, 248, 0.56) !important;
      box-shadow:
        6px 0 24px rgba(58, 86, 156, 0.16),
        inset -1px 0 0 rgba(206, 134, 255, 0.34),
        inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
      z-index: 25 !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .ot-primary-rail .ot-rail-entry[aria-current="page"] .ot-rail-iconbox:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .ot-dual-rail .ot-primary-rail .ot-rail-button:not(.ot-rail-entry)[aria-current="page"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(135deg, #32D8F5 0%, #5284FF 52%, #C074FF 100%) !important;
      color: #FFFFFF !important;
      box-shadow:
        0 4px 12px rgba(62, 108, 224, 0.38),
        0 0 14px rgba(70, 212, 255, 0.45),
        inset 0 1px 0 rgba(255, 255, 255, 0.78) !important;
      border-radius: 12px !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .ot-primary-rail .ot-rail-iconbox:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .ot-primary-rail .ot-rail-button:not([aria-current="page"]):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      color: #2E4884 !important;
    }
    html:not([data-theme="dark"]) .ot-primary-rail .ot-rail-button[aria-current="page"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(135deg, #32D8F5 0%, #5284FF 52%, #C074FF 100%) !important;
      color: #FFFFFF !important;
      border-radius: 12px !important;
      box-shadow: 0 4px 12px rgba(62, 108, 224, 0.36), 0 0 12px rgba(70, 212, 255, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.78) !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .ot-primary-rail .ot-rail-entry:hover .ot-rail-iconbox:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(135deg, rgba(66, 214, 255, 0.24), rgba(176, 118, 255, 0.22)) !important;
      color: #2046A8 !important;
    }

    html:not([data-theme="dark"]) .ot-dual-rail .app-sidebar:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      background: transparent !important;
      border-right: 1.5px solid rgba(102, 178, 248, 0.50) !important;
      box-shadow:
        10px 0 32px rgba(56, 86, 162, 0.16),
        inset -1px 0 0 rgba(210, 140, 255, 0.30) !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .ot-secondary-column:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      background: linear-gradient(180deg, rgba(242, 248, 255, 0.74) 0%, rgba(235, 244, 255, 0.68) 52%, rgba(246, 238, 255, 0.74) 100%) !important;
      backdrop-filter: blur(22px) saturate(142%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(142%) !important;
      box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.90) !important;
      color: #162348 !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .ot-secondary-heading:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(70, 214, 255, 0.16), rgba(96, 128, 255, 0.12), rgba(206, 134, 255, 0.14)) !important;
      border-bottom: 1.2px solid rgba(108, 178, 248, 0.44) !important;
      box-shadow: 0 3px 12px rgba(64, 98, 182, 0.10) !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .ot-secondary-column [data-project-drop-id]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      border-color: rgba(110, 162, 242, 0.22) !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .ot-secondary-column [data-task-drop-id][aria-current="page"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .ot-dual-rail .ot-secondary-column [data-employee-drop-id][aria-current="page"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .app-sidebar [aria-current="page"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .app-sidebar .bg-ui-row-active:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(76, 224, 252, 0.34) 0%, rgba(110, 164, 255, 0.32) 56%, rgba(208, 152, 255, 0.30) 100%) !important;
      border: 1.2px solid rgba(86, 178, 252, 0.78) !important;
      box-shadow:
        0 6px 16px rgba(58, 102, 214, 0.18),
        0 0 12px rgba(70, 212, 255, 0.26),
        inset 3px 0 0 #26C8F0,
        inset 0 1px 0 rgba(255, 255, 255, 0.88) !important;
      border-radius: 10px !important;
      color: #162E7A !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .app-sidebar::after {
      content: ""; position: absolute; top: 0; right: -1px; bottom: 0; width: 2px;
      background: linear-gradient(180deg, #42D8FF, #6A8CFF, #C27AFF, #FF88DC, #42D8FF);
      opacity: 0.72; pointer-events: none; z-index: 6;
    }
    html:not([data-theme="dark"]) .ot-sidebar-resizer:hover::after,
    html:not([data-theme="dark"]) .ot-sidebar-resizer:active::after {
      content: ""; position: absolute; inset: 0 auto 0 50%; width: 2px; transform: translateX(-50%);
      background: linear-gradient(180deg, transparent, #2CC8F8, #A868FF, #FF70CF, transparent);
      box-shadow: 0 0 10px rgba(70, 186, 255, 0.70); pointer-events: none;
    }

    /* 浅色右侧「定时任务 | 会话信息」抽屉 */
    html:not([data-theme="dark"]) .otdp-right-drawer:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(180deg, rgba(246, 250, 255, 0.90) 0%, rgba(239, 246, 255, 0.87) 52%, rgba(248, 241, 255, 0.90) 100%) !important;
      backdrop-filter: blur(28px) saturate(155%) !important;
      -webkit-backdrop-filter: blur(28px) saturate(155%) !important;
      border-left: 1.8px solid rgba(92, 172, 248, 0.72) !important;
      box-shadow:
        -14px 0 40px rgba(48, 78, 158, 0.24),
        inset 1px 0 0 rgba(206, 134, 255, 0.42),
        inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
      color: #162348 !important;
      z-index: 28 !important;
    }
    html:not([data-theme="dark"]) .otdp-right-drawer > div:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background-color: transparent !important;
    }
    html:not([data-theme="dark"]) .otdp-right-drawer [role="tablist"] button[aria-selected="true"]:not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .otdp-right-drawer [role="tab"][aria-selected="true"]:not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(66, 218, 255, 0.34), rgba(114, 146, 255, 0.32), rgba(206, 134, 255, 0.32)) !important;
      border: 1.2px solid rgba(86, 168, 250, 0.72) !important;
      color: #183482 !important;
      box-shadow: 0 3px 10px rgba(62, 108, 224, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.86) !important;
      border-radius: 9px !important;
    }
    html:not([data-theme="dark"]) .otdp-right-drawer .bg-ui-chip:not(#\\#):not(#\\#) {
      background: linear-gradient(135deg, rgba(226, 242, 255, 0.78), rgba(238, 226, 255, 0.72)) !important;
      border: 1px solid rgba(102, 174, 246, 0.48) !important;
      box-shadow: 0 6px 16px rgba(58, 92, 176, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.88) !important;
      border-radius: 10px !important;
    }
    html:not([data-theme="dark"]) .otdp-right-drawer-bar {
      background: linear-gradient(90deg, #18C8F5 0%, #5284FF 48%, #B46CFF 78%, #FF68CC 100%) !important;
      box-shadow: 0 0 10px rgba(70, 178, 255, 0.48) !important;
      border-radius: 999px !important;
    }

    /* 浅色顶部栏 */
    html:not([data-theme="dark"]) .ot-main-topbar:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      background: linear-gradient(90deg, rgba(245, 250, 255, 0.90) 0%, rgba(240, 247, 255, 0.86) 52%, rgba(249, 241, 255, 0.89) 100%) !important;
      backdrop-filter: blur(26px) saturate(155%) !important;
      -webkit-backdrop-filter: blur(26px) saturate(155%) !important;
      border-bottom: 1.5px solid rgba(92, 172, 248, 0.62) !important;
      box-shadow: 0 8px 24px rgba(52, 82, 158, 0.16), 0 1px 0 rgba(214, 148, 255, 0.34) !important;
      color: #162348 !important;
      z-index: 30 !important;
    }

    /* 浅色设置页全覆盖 + 真实开关拨钮 */
    html:not([data-theme="dark"]) .ot-settings-page:not(#\\#):not(#\\#) {
      background: linear-gradient(180deg, rgba(238, 245, 255, 0.28) 0%, rgba(244, 238, 255, 0.34) 100%) !important;
      color: #162348 !important;
    }
    html:not([data-theme="dark"]) .ot-settings-toolbar:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(242, 248, 255, 0.80), rgba(246, 238, 255, 0.76)) !important;
      backdrop-filter: blur(18px) saturate(145%) !important;
      border-bottom: 1.2px solid rgba(102, 178, 248, 0.46) !important;
      box-shadow: 0 6px 20px rgba(58, 86, 158, 0.12) !important;
    }
    html:not([data-theme="dark"]) .ot-settings-page aside:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(180deg, rgba(242, 248, 255, 0.78) 0%, rgba(235, 244, 255, 0.72) 54%, rgba(246, 238, 255, 0.78) 100%) !important;
      backdrop-filter: blur(22px) saturate(145%) !important;
      border-right: 1.4px solid rgba(102, 178, 248, 0.48) !important;
      box-shadow: 8px 0 28px rgba(58, 86, 158, 0.14) !important;
    }
    html:not([data-theme="dark"]) .ot-settings-page aside button[aria-current="page"]:not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .ot-settings-page aside .bg-ui-s-active:not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .ot-settings-page aside .bg-ui-row-active:not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .ot-settings-page aside .bg-ui-s-selected:not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(70, 224, 252, 0.34), rgba(108, 162, 255, 0.32) 58%, rgba(210, 152, 255, 0.32)) !important;
      border: 1.2px solid rgba(86, 176, 250, 0.76) !important;
      color: #162E7A !important;
      box-shadow: 0 4px 12px rgba(58, 102, 214, 0.16), inset 3px 0 0 #26C8F0, inset 0 1px 0 rgba(255, 255, 255, 0.88) !important;
    }
    html:not([data-theme="dark"]) .ot-settings-content .rounded-ui-popover:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) [data-settings-panel]:not(#\\#):not(#\\#) {
      position: relative !important;
      background: linear-gradient(160deg, rgba(246, 250, 255, 0.78) 0%, rgba(240, 246, 255, 0.72) 58%, rgba(248, 240, 255, 0.76) 100%) !important;
      backdrop-filter: blur(20px) saturate(145%) !important;
      -webkit-backdrop-filter: blur(20px) saturate(145%) !important;
      border: 1.4px solid rgba(112, 168, 248, 0.42) !important;
      border-radius: 15px !important;
      box-shadow:
        0 16px 38px rgba(54, 82, 158, 0.18),
        0 5px 14px rgba(62, 92, 172, 0.12),
        inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
    }
    html:not([data-theme="dark"]) .ot-setting-row:not(#\\#):not(#\\#) {
      border-top-color: rgba(112, 162, 238, 0.24) !important;
    }
    html:not([data-theme="dark"]) .ot-setting-row:hover:not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgba(70, 212, 255, 0.10), rgba(188, 128, 255, 0.08), transparent) !important;
    }
    html:not([data-theme="dark"]) button[role="switch"][aria-checked="true"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, #1ED8F8 0%, #4E82FF 46%, #B46CFF 80%, #FF68D2 100%) !important;
      background-size: 180% 100% !important;
      animation: otdp-switch-flow 5.5s ease-in-out infinite !important;
      border: 1px solid rgba(255, 255, 255, 0.88) !important;
      box-shadow: 0 0 12px rgba(70, 198, 255, 0.50), 0 0 8px rgba(255, 118, 218, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.58) !important;
    }
    html:not([data-theme="dark"]) button[role="switch"][aria-checked="true"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) > span {
      background: #FFFFFF !important;
      box-shadow: 0 1px 6px rgba(32, 68, 168, 0.36) !important;
    }
    html:not([data-theme="dark"]) button[role="switch"][aria-checked="false"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: rgba(214, 226, 248, 0.84) !important;
      border: 1px solid rgba(118, 152, 220, 0.48) !important;
      box-shadow: inset 0 2px 5px rgba(56, 86, 156, 0.16) !important;
    }
    html:not([data-theme="dark"]) button[role="switch"][aria-checked="false"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) > span {
      background: #FFFFFF !important;
      box-shadow: 0 1px 4px rgba(56, 82, 148, 0.28) !important;
    }
    html:not([data-theme="dark"]) .ot-settings-page select:not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .ot-settings-page input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not(#\\#):not(#\\#) {
      background: rgba(248, 252, 255, 0.86) !important;
      border: 1.3px solid rgba(108, 162, 242, 0.52) !important;
      color: #162348 !important;
      border-radius: 9px !important;
      box-shadow: inset 0 1px 3px rgba(62, 92, 168, 0.10), 0 2px 8px rgba(68, 102, 188, 0.08) !important;
    }
    html:not([data-theme="dark"]) .ot-settings-page select:focus:not(#\\#),
    html:not([data-theme="dark"]) .ot-settings-page input:focus:not(#\\#) {
      border-color: rgba(46, 178, 252, 0.90) !important;
      box-shadow: 0 0 12px rgba(56, 186, 255, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.90) !important;
      outline: none !important;
    }
    html:not([data-theme="dark"]) .ot-settings-content .ot-setting-row small {
      color: #4B6092 !important;
    }
    html:not([data-theme="dark"]) .ot-settings-page aside button:hover:not([aria-current="page"]) {
      background: linear-gradient(90deg, rgba(70, 212, 255, 0.14), rgba(188, 128, 255, 0.12)) !important;
    }
    html:not([data-theme="dark"]) .bg-ui-popover:not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .bg-ui-dialog:not(#\\#):not(#\\#) {
      backdrop-filter: blur(22px) saturate(145%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(145%) !important;
      border-color: rgba(108, 174, 248, 0.54) !important;
      box-shadow: 0 20px 50px rgba(46, 72, 146, 0.24), 0 6px 18px rgba(62, 92, 172, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
    }

    /* 浅色环绕流光描边 */
    html:not([data-theme="dark"]) .otdp-ring-flow::after {
      content: ""; position: absolute; inset: -1.4px; border-radius: inherit; padding: 1.5px;
      background: conic-gradient(from var(--otdp-angle),
        rgba(38, 206, 255, 0.85) 0deg,
        rgba(84, 128, 255, 0.72) 60deg,
        rgba(176, 104, 255, 0.85) 125deg,
        rgba(255, 108, 210, 0.80) 190deg,
        rgba(255, 198, 92, 0.56) 245deg,
        rgba(42, 212, 168, 0.54) 300deg,
        rgba(38, 206, 255, 0.85) 360deg);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
      opacity: 0.78; pointer-events: none !important; animation: otdp-border-spin 10.5s linear infinite; z-index: 4;
    }

    /* 浅色跨会话卡 + 用户星紫粉冰晶气泡 + AI 冰白磨砂玻璃大卡片 */
    html:not([data-theme="dark"]) .ot-link-out-card:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important; overflow: visible !important;
      background: linear-gradient(90deg, rgba(226, 241, 255, 0.88) 0%, rgba(240, 230, 255, 0.86) 58%, rgba(253, 228, 248, 0.88) 100%) !important;
      backdrop-filter: blur(20px) saturate(148%) !important;
      border: 1.5px solid rgba(98, 168, 248, 0.62) !important;
      color: #162348 !important;
      box-shadow: 0 12px 28px rgba(52, 82, 162, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
      border-radius: 13px !important;
    }
    html:not([data-theme="dark"]) .otdp-user-bubble:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important; overflow: visible !important;
      background: linear-gradient(135deg, rgba(222, 200, 255, 0.88) 0%, rgba(246, 210, 252, 0.86) 56%, rgba(206, 226, 255, 0.88) 100%) !important;
      backdrop-filter: blur(22px) saturate(150%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(150%) !important;
      border: 1.6px solid rgba(176, 112, 250, 0.72) !important;
      color: #201A4A !important;
      box-shadow:
        0 14px 32px rgba(96, 62, 184, 0.26),
        0 4px 12px rgba(72, 92, 186, 0.16),
        inset 0 1px 0 rgba(255, 255, 255, 0.95) !important;
      border-radius: 16px 16px 4px 16px !important;
    }
    html:not([data-theme="dark"]) .otdp-agent-card:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important; overflow: visible !important;
      background: linear-gradient(160deg, rgba(248, 251, 255, 0.86) 0%, rgba(240, 247, 255, 0.83) 58%, rgba(249, 242, 255, 0.85) 100%) !important;
      backdrop-filter: blur(22px) saturate(148%) !important;
      -webkit-backdrop-filter: blur(22px) saturate(148%) !important;
      border: 1.5px solid rgba(98, 172, 250, 0.62) !important;
      color: #162348 !important;
      box-shadow:
        0 16px 40px rgba(48, 78, 158, 0.22),
        0 5px 14px rgba(62, 92, 172, 0.14),
        inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
      border-radius: 16px !important; padding: 14px 18px !important;
    }

    /* 浅色模式下代码窗保持 overview-v2.png 绝美深海星空蓝玻璃反差！ */
    html:not([data-theme="dark"]) .markdown-body pre:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .otdp-code-glass {
      position: relative !important;
      background: linear-gradient(180deg, rgba(28, 48, 114, 0.92) 0%, rgba(18, 30, 78, 0.94) 100%) !important;
      color: #EEF5FF !important;
      border: 1.5px solid rgba(86, 198, 255, 0.72) !important;
      border-radius: 14px !important; padding-top: 34px !important; overflow: hidden !important;
      box-shadow: 0 14px 32px rgba(32, 56, 128, 0.28), 0 0 16px rgba(70, 186, 255, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
    }
    html:not([data-theme="dark"]) .markdown-body pre:not(#\\#):not(#\\#) code {
      color: #EEF5FF !important;
    }
    html:not([data-theme="dark"]) .markdown-body pre:not(#\\#):not(#\\#)::before,
    html:not([data-theme="dark"]) .otdp-code-glass::before {
      content: "STARCURTAIN CODE";
      position: absolute; left: 0; right: 0; top: 0; height: 26px; padding-left: 66px;
      display: flex; align-items: center; justify-content: flex-start;
      font: 600 9.5px/1 "Segoe UI", system-ui, sans-serif; letter-spacing: 0.12em;
      color: rgba(218, 240, 255, 0.86);
      background:
        radial-gradient(circle at 16px 13px, #FF6E8F 4.2px, rgba(255,110,143,0.22) 6.5px, transparent 7px),
        radial-gradient(circle at 32px 13px, #FFD67C 4.2px, rgba(255,214,124,0.22) 6.5px, transparent 7px),
        radial-gradient(circle at 48px 13px, #46F0F8 4.2px, rgba(70,240,248,0.22) 6.5px, transparent 7px),
        linear-gradient(90deg, rgba(78, 124, 255, 0.42), rgba(70, 240, 248, 0.24) 52%, rgba(184, 120, 255, 0.38));
      border-bottom: 1px solid rgba(116, 218, 255, 0.38); pointer-events: none;
    }
    html:not([data-theme="dark"]) .markdown-body pre:not(#\\#):not(#\\#)::after,
    html:not([data-theme="dark"]) .otdp-code-glass::after {
      content: ""; position: absolute; top: 0; left: 0; width: 38%; height: 2px;
      background: linear-gradient(90deg, transparent, #46F0F8, #FFFFFF, #FF85E4, transparent);
      box-shadow: 0 0 10px rgba(108, 238, 255, 0.88); animation: otdp-scan 3.6s ease-in-out infinite; pointer-events: none;
    }
    html:not([data-theme="dark"]) .markdown-body :not(pre) > code:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: rgba(214, 236, 255, 0.82) !important; color: #1A3E96 !important;
      border: 1px solid rgba(86, 178, 248, 0.52) !important; border-radius: 6px !important; padding: 1px 6px !important;
    }
    html:not([data-theme="dark"]) .markdown-body blockquote:not(#\\#) {
      position: relative !important;
      background: linear-gradient(90deg, rgba(220, 238, 255, 0.62), rgba(242, 224, 255, 0.50)) !important;
      border: 1px solid rgba(116, 174, 248, 0.34) !important; border-left: none !important;
      border-radius: 10px !important; padding: 9px 14px 9px 17px !important; overflow: hidden !important;
      color: #213462 !important;
    }
    html:not([data-theme="dark"]) .markdown-body blockquote:not(#\\#)::before {
      content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; border-radius: 10px 0 0 10px;
      background: linear-gradient(180deg, #22CCF5 0%, #5684FF 48%, #B468FF 78%, #FF68CC 100%);
      pointer-events: none;
    }

    /* 浅色底部输入框 C 位：亮冰白星穹玻璃 + 彩虹跑马灯 + 立体投影 */
    html:not([data-theme="dark"]) .otdp-composer-shell:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important; overflow: visible !important;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.62) 0%, rgba(255, 255, 255, 0.08) 36%),
        linear-gradient(160deg, rgba(248, 251, 255, 0.90) 0%, rgba(238, 246, 255, 0.87) 56%, rgba(250, 239, 255, 0.88) 100%) !important;
      backdrop-filter: blur(26px) saturate(155%) !important;
      -webkit-backdrop-filter: blur(26px) saturate(155%) !important;
      border: 1.6px solid rgba(98, 172, 250, 0.62) !important; border-radius: 20px !important;
      box-shadow:
        0 20px 48px rgba(44, 72, 152, 0.28),
        0 6px 18px rgba(62, 92, 172, 0.18),
        0 0 28px rgba(86, 168, 255, 0.24),
        inset 0 1px 0 rgba(255, 255, 255, 0.98) !important;
      color: #162348 !important;
    }
    html:not([data-theme="dark"]) .otdp-composer-shell:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#)::before {
      content: ""; position: absolute; inset: -1.6px; border-radius: inherit; padding: 2px;
      background: conic-gradient(from var(--otdp-angle),
        #1ED8F8 0deg, #4B80FF 62deg, #AA68FF 128deg, #FF64CE 196deg, #F5B238 256deg, #18D4A4 310deg, #1ED8F8 360deg);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
      opacity: 0.92; pointer-events: none; animation: otdp-border-spin 6.8s linear infinite; z-index: 15;
    }

    /* 浅色上下文胶囊 + 大香蕉真椭圆胶囊「压缩」按钮 */
    html:not([data-theme="dark"]) .otdp-zy-capsule:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(135deg, rgba(242, 249, 255, 0.88) 0%, rgba(232, 242, 255, 0.84) 52%, rgba(248, 234, 255, 0.86) 100%) !important;
      border: 1px solid transparent !important;
      box-shadow: 0 6px 16px rgba(54, 86, 168, 0.20), 0 0 14px rgba(70, 192, 255, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.95) !important;
      color: #162348 !important;
    }
    html:not([data-theme="dark"]) .otdp-zy-capsule:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#)::before {
      content: ""; position: absolute; inset: -1.4px; border-radius: 999px; padding: 1.6px;
      background: conic-gradient(from var(--otdp-angle),
        #1ED8F8 0deg, #4B80FF 60deg, #AA68FF 130deg, #FF64CE 195deg, #F5B238 258deg, #18D4A4 312deg, #1ED8F8 360deg);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor; mask-composite: exclude;
      pointer-events: none; animation: otdp-border-spin 4.6s linear infinite;
    }
    html:not([data-theme="dark"]) .otdp-zy-pct {
      background: linear-gradient(90deg, #0098E0, #6846FF, #E036A8);
      -webkit-background-clip: text; background-clip: text; color: transparent;
    }
    html:not([data-theme="dark"]) .otdp-zy-compact:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: transparent !important;
      color: #FFFFFF !important;
      text-shadow: 0 1px 4px rgba(24, 34, 88, 0.85) !important;
      box-shadow: 0 4px 12px rgba(54, 86, 168, 0.34), 0 0 8px rgba(70, 198, 255, 0.34) !important;
    }
    html:not([data-theme="dark"]) .otdp-zy-compact-bg {
      display: block !important;
      filter: brightness(1.06) saturate(1.16) drop-shadow(0 0 5px rgba(70, 188, 255, 0.42)) !important;
    }
    html:not([data-theme="dark"]) .otdp-zy-cmd:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(135deg, rgba(226, 240, 255, 0.92), rgba(240, 224, 255, 0.92)) !important;
      border: 1px solid rgba(98, 162, 244, 0.62) !important;
      color: #2044A0 !important;
      box-shadow: 0 2px 6px rgba(54, 86, 168, 0.16) !important;
    }
    html:not([data-theme="dark"]) .otdp-wing.left {
      animation: otdp-wing-breathe-l-light 4.4s ease-in-out infinite !important;
    }
    html:not([data-theme="dark"]) .otdp-wing.right {
      animation: otdp-wing-breathe-r-light 4.4s ease-in-out infinite !important;
    }
    html:not([data-theme="dark"]) .otdp-top-divider {
      filter: brightness(1.08) saturate(1.18) drop-shadow(0 3px 10px rgba(72, 128, 236, 0.48)) !important;
    }
    html:not([data-theme="dark"]) .otdp-badge-twin {
      opacity: 0.48;
      filter: brightness(0.96) saturate(1.16) drop-shadow(0 2px 8px rgba(68, 108, 214, 0.36));
    }
    html:not([data-theme="dark"]) button:not(#\\#):not(#\\#):not(#\\#)[aria-label*="发送"],
    html:not([data-theme="dark"]) button:not(#\\#):not(#\\#):not(#\\#)[aria-label*="Send"] {
      background: linear-gradient(135deg, #FF5EC8 0%, #A864FF 52%, #4478FF 100%) !important;
      box-shadow: 0 4px 14px rgba(128, 72, 218, 0.38), 0 0 14px rgba(255, 98, 204, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.68) !important;
      color: #FFFFFF !important;
    }

    /* =====================================================================
       全站字体恢复：未来圆SC Medium（本地直连，代码块保留等宽字体 + 中文圆体回退）
       ===================================================================== */
    @font-face {
      font-family: "OTDP-Weilaiyuan";
      src: local("未来圆SC Medium"), local("SC-Medium"), local("未来圆SC");
      font-weight: 100 599;
      font-style: normal;
    }
    @font-face {
      font-family: "OTDP-Weilaiyuan";
      src: local("未来圆SC Bold"), local("未来圆SC Medium"), local("SC-Medium"), local("未来圆SC");
      font-weight: 600 900;
      font-style: normal;
    }
    html:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      --font-sans: "OTDP-Weilaiyuan", "未来圆SC Medium", "未来圆SC", "Microsoft YaHei UI", system-ui, sans-serif;
      --font-ui: "OTDP-Weilaiyuan", "未来圆SC Medium", "未来圆SC", "Microsoft YaHei UI", system-ui, sans-serif;
      --font-content: "OTDP-Weilaiyuan", "未来圆SC Medium", "未来圆SC", "Microsoft YaHei UI", system-ui, sans-serif;
    }
    html:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    body:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    body button:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    body input:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    body textarea:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    body select:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    .markdown-body:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    .ot-secondary-column:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    .otdp-right-drawer:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    .ot-settings-page:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      font-family: "OTDP-Weilaiyuan", "未来圆SC Medium", "未来圆SC", "Microsoft YaHei UI", system-ui, sans-serif !important;
      font-synthesis: weight style;
    }
    pre:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    code:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    kbd:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    samp:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    .font-mono:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      font-family: "Cascadia Code", "Cascadia Mono", Consolas, "OTDP-Weilaiyuan", "未来圆SC Medium", monospace !important;
    }

    /* =====================================================================
       星幕真底层直嵌舞台 (#otdp-bg-stage, z-index:0) + 炫彩半透明彩色琉璃玻璃 v3.4
       参考 DSH 晶透玻璃窗 + 大香蕉 3 双模式棱镜琉璃设计：
       - 深色主题：偏深色四色炫彩琉璃（深湖青 → 深星蓝 → 幻夜紫 → 暗魅玫紫，0.36~0.50 透度，blur 10~12px）
       - 浅色主题：偏浅色四色炫彩琉璃（浅水青 → 晴空蓝 → 薰衣草紫 → 樱花粉霞，0.46~0.58 透度，blur 10~12px）
       ===================================================================== */
    #otdp-bg-stage {
      position: fixed !important;
      inset: 0 !important;
      z-index: 0 !important;
      pointer-events: none !important;
      overflow: hidden !important;
      opacity: 0;
      visibility: hidden;
      transition: opacity 320ms ease, visibility 320ms ease;
      background: #050816;
    }
    html:not([data-theme="dark"]) #otdp-bg-stage {
      background: #EAF2FF;
    }
    html.otdp-bg-active #otdp-bg-stage {
      opacity: 1 !important;
      visibility: visible !important;
    }
    #otdp-bg-video {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      object-position: center center !important;
      opacity: var(--otdp-bg-alpha, 0.45) !important;
      transition: opacity 160ms linear;
      transform: translateZ(0);
      will-change: opacity;
      pointer-events: none !important;
    }
    #otdp-bg-scrim {
      position: absolute !important;
      inset: 0 !important;
      pointer-events: none !important;
      background: radial-gradient(ellipse at 54% 48%, rgba(4, 8, 24, 0.00) 0%, rgba(4, 8, 24, 0.06) 76%, rgba(4, 8, 24, 0.18) 100%);
    }
    html:not([data-theme="dark"]) #otdp-bg-scrim {
      background: radial-gradient(ellipse at 54% 48%, rgba(242, 248, 255, 0.00) 0%, rgba(235, 244, 255, 0.08) 76%, rgba(226, 238, 255, 0.16) 100%);
    }

    /* 根画布与主对话留白彻底透空，确保底层循环视频高清透出，所有前景 UI 均在 z-index >= 1 */
    html.otdp-bg-active:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      --color-ui-shell: transparent;
      --color-ui-canvas: transparent;
      background: #050816 !important;
    }
    html.otdp-bg-active:not([data-theme="dark"]):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      --color-ui-shell: transparent;
      --color-ui-canvas: transparent;
      background: #EAF2FF !important;
    }
    html.otdp-bg-active body:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: transparent !important;
      background-color: transparent !important;
    }
    html.otdp-bg-active .otdp-app-root-above:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      position: relative !important;
      z-index: 1 !important;
    }
    html.otdp-bg-active .otdp-transparent-shell:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html.otdp-bg-active .ot-dual-rail:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html.otdp-bg-active .ot-dual-rail > main:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: transparent !important;
      background-color: transparent !important;
      background-image: none !important;
    }

    /* =====================================================================
       A. 动态可调琉璃参数默认值（由星幕托盘/设置窗滑块实时写入 html.style！）
       ===================================================================== */
    html:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      --otdp-glass-a: 0.44;
      --otdp-glass-blur: 10px;
      --otdp-da: 0.44;
      --otdp-da-lo: 0.38;
      --otdp-da-hi: 0.48;
      --otdp-da-pop: 0.62;
      --otdp-da-code: 0.64;
      --otdp-la: 0.54;
      --otdp-la-lo: 0.48;
      --otdp-la-hi: 0.58;
      --otdp-la-pop: 0.70;
      --otdp-la-code: 0.70;
      --otdp-blur: 10px;
      --otdp-blur-hi: 12px;
      --otdp-blur-pop: 14px;
    }

    /* =====================================================================
       B. 深色主题 · 偏深色炫彩半透明彩色玻璃（不透明度 & 模糊度全量实时响应星幕滑块！）
       ===================================================================== */
    html[data-theme="dark"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      --color-ui-panel: rgb(18 42 92 / var(--otdp-da));
      --color-ui-s-shell: rgb(16 36 86 / var(--otdp-da-lo));
      --color-ui-s-panel: rgb(24 36 94 / var(--otdp-da));
      --color-ui-s-surface: rgb(34 38 102 / var(--otdp-da-hi));
      --color-ui-composer-bg: rgb(20 38 92 / var(--otdp-da-hi));
      --color-ui-message-agent: rgb(16 42 92 / var(--otdp-da));
      --color-ui-message-self: rgb(102 34 134 / var(--otdp-da-hi));
      --color-ui-popover: rgb(22 30 78 / var(--otdp-da-pop));
      --color-ui-dialog: rgb(20 28 74 / var(--otdp-da-pop));
      --color-comfort-list-bg: rgb(18 36 88 / var(--otdp-da-lo));
    }

    /* 深色左侧图标轨：深极光青 → 深宝石蓝 → 幻夜紫 → 暗霓虹玫紫 炫彩透明玻璃 */
    html[data-theme="dark"] .ot-dual-rail .ot-primary-rail:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .ot-primary-rail:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 20%, transparent 48%),
        linear-gradient(180deg, rgb(14 78 122 / var(--otdp-da)) 0%, rgb(26 40 114 / var(--otdp-da-lo)) 36%, rgb(76 26 122 / var(--otdp-da)) 70%, rgb(118 26 102 / var(--otdp-da)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(185%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(185%) !important;
      border-right: 1.4px solid rgba(124, 232, 255, 0.56) !important;
      box-shadow:
        6px 0 28px rgba(2, 6, 24, 0.42),
        inset -1px 0 0 rgba(255, 138, 232, 0.42),
        inset 0 1px 0 rgba(255, 255, 255, 0.34) !important;
    }

    /* 深色左侧项目侧栏：通透四色炫彩深琉璃 */
    html[data-theme="dark"] .ot-dual-rail .ot-secondary-column:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        radial-gradient(circle at 18% 8%, rgba(56, 224, 255, 0.14) 0%, transparent 46%),
        radial-gradient(circle at 86% 88%, rgba(226, 98, 255, 0.16) 0%, transparent 50%),
        linear-gradient(180deg, rgb(14 66 112 / var(--otdp-da-lo)) 0%, rgb(22 34 96 / var(--otdp-da-lo)) 38%, rgb(62 24 108 / var(--otdp-da-lo)) 72%, rgb(102 24 94 / var(--otdp-da)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      box-shadow:
        inset 1px 0 0 rgba(132, 236, 255, 0.28),
        inset 0 1px 0 rgba(255, 255, 255, 0.26) !important;
    }
    html[data-theme="dark"] .ot-dual-rail .ot-secondary-column *:not(#\\#) {
      text-shadow: 0 1px 3px rgba(2, 5, 20, 0.92), 0 0 8px rgba(4, 10, 32, 0.56);
    }

    /* 深色顶部栏：水平四色炫彩深琉璃 */
    html[data-theme="dark"] .ot-main-topbar:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, transparent 55%),
        linear-gradient(90deg, rgb(14 72 116 / var(--otdp-da)) 0%, rgb(28 38 106 / var(--otdp-da-lo)) 36%, rgb(76 26 116 / var(--otdp-da)) 70%, rgb(114 26 98 / var(--otdp-da)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      border-bottom: 1.4px solid rgba(126, 228, 255, 0.50) !important;
      box-shadow: 0 8px 26px rgba(2, 5, 24, 0.38), inset 0 -1px 0 rgba(255, 138, 232, 0.28) !important;
    }
    html[data-theme="dark"] .ot-main-topbar *:not(#\\#) {
      text-shadow: 0 1px 3px rgba(2, 5, 20, 0.88);
    }

    /* 深色右侧「定时任务 | 会话信息」抽屉 */
    html[data-theme="dark"] .otdp-right-drawer:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        radial-gradient(circle at 20% 10%, rgba(62, 232, 255, 0.16) 0%, transparent 44%),
        radial-gradient(circle at 80% 88%, rgba(236, 96, 240, 0.16) 0%, transparent 48%),
        linear-gradient(180deg, rgb(14 72 114 / var(--otdp-da)) 0%, rgb(24 36 98 / var(--otdp-da-lo)) 38%, rgb(64 26 108 / var(--otdp-da)) 72%, rgb(108 24 96 / var(--otdp-da)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(182%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(182%) !important;
      border-left: 1.5px solid rgba(122, 230, 255, 0.56) !important;
      box-shadow:
        -12px 0 38px rgba(2, 5, 24, 0.46),
        inset 1px 0 0 rgba(255, 138, 232, 0.36),
        inset 0 1px 0 rgba(255, 255, 255, 0.30) !important;
    }
    html[data-theme="dark"] .otdp-right-drawer *:not(#\\#) {
      text-shadow: 0 1px 3px rgba(2, 5, 20, 0.90);
    }

    /* 深色 AI 回复彩色琉璃玻璃窗 */
    html[data-theme="dark"] .otdp-agent-card:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.13) 0%, rgba(255, 255, 255, 0.02) 22%, transparent 52%),
        radial-gradient(circle at 10% 14%, rgba(56, 232, 255, 0.16) 0%, transparent 48%),
        radial-gradient(circle at 92% 86%, rgba(232, 92, 242, 0.16) 0%, transparent 50%),
        linear-gradient(135deg, rgb(12 64 108 / var(--otdp-da)) 0%, rgb(22 34 92 / var(--otdp-da-lo)) 38%, rgb(62 24 104 / var(--otdp-da)) 74%, rgb(102 26 94 / var(--otdp-da-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(182%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(182%) !important;
      border: 1.4px solid rgba(126, 226, 255, 0.48) !important;
      box-shadow:
        0 14px 38px rgba(2, 5, 24, 0.44),
        0 0 24px rgba(74, 198, 255, 0.20),
        inset 0 1px 0 rgba(255, 255, 255, 0.36),
        inset 0 -1px 0 rgba(255, 132, 228, 0.24) !important;
      color: #F4F9FF !important;
    }
    html[data-theme="dark"] .otdp-agent-card p:not(#\\#),
    html[data-theme="dark"] .otdp-agent-card li:not(#\\#),
    html[data-theme="dark"] .otdp-agent-card h1:not(#\\#),
    html[data-theme="dark"] .otdp-agent-card h2:not(#\\#),
    html[data-theme="dark"] .otdp-agent-card h3:not(#\\#),
    html[data-theme="dark"] .otdp-agent-card strong:not(#\\#),
    html[data-theme="dark"] .otdp-agent-card span:not(#\\#) {
      text-shadow: 0 1px 3px rgba(2, 5, 22, 0.92), 0 0 8px rgba(4, 10, 32, 0.48);
    }

    /* 深色用户气泡 */
    html[data-theme="dark"] .otdp-user-bubble:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.02) 32%, transparent 60%),
        radial-gradient(circle at 12% 20%, rgba(70, 232, 255, 0.16) 0%, transparent 48%),
        linear-gradient(135deg, rgb(118 36 146 / var(--otdp-da-hi)) 0%, rgb(62 34 134 / var(--otdp-da)) 48%, rgb(138 34 122 / var(--otdp-da-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(185%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(185%) !important;
      border: 1.4px solid rgba(255, 168, 240, 0.56) !important;
      box-shadow:
        0 14px 34px rgba(2, 4, 20, 0.46),
        0 0 24px rgba(206, 118, 255, 0.32),
        inset 0 1px 0 rgba(255, 255, 255, 0.46) !important;
      color: #FFFFFF !important;
      text-shadow: 0 1px 3px rgba(6, 4, 24, 0.88);
    }

    /* 深色底部光翼输入框 C 位：通透炫彩深琉璃 + 纯白锐利输入文字（彻底告别发灰！） */
    html[data-theme="dark"] .otdp-composer-shell:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.02) 26%, transparent 56%),
        radial-gradient(circle at 14% 50%, rgba(56, 236, 255, 0.16) 0%, transparent 46%),
        radial-gradient(circle at 86% 50%, rgba(240, 96, 236, 0.16) 0%, transparent 46%),
        linear-gradient(135deg, rgb(14 68 116 / var(--otdp-da-hi)) 0%, rgb(24 34 96 / var(--otdp-da)) 42%, rgb(72 24 110 / var(--otdp-da-hi)) 76%, rgb(114 26 98 / var(--otdp-da-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur-hi)) saturate(188%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur-hi)) saturate(188%) !important;
      border: 1.5px solid rgba(132, 228, 255, 0.50) !important;
      box-shadow:
        0 18px 46px rgba(2, 4, 22, 0.52),
        0 0 32px rgba(78, 148, 255, 0.30),
        0 0 22px rgba(212, 116, 255, 0.24),
        inset 0 1px 0 rgba(255, 255, 255, 0.42) !important;
    }
    html[data-theme="dark"] .otdp-composer-shell textarea:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .otdp-composer-shell [contenteditable]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .otdp-composer-shell input[type="text"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
      caret-color: #7EF9FF !important;
      opacity: 1 !important;
      text-shadow: 0 1px 2px rgba(2, 5, 22, 0.72) !important;
    }
    html[data-theme="dark"] .otdp-composer-shell textarea:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#)::placeholder,
    html[data-theme="dark"] .otdp-composer-shell input[type="text"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#)::placeholder {
      color: rgba(226, 240, 255, 0.68) !important;
      -webkit-text-fill-color: rgba(226, 240, 255, 0.68) !important;
    }
    html[data-theme="dark"] .otdp-composer-shell button:not(#\\#) {
      text-shadow: 0 1px 3px rgba(2, 5, 22, 0.88);
    }
    html[data-theme="dark"] .otdp-composer-shell .text-ui-s-muted:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .otdp-composer-shell .text-ui-s-secondary:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      color: rgba(232, 244, 255, 0.88) !important;
    }

    /* 深色跨会话卡 / 代码窗 / 工具折叠卡 / 弹窗对话框 / 设置页卡片：全量响应双滑块 */
    html[data-theme="dark"] .ot-link-out-card:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .otdp-aux-card:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, transparent 45%),
        linear-gradient(135deg, rgb(16 68 116 / var(--otdp-da)) 0%, rgb(36 32 104 / var(--otdp-da-lo)) 52%, rgb(96 28 114 / var(--otdp-da-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      border: 1.3px solid rgba(126, 224, 255, 0.48) !important;
      border-radius: 13px !important;
      box-shadow: 0 10px 26px rgba(2, 5, 24, 0.40), inset 0 1px 0 rgba(255, 255, 255, 0.32) !important;
      text-shadow: 0 1px 2px rgba(2, 5, 20, 0.85);
    }
    html[data-theme="dark"] .markdown-body pre:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .otdp-code-glass:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(160deg, rgb(8 30 74 / var(--otdp-da-code)) 0%, rgb(14 20 60 / var(--otdp-da-code)) 54%, rgb(42 18 76 / var(--otdp-da-code)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(165%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(165%) !important;
    }
    html[data-theme="dark"] .bg-ui-popover:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] .bg-ui-dialog:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] [role="dialog"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, transparent 34%),
        linear-gradient(145deg, rgb(16 54 104 / var(--otdp-da-pop)) 0%, rgb(24 30 88 / var(--otdp-da-pop)) 48%, rgb(74 24 108 / var(--otdp-da-pop)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur-pop)) saturate(182%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur-pop)) saturate(182%) !important;
      border: 1.4px solid rgba(132, 226, 255, 0.56) !important;
      box-shadow: 0 20px 50px rgba(2, 5, 24, 0.62), 0 0 26px rgba(96, 152, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.36) !important;
    }
    html[data-theme="dark"] .ot-settings-page:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: transparent !important;
    }
    html[data-theme="dark"] .ot-settings-toolbar:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgb(14 68 114 / var(--otdp-da)), rgb(34 34 104 / var(--otdp-da-lo)), rgb(92 26 108 / var(--otdp-da))) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
    }
    html[data-theme="dark"] .ot-settings-page aside:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(180deg, rgb(14 66 112 / var(--otdp-da)) 0%, rgb(24 34 96 / var(--otdp-da-lo)) 50%, rgb(78 24 106 / var(--otdp-da)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
    }
    html[data-theme="dark"] .ot-settings-content .rounded-ui-popover:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html[data-theme="dark"] [data-settings-panel]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, transparent 28%),
        linear-gradient(145deg, rgb(14 62 108 / var(--otdp-da-hi)) 0%, rgb(22 34 92 / var(--otdp-da)) 48%, rgb(74 24 106 / var(--otdp-da-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
    }
    html[data-theme="dark"] .otdp-welcome-title:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 10px 28px !important;
      border-radius: 999px !important;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.15) 0%, transparent 55%),
        linear-gradient(135deg, rgb(14 74 122 / var(--otdp-da-hi)) 0%, rgb(34 38 112 / var(--otdp-da)) 50%, rgb(108 28 116 / var(--otdp-da-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(185%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(185%) !important;
      border: 1.4px solid rgba(138, 232, 255, 0.58) !important;
      box-shadow: 0 12px 32px rgba(2, 5, 24, 0.46), 0 0 24px rgba(70, 210, 255, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.42) !important;
      color: #FFFFFF !important;
      text-shadow: 0 2px 10px rgba(2, 6, 26, 0.90) !important;
    }
    html[data-theme="dark"] .otdp-welcome-pill:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, transparent 55%),
        linear-gradient(135deg, rgb(16 74 122 / var(--otdp-da-hi)) 0%, rgb(36 36 110 / var(--otdp-da)) 52%, rgb(108 28 118 / var(--otdp-da-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(182%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(182%) !important;
      border: 1.3px solid rgba(138, 230, 255, 0.56) !important;
      color: #F6FBFF !important;
      box-shadow: 0 8px 22px rgba(2, 5, 24, 0.44), 0 0 16px rgba(70, 206, 255, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.36) !important;
      text-shadow: 0 1px 4px rgba(2, 6, 22, 0.90) !important;
      transition: transform 150ms ease, border-color 150ms ease, box-shadow 150ms ease !important;
    }
    html[data-theme="dark"] .otdp-welcome-pill:hover:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      transform: translateY(-1.5px) !important;
      border-color: rgba(178, 244, 255, 0.90) !important;
      box-shadow: 0 12px 26px rgba(2, 5, 24, 0.56), 0 0 22px rgba(70, 236, 255, 0.46) !important;
    }
    html[data-theme="dark"] .otdp-meta-strip:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgb(16 64 112 / var(--otdp-da)), rgb(44 30 102 / var(--otdp-da-lo)), rgb(96 26 108 / var(--otdp-da))) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      border: 1px solid rgba(126, 222, 255, 0.44) !important;
      border-radius: 10px !important;
      padding: 4px 12px !important;
      color: #F2F8FF !important;
      text-shadow: 0 1px 3px rgba(2, 5, 20, 0.90) !important;
      box-shadow: 0 6px 16px rgba(2, 5, 24, 0.36) !important;
    }

    /* =====================================================================
       C. 浅色主题 · 偏浅色炫彩半透明彩色玻璃（不透明度 & 模糊度全量实时响应星幕滑块！）
       ===================================================================== */
    html:not([data-theme="dark"]):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      --color-ui-panel: rgb(226 242 255 / var(--otdp-la));
      --color-ui-s-shell: rgb(222 240 255 / var(--otdp-la-lo));
      --color-ui-s-panel: rgb(232 238 255 / var(--otdp-la));
      --color-ui-s-surface: rgb(238 236 255 / var(--otdp-la));
      --color-ui-composer-bg: rgb(232 242 255 / var(--otdp-la-hi));
      --color-ui-message-agent: rgb(228 242 255 / var(--otdp-la));
      --color-ui-message-self: rgb(242 214 255 / var(--otdp-la-hi));
      --color-ui-popover: rgb(240 244 255 / var(--otdp-la-pop));
      --color-ui-dialog: rgb(242 244 255 / var(--otdp-la-pop));
      --color-comfort-list-bg: rgb(226 240 255 / var(--otdp-la-lo));
      --color-ui-s-text: #101D42;
      --color-ui-s-secondary: #26396A;
      --color-ui-s-muted: #405486;
    }

    html:not([data-theme="dark"]) .ot-dual-rail .ot-primary-rail:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .ot-primary-rail:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.06) 24%, transparent 55%),
        linear-gradient(180deg, rgb(190 244 255 / var(--otdp-la)) 0%, rgb(212 232 255 / var(--otdp-la-lo)) 36%, rgb(236 214 255 / var(--otdp-la)) 70%, rgb(255 214 244 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      border-right: 1.5px solid rgba(110, 192, 255, 0.66) !important;
      box-shadow:
        6px 0 24px rgba(58, 86, 156, 0.14),
        inset -1px 0 0 rgba(220, 148, 255, 0.48),
        inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .ot-secondary-column:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        radial-gradient(circle at 16% 10%, rgba(162, 242, 255, 0.22) 0%, transparent 48%),
        radial-gradient(circle at 86% 88%, rgba(255, 188, 240, 0.22) 0%, transparent 50%),
        linear-gradient(180deg, rgb(198 244 255 / var(--otdp-la-lo)) 0%, rgb(218 234 255 / var(--otdp-la-lo)) 38%, rgb(238 218 255 / var(--otdp-la-lo)) 72%, rgb(255 218 244 / var(--otdp-la)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      color: #101D42 !important;
      box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.90) !important;
    }
    html:not([data-theme="dark"]) .ot-dual-rail .ot-secondary-column *:not(#\\#) {
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.92), 0 0 2px rgba(255, 255, 255, 0.85);
    }
    html:not([data-theme="dark"]) .ot-main-topbar:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.34) 0%, transparent 55%),
        linear-gradient(90deg, rgb(196 244 255 / var(--otdp-la)) 0%, rgb(220 236 255 / var(--otdp-la-lo)) 38%, rgb(240 220 255 / var(--otdp-la)) 72%, rgb(255 218 244 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      border-bottom: 1.5px solid rgba(108, 188, 255, 0.64) !important;
      color: #101D42 !important;
    }
    html:not([data-theme="dark"]) .ot-main-topbar *:not(#\\#) {
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.92);
    }
    html:not([data-theme="dark"]) .otdp-right-drawer:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        radial-gradient(circle at 18% 12%, rgba(168, 244, 255, 0.22) 0%, transparent 46%),
        radial-gradient(circle at 82% 88%, rgba(255, 192, 242, 0.22) 0%, transparent 48%),
        linear-gradient(180deg, rgb(202 245 255 / var(--otdp-la)) 0%, rgb(222 236 255 / var(--otdp-la-lo)) 38%, rgb(240 220 255 / var(--otdp-la)) 72%, rgb(255 220 245 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      border-left: 1.6px solid rgba(108, 188, 255, 0.68) !important;
      color: #101D42 !important;
    }
    html:not([data-theme="dark"]) .otdp-right-drawer *:not(#\\#) {
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.90);
    }
    html:not([data-theme="dark"]) .otdp-agent-card:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.08) 24%, transparent 56%),
        radial-gradient(circle at 12% 16%, rgba(158, 242, 255, 0.22) 0%, transparent 48%),
        radial-gradient(circle at 90% 84%, rgba(255, 186, 238, 0.22) 0%, transparent 50%),
        linear-gradient(135deg, rgb(204 246 255 / var(--otdp-la)) 0%, rgb(226 238 255 / var(--otdp-la-lo)) 38%, rgb(242 222 255 / var(--otdp-la)) 72%, rgb(255 224 246 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      border: 1.5px solid rgba(114, 188, 255, 0.68) !important;
      box-shadow:
        0 14px 36px rgba(48, 78, 158, 0.20),
        0 0 20px rgba(128, 198, 255, 0.24),
        inset 0 1px 0 rgba(255, 255, 255, 0.96),
        inset 0 -1px 0 rgba(232, 168, 255, 0.42) !important;
      color: #101D42 !important;
    }
    html:not([data-theme="dark"]) .otdp-agent-card p:not(#\\#),
    html:not([data-theme="dark"]) .otdp-agent-card li:not(#\\#),
    html:not([data-theme="dark"]) .otdp-agent-card h1:not(#\\#),
    html:not([data-theme="dark"]) .otdp-agent-card h2:not(#\\#),
    html:not([data-theme="dark"]) .otdp-agent-card h3:not(#\\#),
    html:not([data-theme="dark"]) .otdp-agent-card strong:not(#\\#),
    html:not([data-theme="dark"]) .otdp-agent-card span:not(#\\#) {
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.94), 0 0 2px rgba(255, 255, 255, 0.88);
    }
    html:not([data-theme="dark"]) .otdp-user-bubble:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.44) 0%, rgba(255, 255, 255, 0.08) 32%, transparent 62%),
        linear-gradient(135deg, rgb(255 206 244 / var(--otdp-la-hi)) 0%, rgb(232 208 255 / var(--otdp-la)) 50%, rgb(196 236 255 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(182%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(182%) !important;
      border: 1.5px solid rgba(188, 132, 255, 0.72) !important;
      color: #181648 !important;
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.92);
    }
    html:not([data-theme="dark"]) .otdp-composer-shell:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.08) 30%, transparent 60%),
        radial-gradient(circle at 14% 50%, rgba(162, 242, 255, 0.24) 0%, transparent 46%),
        radial-gradient(circle at 86% 50%, rgba(255, 188, 240, 0.24) 0%, transparent 46%),
        linear-gradient(135deg, rgb(206 246 255 / var(--otdp-la-hi)) 0%, rgb(226 238 255 / var(--otdp-la)) 42%, rgb(242 222 255 / var(--otdp-la-hi)) 74%, rgb(255 222 246 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur-hi)) saturate(182%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur-hi)) saturate(182%) !important;
      border: 1.6px solid rgba(112, 186, 255, 0.70) !important;
      color: #101D42 !important;
    }
    html:not([data-theme="dark"]) .otdp-composer-shell textarea:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .otdp-composer-shell [contenteditable]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .otdp-composer-shell input[type="text"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      color: #0E1A3E !important;
      -webkit-text-fill-color: #0E1A3E !important;
      caret-color: #3B6CFF !important;
      opacity: 1 !important;
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.90) !important;
    }
    html:not([data-theme="dark"]) .otdp-composer-shell button:not(#\\#) {
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.90);
    }
    html:not([data-theme="dark"]) .ot-link-out-card:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .otdp-aux-card:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.36) 0%, transparent 46%),
        linear-gradient(135deg, rgb(202 244 255 / var(--otdp-la)) 0%, rgb(234 224 255 / var(--otdp-la-lo)) 52%, rgb(255 220 246 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      border: 1.4px solid rgba(112, 186, 255, 0.66) !important;
      border-radius: 13px !important;
      color: #101D42 !important;
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.92);
    }
    html:not([data-theme="dark"]) .markdown-body pre:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .otdp-code-glass:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(160deg, rgb(22 46 114 / var(--otdp-la-code)) 0%, rgb(30 32 92 / var(--otdp-la-code)) 54%, rgb(62 28 108 / var(--otdp-la-code)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(165%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(165%) !important;
    }
    html:not([data-theme="dark"]) .bg-ui-popover:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) .bg-ui-dialog:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) [role="dialog"]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.44) 0%, transparent 36%),
        linear-gradient(145deg, rgb(214 246 255 / var(--otdp-la-pop)) 0%, rgb(236 232 255 / var(--otdp-la-pop)) 50%, rgb(255 226 248 / var(--otdp-la-pop)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur-pop)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur-pop)) saturate(178%) !important;
      border: 1.5px solid rgba(112, 188, 255, 0.68) !important;
      color: #101D42 !important;
    }
    html:not([data-theme="dark"]) .ot-settings-page:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: transparent !important;
    }
    html:not([data-theme="dark"]) .ot-settings-toolbar:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgb(198 244 255 / var(--otdp-la)), rgb(226 236 255 / var(--otdp-la-lo)), rgb(255 220 246 / var(--otdp-la))) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
    }
    html:not([data-theme="dark"]) .ot-settings-page aside:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(180deg, rgb(198 244 255 / var(--otdp-la)) 0%, rgb(224 236 255 / var(--otdp-la-lo)) 50%, rgb(255 220 246 / var(--otdp-la)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
    }
    html:not([data-theme="dark"]) .ot-settings-content .rounded-ui-popover:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#),
    html:not([data-theme="dark"]) [data-settings-panel]:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, transparent 32%),
        linear-gradient(145deg, rgb(208 246 255 / var(--otdp-la-hi)) 0%, rgb(232 236 255 / var(--otdp-la)) 50%, rgb(255 224 246 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
    }
    html:not([data-theme="dark"]) .otdp-welcome-title:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 10px 28px !important;
      border-radius: 999px !important;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.44) 0%, transparent 55%),
        linear-gradient(135deg, rgb(202 246 255 / var(--otdp-la-hi)) 0%, rgb(228 234 255 / var(--otdp-la)) 50%, rgb(255 220 246 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      border: 1.5px solid rgba(112, 188, 255, 0.70) !important;
      box-shadow: 0 12px 30px rgba(48, 78, 158, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
      color: #101D42 !important;
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.94) !important;
    }
    html:not([data-theme="dark"]) .otdp-welcome-pill:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.44) 0%, transparent 55%),
        linear-gradient(135deg, rgb(202 246 255 / var(--otdp-la-hi)) 0%, rgb(232 232 255 / var(--otdp-la)) 52%, rgb(255 220 246 / var(--otdp-la-hi)) 100%) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(180%) !important;
      border: 1.4px solid rgba(112, 188, 255, 0.68) !important;
      color: #101D42 !important;
      box-shadow: 0 8px 20px rgba(48, 78, 158, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.96) !important;
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.92) !important;
      transition: transform 150ms ease, border-color 150ms ease, box-shadow 150ms ease !important;
    }
    html:not([data-theme="dark"]) .otdp-welcome-pill:hover:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      transform: translateY(-1.5px) !important;
      border-color: rgba(68, 162, 255, 0.92) !important;
      box-shadow: 0 10px 26px rgba(48, 92, 198, 0.26) !important;
    }
    html:not([data-theme="dark"]) .otdp-meta-strip:not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#):not(#\\#) {
      background: linear-gradient(90deg, rgb(202 246 255 / var(--otdp-la)), rgb(234 226 255 / var(--otdp-la-lo)), rgb(255 222 246 / var(--otdp-la))) !important;
      backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      -webkit-backdrop-filter: blur(var(--otdp-blur)) saturate(178%) !important;
      border: 1.2px solid rgba(110, 186, 255, 0.60) !important;
      border-radius: 10px !important;
      padding: 4px 12px !important;
      color: #101D42 !important;
      text-shadow: 0 1px 6px rgba(255, 255, 255, 0.92) !important;
      box-shadow: 0 6px 16px rgba(48, 78, 158, 0.16) !important;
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
    const pal = isDarkTheme() ? SPECTRUM : LIGHT_SPECTRUM;
    const s = (((u % 1) + 1) % 1) * pal.length;
    const i = Math.floor(s) % pal.length;
    const j = (i + 1) % pal.length;
    const f = s - Math.floor(s);
    const a = hexToRgb(pal[i]), b = hexToRgb(pal[j]);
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
    ctx.globalCompositeOperation = isDarkTheme() ? 'screen' : 'source-over';
    ctx.translate(cx, cy);
    if (rot) ctx.rotate(rot);
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.35);
    halo.addColorStop(0, rgbaStr(255, 255, 255, alpha * 0.96));
    halo.addColorStop(0.24, rgbaStr(cr, cg, cb, alpha * 0.72));
    halo.addColorStop(0.58, rgbaStr(cr, cg, cb, alpha * 0.16));
    halo.addColorStop(1, isDarkTheme() ? 'rgba(255,255,255,0)' : rgbaStr(cr, cg, cb, 0));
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
    ctx.globalCompositeOperation = isDarkTheme() ? 'screen' : 'source-over';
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
      if (document.documentElement) document.documentElement.dataset.otdp = '3.5.0';
      return true;
    } catch (err) {
      console.warn('[otdp] ensureStyle error:', err);
      return false;
    }
  }

  function makeImg(cls, src) {
    const img = document.createElement('img');
    img.className = cls; img.alt = ''; img.src = src; img.draggable = false;
    if (cls.endsWith('otdp-badge-corner')) img.style.cssText='border:0!important;outline:none!important;box-shadow:none!important;background:transparent!important;border-radius:0!important;padding:0!important;margin:0!important;max-width:none!important;';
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
        if (document.documentElement) {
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

  function parseHumanTok(s) {
    const m = String(s || '').trim().match(/^([0-9]+(?:\.[0-9]+)?)\s*([KMB])?$/i);
    if (!m) return null;
    const n = parseFloat(m[1]);
    if (!Number.isFinite(n)) return null;
    const u = (m[2] || '').toUpperCase();
    return Math.round(n * (u === 'B' ? 1e9 : u === 'M' ? 1e6 : u === 'K' ? 1e3 : 1));
  }

  const zyApiMap = Object.create(null);
  let zyLastTaskId = '';
  let zyLastFetchAt = 0;
  let zyFetching = false;

  function getCurrentTaskId() {
    try {
      const cur = document.querySelector('[data-task-drop-id][aria-current="page"]');
      const did = cur && cur.getAttribute('data-task-drop-id');
      if (did && /^[0-9a-zA-Z_-]{8,64}$/.test(did)) return did;
      const m = (location.pathname || '').match(/\/(?:tasks|t|c|chat)\/([0-9a-f]{12,32}|[0-9a-f-]{32,36})/i);
      if (m) return m[1];
      const sp = new URLSearchParams(location.search || '');
      const qid = sp.get('task') || sp.get('taskId') || sp.get('id');
      if (qid && /^[0-9a-zA-Z_-]{8,64}$/.test(qid)) return qid;
      const drawer = document.querySelector('.otdp-right-drawer');
      if (drawer) {
        const dm = (drawer.innerText || '').match(/任务\s*ID[\s\n:：]*([0-9a-f]{12,32})/i);
        if (dm) return dm[1];
      }
    } catch (_) {}
    return '';
  }

  function saveZyCache(taskId, obj) {
    if (!obj || typeof obj !== 'object') return;
    if (taskId) zyApiMap[taskId] = obj;
    try {
      const k = 'otdp.zy.ctx.' + (taskId || location.pathname || '/');
      localStorage.setItem(k, JSON.stringify(obj));
    } catch (_) {}
  }

  function loadZyCache(taskId) {
    if (taskId && zyApiMap[taskId]) return zyApiMap[taskId];
    try {
      const k1 = taskId ? ('otdp.zy.ctx.' + taskId) : '';
      const k2 = 'otdp.zy.ctx.' + (location.pathname || '/');
      const raw = (k1 && localStorage.getItem(k1)) || localStorage.getItem(k2);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && typeof obj === 'object' && obj.tokens != null) {
          if (taskId) zyApiMap[taskId] = obj;
          return obj;
        }
      }
    } catch (_) {}
    return null;
  }

  async function pollZyTaskInfo(force) {
    try {
      if (document.hidden && !force) return;
      const tid = getCurrentTaskId();
      if (!tid) return;
      const now = Date.now();
      const changed = tid !== zyLastTaskId;
      if (!force && !changed && (zyFetching || now - zyLastFetchAt < 12000)) return;
      zyLastTaskId = tid;
      zyLastFetchAt = now;
      zyFetching = true;
      const res = await fetch('/api/tasks/' + encodeURIComponent(tid) + '/info', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.context) return;
      const tokens = data.context.tokens;
      const max = data.context.window;
      if (tokens == null && !max) return;
      const pct = max && tokens != null ? Math.round((100 * tokens) / max) : null;
      const provStr = JSON.stringify({
        p: data.task && (data.task.provider || data.task.agent || data.task.model),
        s: data.agent_session && (data.agent_session.provider || data.agent_session.agent),
      });
      const isAgy = /antigravity|gemini-/i.test(provStr);
      const isDsh = /\bdsh\b/i.test(provStr) && !isAgy;
      const out = {
        tokens, max, pct,
        isDsh, phase: '', busy: false, compacting: false,
        compactTitle: isAgy ? 'Antigravity 使用原生自动压缩（1M 上下文）' : '在输入框发送 /compact 或 /ys',
        _fallback: true,
        _isAgy: isAgy,
        _src: 'api',
      };
      saveZyCache(tid, out);
      const shell = findComposerShell();
      if (shell) syncZyCapsule(shell, out);
    } catch (_) {
    } finally {
      zyFetching = false;
    }
  }

  function readZyDomFallback() {
    // 无原生桥接时的三层永驻兜底：1) 抽屉实时读数 2) /api/tasks/:id/info 静默拉取 3) localStorage 跨重启缓存！
    const tid = getCurrentTaskId();
    // 顺手触发后台静默拉取（自带 12s 节流，切换会话立即触发）
    pollZyTaskInfo(false);
    let out = null;
    try {
      const drawer = document.querySelector('.otdp-right-drawer');
      if (drawer) {
        const tx = drawer.innerText || '';
        const ctxMatch = tx.match(/上下文大小[\s\S]{0,60}?([0-9]+(?:\.[0-9]+)?\s*[KMB]?)\s*\/\s*([0-9]+(?:\.[0-9]+)?\s*[KMB]?)\s*tokens/i);
        const pctMatch = tx.match(/上下文大小[\s\S]{0,20}?([0-9]{1,3})\s*%/);
        if (ctxMatch) {
          const tokens = parseHumanTok(ctxMatch[1]);
          const max = parseHumanTok(ctxMatch[2]);
          const pct = pctMatch ? Number(pctMatch[1]) : (tokens != null && max ? Math.round((tokens / max) * 100) : null);
          const isAgy = /Google Antigravity|gemini-/i.test(tx);
          out = {
            tokens, max, pct,
            isDsh: /DSH|小星辰/i.test(tx) && !isAgy,
            phase: '',
            busy: false,
            compacting: false,
            compactTitle: isAgy ? 'Antigravity 使用原生自动压缩（1M 上下文）' : '在输入框发送 /compact 或 /ys',
            _fallback: true,
            _isAgy: isAgy,
            _src: 'drawer',
          };
          saveZyCache(tid, out);
        }
      }
      if (!out) {
        out = loadZyCache(tid);
      }
    } catch (_) {}
    if (!out) {
      const bodyTx = (document.body && document.body.textContent) || '';
      const isAgy = /Gemini\s+(Helium|Neon|Carbon|Hydrogen|Argon)|Antigravity/i.test(bodyTx);
      out = {
        tokens: null, max: null, pct: null,
        isDsh: false, phase: '', busy: false, compacting: false,
        compactTitle: isAgy ? 'Antigravity 使用原生自动压缩（自动同步中…）' : '正在自动同步实时上下文读数…',
        _fallback: true,
        _isAgy: isAgy,
      };
    }
    return out;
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
    // 3) 永不消失兜底：远端前端更新导致 27445 失配时，自动读取右侧抽屉实时读数并常驻胶囊！
    return readZyDomFallback();
  }

  function syncZyCapsule(shell, zOverride) {
    if (!shell) return;
    const z = zOverride || readZyBridge();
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
      if (bar) bar.classList.add('otdp-zy-bar-wrap');
      anchor.insertAdjacentElement('afterend', cap);
      cap.querySelector('.otdp-zy-compact').addEventListener('click', (ev) => {
        ev.stopPropagation();
        const nativeBtn = document.getElementById('otdp-zy-native-compact');
        if (nativeBtn) { nativeBtn.click(); return; }
        if (window.__OTDP_ZY__ && typeof window.__OTDP_ZY__.compact === 'function') {
          window.__OTDP_ZY__.compact();
          return;
        }
        const cur = readZyBridge();
        if (cur && cur._isAgy) {
          window.alert('当前为 Google Antigravity 会话：已启用原生自动压缩（1M 上下文窗口），无需手动压缩。');
        } else {
          window.alert('提示：OpenTandem 远端前端更新后原生桥接暂未挂载。你可以直接在输入框发送 /compact（或 DSH 会话发送 /ys）进行压缩。');
        }
      });
      cap.querySelector('.otdp-zy-cmd').addEventListener('click', (ev) => {
        ev.stopPropagation();
        const nativeHelp = document.getElementById('otdp-zy-native-help');
        if (nativeHelp) { nativeHelp.click(); return; }
        if (window.__OTDP_ZY__ && typeof window.__OTDP_ZY__.help === 'function') {
          window.__OTDP_ZY__.help();
          return;
        }
        window.alert('/compact   压缩当前上下文（DSH 会话会改走原生 /ys）\n/ys   挑保留段 / 再敲一次才压\n/ys go   直接压（不等挑选）\n展开右上角「会话信息」可实时同步上下文百分比与 Token 数。');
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

  // ===== 识别并美化右侧「定时任务 | 会话信息」抽屉（兼容任意宽度的可拖拽抽屉！） =====
  function markRightDrawer() {
    const maxW = Math.max(680, window.innerWidth * 0.65);
    const hits = [];
    for (const el of document.querySelectorAll('div, aside, section')) {
      if (el.closest('.app-sidebar') || el.closest('.ot-settings-page')) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 220 || r.width > maxW || r.height < window.innerHeight * 0.50) continue;
      if (r.right < window.innerWidth - 24) continue;
      const tx = el.textContent || '';
      if (tx.includes('会话信息') && (tx.includes('定时任务') || tx.includes('上下文大小') || tx.includes('运行环境') || tx.includes('会话标识'))) {
        hits.push(el);
      }
    }
    // 选最内层（DOM 深度最深、面积最紧凑）且确实包含顶栏与正文区域的抽屉本体！
    hits.sort((a, b) => {
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      return (ra.width * ra.height) - (rb.width * rb.height);
    });
    const best = hits.find(el => !hits.some(other => other !== el && el.contains(other) && other.getBoundingClientRect().width >= el.getBoundingClientRect().width * 0.85)) || hits[0];
    document.querySelectorAll('.otdp-right-drawer').forEach(el => {
      if (el !== best) el.classList.remove('otdp-right-drawer');
    });
    if (best) {
      best.classList.add('otdp-right-drawer');
      const r = best.getBoundingClientRect();
      best.querySelectorAll('div, span').forEach(bar => {
        const br = bar.getBoundingClientRect();
        if (br.height >= 2 && br.height <= 9 && br.width >= 16 && br.width < r.width * 0.92) {
          const bg = getComputedStyle(bar).backgroundColor;
          if (bg && !bg.endsWith(', 0)') && ((bar.style.width || '').includes('%') || (bar.style.transform || '').includes('scaleX'))) {
            bar.classList.add('otdp-right-drawer-bar');
          }
        }
      });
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
        if (document.documentElement) {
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
              ctx.globalCompositeOperation = isDarkTheme() ? 'screen' : 'source-over';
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
    const existing = document.querySelector('.otdp-composer-shell');
    if (existing && existing.isConnected && existing.getClientRects().length > 0 && existing.getBoundingClientRect().width >= 200) {
      return existing;
    }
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
      if (!document.documentElement) return;
      markRightDrawer();
      const shell = findComposerShell();
      if (shell) {
        decorateComposer(shell);
        syncZyCapsule(shell);
      }

      const sb = document.querySelector('.ot-secondary-column') || document.querySelector('.app-sidebar');
      if (sb) attachBadgeOnce(sb, 'otdpTwin', 'otdp-badge-twin', ASSETS.twinBlades);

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

      if (document.documentElement && document.documentElement.classList.contains('otdp-bg-active')) {
        ensureTransparentCanvasChain();
        decorateWelcomeAndReadability(shell);
      }
    } catch (err) {
      console.warn('[otdp] scan error:', err);
    }
  }

  // ===== 星幕 DOM 最底层循环视频舞台引擎（v3.3：始终垫在文字、侧栏与输入框正下方！） =====
  let underlayState = null;
  let underlayBooted = false;

  function ensureUnderlayStage() {
    if (!document.body) return null;
    let stage = document.getElementById('otdp-bg-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'otdp-bg-stage';
      stage.setAttribute('aria-hidden', 'true');
      const vid = document.createElement('video');
      vid.id = 'otdp-bg-video';
      vid.autoplay = true;
      vid.loop = true;
      vid.muted = true;
      vid.defaultMuted = true;
      vid.playsInline = true;
      vid.preload = 'auto';
      vid.setAttribute('aria-hidden', 'true');
      vid.addEventListener('error', () => {
        // 视频缺失或损坏时平滑降级，不卡黑屏
        if (document.documentElement) {
          document.documentElement.classList.remove('otdp-bg-active', 'otdp-bg-vivid');
          document.documentElement.dataset.otdpUnderlay = 'error';
        }
      });
      const scrim = document.createElement('div');
      scrim.id = 'otdp-bg-scrim';
      scrim.setAttribute('aria-hidden', 'true');
      stage.appendChild(vid);
      stage.appendChild(scrim);
      document.body.insertBefore(stage, document.body.firstChild);
    }
    return stage;
  }

  const GLASS_PREFS_KEY = 'otdp.glass.prefs';
  function applyGlassPrefs(rawOpacity, rawBlur, persist) {
    const html = document.documentElement;
    if (!html) return;
    const a = Number.isFinite(Number(rawOpacity)) ? Math.max(0, Math.min(1, Number(rawOpacity))) : 0.44;
    const b = Number.isFinite(Number(rawBlur)) ? Math.max(0, Math.min(30, Number(rawBlur))) : 10;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v)).toFixed(3);
    html.style.setProperty('--otdp-glass-a', clamp(a, 0, 1));
    html.style.setProperty('--otdp-glass-blur', b.toFixed(1) + 'px');
    // 深色梯度：从 0% 全透到 100% 浓郁护眼丝滑缩放
    html.style.setProperty('--otdp-da', clamp(a, 0, 1));
    html.style.setProperty('--otdp-da-lo', clamp(a * 0.88, 0, 1));
    html.style.setProperty('--otdp-da-hi', clamp(a * 1.10, 0, 0.98));
    html.style.setProperty('--otdp-da-pop', clamp(a === 0 ? 0.12 : Math.min(0.96, a + 0.18), 0, 0.96));
    html.style.setProperty('--otdp-da-code', clamp(Math.min(0.96, a + 0.20), 0.12, 0.96));
    // 浅色梯度：稍亮润一点点保持浅色护眼对比度，0% 时一样清透
    html.style.setProperty('--otdp-la', clamp(a * 1.18, 0, 0.96));
    html.style.setProperty('--otdp-la-lo', clamp(a * 1.08, 0, 0.94));
    html.style.setProperty('--otdp-la-hi', clamp(a * 1.28, 0, 0.98));
    html.style.setProperty('--otdp-la-pop', clamp(a === 0 ? 0.18 : Math.min(0.98, a * 1.32 + 0.12), 0, 0.98));
    html.style.setProperty('--otdp-la-code', clamp(Math.min(0.96, a + 0.26), 0.20, 0.96));
    // 模糊度梯度：0px 时全部严格归零，变成纯透水晶彩色玻璃！
    html.style.setProperty('--otdp-blur', b.toFixed(1) + 'px');
    html.style.setProperty('--otdp-blur-hi', (b * 1.15).toFixed(1) + 'px');
    html.style.setProperty('--otdp-blur-pop', (b * 1.30).toFixed(1) + 'px');
    if (persist) {
      try { localStorage.setItem(GLASS_PREFS_KEY, JSON.stringify({ glassOpacity: a, glassBlur: b })); } catch (_) {}
    }
  }

  function loadSavedGlassPrefs() {
    try {
      const raw = localStorage.getItem(GLASS_PREFS_KEY);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && typeof obj === 'object') {
          applyGlassPrefs(obj.glassOpacity, obj.glassBlur, false);
          return;
        }
      }
    } catch (_) {}
    applyGlassPrefs(0.44, 10, false);
  }

  function applyUnderlayState(st) {
    if (!st || typeof st !== 'object') return;
    underlayState = st;
    window.__OT_STARCURTAIN_UNDERLAY__ = st;
    const html = document.documentElement;
    if (!html) return;
    if (st.glassOpacity !== undefined || st.glassBlur !== undefined) {
      applyGlassPrefs(st.glassOpacity, st.glassBlur, true);
    }
    const stage = ensureUnderlayStage();
    if (!stage) return;
    const vid = stage.querySelector('#otdp-bg-video');
    if (!vid) return;

    const alpha = Math.max(0, Math.min(1, Number.isFinite(Number(st.alpha)) ? Number(st.alpha) : 0.45));
    html.style.setProperty('--otdp-bg-alpha', alpha.toFixed(3));

    const wantActive = Boolean(st.enabled && st.videoUrl && alpha > 0.004);
    if (!wantActive) {
      html.classList.remove('otdp-bg-active', 'otdp-bg-vivid');
      html.dataset.otdpUnderlay = 'off';
      try { if (!vid.paused) vid.pause(); } catch (_) {}
      return;
    }

    html.classList.add('otdp-bg-active');
    html.classList.toggle('otdp-bg-vivid', alpha >= 0.72);
    html.dataset.otdpUnderlay = 'on';

    if (vid.dataset.src !== st.videoUrl) {
      vid.dataset.src = st.videoUrl;
      vid.src = st.videoUrl;
      try { vid.load(); } catch (_) {}
    }
    if (!document.hidden && vid.paused) {
      try {
        const p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (_) {}
    }
    ensureTransparentCanvasChain();
    decorateWelcomeAndReadability(findComposerShell());
  }

  function isProtectedSurface(el) {
    if (!el || el.nodeType !== 1) return true;
    if (el.id === 'otdp-bg-stage' || el.closest('#otdp-bg-stage')) return true;
    const cls = typeof el.className === 'string' ? el.className : '';
    if (
      el.matches(
        '.ot-primary-rail, .app-sidebar, .ot-secondary-column, .ot-main-topbar, .otdp-right-drawer, ' +
        '.otdp-composer-shell, .otdp-user-bubble, .otdp-agent-card, .ot-link-out-card, ' +
        '.otdp-welcome-title, .otdp-welcome-pill, .otdp-meta-strip, .otdp-aux-card, ' +
        '.ot-settings-page, .ot-settings-toolbar, .bg-ui-popover, .bg-ui-dialog, ' +
        '[role="dialog"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper]'
      )
    ) return true;
    if (el.closest('.ot-primary-rail, .app-sidebar, .ot-secondary-column, .otdp-right-drawer, .otdp-composer-shell, .otdp-user-bubble, .otdp-agent-card, .ot-link-out-card, .ot-settings-page, [role="dialog"], [role="menu"]')) {
      return true;
    }
    if (cls.includes('otdp-')) return true;
    return false;
  }

  function bgAlphaOf(el) {
    try {
      const bg = getComputedStyle(el).backgroundColor || '';
      const m = bg.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
      if (!m) return 0;
      return m[4] === undefined ? 1 : parseFloat(m[4]);
    } catch (_) { return 0; }
  }

  function ensureTransparentCanvasChain() {
    if (!document.body) return;
    // 1) 将包含主布局的顶层 body 直接子节点抬升至 z-index: 1（绝不触碰 position: fixed 的弹窗 Portal！）
    const anchor = document.querySelector('.ot-dual-rail') || document.querySelector('main');
    if (anchor) {
      let cur = anchor;
      while (cur && cur.parentElement && cur.parentElement !== document.body) {
        if (!isProtectedSurface(cur) && bgAlphaOf(cur) >= 0.85) {
          cur.classList.add('otdp-transparent-shell');
        }
        cur = cur.parentElement;
      }
      if (cur && cur.parentElement === document.body && cur.id !== 'otdp-bg-stage') {
        const pos = getComputedStyle(cur).position;
        if (pos !== 'fixed') cur.classList.add('otdp-app-root-above');
        if (!isProtectedSurface(cur) && bgAlphaOf(cur) >= 0.85) {
          cur.classList.add('otdp-transparent-shell');
        }
      }
    }

    // 2) 透空 <main> 内部挡住底层视频的大尺寸实心底板和输入框外层渐变底板
    const main = document.querySelector('.ot-dual-rail > main') || document.querySelector('main');
    if (!main) return;
    const mr = main.getBoundingClientRect();
    if (mr.width < 260 || mr.height < 200) return;

    const kids = main.querySelectorAll('div, section, footer');
    for (const el of kids) {
      if (isProtectedSurface(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < mr.width * 0.55) continue;
      const isLargeCanvas = r.height >= mr.height * 0.35;
      const isComposerOuterWrap = !!(el.querySelector('.otdp-composer-shell') && r.height < mr.height * 0.65);
      if (!isLargeCanvas && !isComposerOuterWrap) continue;
      const cs = getComputedStyle(el);
      const hasSolidBg = bgAlphaOf(el) >= 0.72;
      const hasGradOverlay = cs.backgroundImage && cs.backgroundImage !== 'none' && isComposerOuterWrap;
      if (hasSolidBg || hasGradOverlay) {
        el.classList.add('otdp-transparent-shell');
      }
    }
  }

  function decorateWelcomeAndReadability(shell) {
    const main = document.querySelector('.ot-dual-rail > main') || document.querySelector('main');
    if (!main) return;
    const mr = main.getBoundingClientRect();
    if (mr.width < 260) return;

    // 1) 欢迎页大标题（如「在 <工作区> 里做点什么？」）
    let welcomeHeading = null;
    for (const h of main.querySelectorAll('h1, h2')) {
      if (h.closest('.markdown-body, .otdp-agent-card, .otdp-user-bubble, .otdp-composer-shell, .ot-main-topbar, .otdp-right-drawer, .ot-settings-page')) continue;
      const tx = (h.textContent || '').trim();
      const r = h.getBoundingClientRect();
      if (tx.length >= 4 && tx.length <= 80 && r.width > 80 && r.height >= 20 && r.height <= 96) {
        h.classList.add('otdp-welcome-title');
        welcomeHeading = h;
      }
    }

    // 2) 欢迎页快捷建议胶囊按钮（位于欢迎标题下方、输入框上方）
    if (welcomeHeading) {
      const hr = welcomeHeading.getBoundingClientRect();
      const shellTop = shell ? shell.getBoundingClientRect().top : mr.bottom;
      for (const btn of main.querySelectorAll('button')) {
        if (btn.closest('.otdp-composer-shell, .ot-main-topbar, .otdp-right-drawer, .markdown-body, .otdp-agent-card, .otdp-user-bubble')) continue;
        const br = btn.getBoundingClientRect();
        if (br.width >= 56 && br.height >= 24 && br.height <= 64 && br.top >= hr.top - 8 && br.bottom <= shellTop + 12) {
          btn.classList.add('otdp-welcome-pill');
        }
      }
    }

    // 3) 输入框紧邻上方的路径/机器元信息条（如 <工作区路径> · <机器名>）
    if (shell) {
      const sr = shell.getBoundingClientRect();
      const parent = shell.parentElement;
      if (parent) {
        for (const sib of parent.children) {
          if (sib === shell || isProtectedSurface(sib)) continue;
          const r = sib.getBoundingClientRect();
          const tx = (sib.textContent || '').trim();
          if (tx.length >= 4 && tx.length <= 140 && r.bottom <= sr.top + 8 && r.top >= sr.top - 96 && r.height >= 16 && r.height <= 46) {
            if (!sib.querySelector('h1, h2, textarea')) {
              sib.classList.add('otdp-meta-strip');
            }
          }
        }
      }
    }

    // 4) 聊天流内的工具调用/思考折叠卡（details 或含工具状态的小卡片）
    for (const det of main.querySelectorAll('details')) {
      if (det.closest('.otdp-agent-card, .otdp-user-bubble, .otdp-composer-shell, .otdp-right-drawer')) continue;
      if (det.getBoundingClientRect().width > 120) {
        det.classList.add('otdp-aux-card');
      }
    }
  }

  function initUnderlayBridge() {
    if (underlayBooted) return;
    underlayBooted = true;
    try {
      // 1) Electron preload 真实环境：直连 main.cjs 的 otsc:state / otsc:update IPC
      if (typeof ipcRenderer !== 'undefined' && ipcRenderer && typeof ipcRenderer.invoke === 'function') {
        ipcRenderer.invoke('otsc:state').then(st => { if (st) applyUnderlayState(st); }).catch(() => {});
        if (typeof ipcRenderer.on === 'function') {
          ipcRenderer.on('otsc:update', (_ev, st) => { if (st) applyUnderlayState(st); });
        }
      }
      // 2) 本地预览页 / 回归自测环境钩子
      if (window.__OTSC_PREVIEW_STATE__) {
        applyUnderlayState(window.__OTSC_PREVIEW_STATE__);
      }
      window.addEventListener('otsc-preview-update', ev => {
        if (ev && ev.detail) applyUnderlayState(ev.detail);
      });
    } catch (err) {
      console.warn('[otdp] initUnderlayBridge error:', err);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      pollZyTaskInfo(true);
      const vid = document.getElementById('otdp-bg-video');
      if (vid && underlayState && underlayState.enabled && vid.paused) {
        try { const p = vid.play(); if (p && p.catch) p.catch(() => {}); } catch (_) {}
      }
    } else {
      const vid = document.getElementById('otdp-bg-video');
      if (vid && !vid.paused) {
        try { vid.pause(); } catch (_) {}
      }
    }
  });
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
      loadSavedGlassPrefs();
      initUnderlayBridge();
      const mo = new MutationObserver(() => {
        clearTimeout(window.__otdpScanTimer);
        window.__otdpScanTimer = setTimeout(scan, 100);
      });
      mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-theme', 'data-otdp-zy', 'data-zy'] });
      scan();
      setInterval(scan, 1000);
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
          ensureStyle();
          if (underlayState) applyUnderlayState(underlayState);
          scan();
        }, { once: true });
      }
      window.addEventListener('load', () => {
        ensureStyle();
        if (underlayState) applyUnderlayState(underlayState);
        scan();
      }, { once: true });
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
