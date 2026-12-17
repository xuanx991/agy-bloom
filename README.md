![AGY 浮光花影预览](preview.png)

# AGY 浮光花影 (Song Dynasty Floral & Bird Widget)

[English](#english) | [中文](#中文)

---

<a id="english"></a>
## English

A lightweight, standalone Antigravity chat-input ambient widget inspired by Song dynasty meticulous flower-and-bird painting (宋代工笔花鸟). Blooming branches, flying sparrows, butterflies, drifting petals, and a traditional blue-tile pavilion bring a serene, poetic atmosphere to your chat input box.

### Installation

> **Important Notes**
> - **Do NOT** drag the plugin folder into the Antigravity chat box and ask the AI to install it (Antigravity blocks AI from configuring local plugins for security reasons).
> - Place the **entire repository folder** (must include root `plugin.json` and `src/`, not just `sidecars/`) into your Antigravity plugins directory, then restart Antigravity.
> - Compatible with **Antigravity v2.40.0+** and earlier versions; works seamlessly alongside **AGY Beautify**.

#### Option 1: Git Clone (Recommended)

**macOS / Linux:**
```bash
git clone --depth 1 https://github.com/xuanx991/agy-bloom.git ~/.gemini/config/plugins/agy-bloom
```

**Windows (PowerShell):**
```powershell
git clone --depth 1 https://github.com/xuanx991/agy-bloom.git "$env:USERPROFILE\.gemini\config\plugins\agy-bloom"
```

#### Option 2: Manual ZIP Download

1. Click **Code → Download ZIP** at the top right, extract it, and rename the folder to `agy-bloom`.
2. Move `agy-bloom` into your Antigravity plugins directory:
   - macOS / Linux: `~/.gemini/config/plugins/`
   - Windows: `%USERPROFILE%\.gemini\config\plugins\`
3. **Fully quit and restart** Antigravity, confirm **AGY 浮光花影** is enabled under **Customizations / Plugins**, and return to the chat home screen.

### Toggle Animation

Hover your mouse near the blue-tile pavilion at the top-right of the input box (about 0.5 cm) to switch between **✓ 宋韵花鸟** and **关闭动画** (Disable Animation). Your preference is saved automatically.

### Changelog

* **Fix Standalone Default Display & Persistent Selection**: Added local preference persistence (`~/.gemini/config/agy-widget-active.json`) so restarting Antigravity stays on your last selected widget, and fixed an issue where standalone installations did not display by default on first launch.
* **Smart Popup Avoidance**: Optimized stacking order so the widget automatically fades out when wide `/` or `@` menus appear, while keeping animations running for compact menus like `+`.

---

<a id="中文"></a>
## 中文

宋代工笔花鸟输入框氛围挂件，轻量独立插件。花枝、飞雀、蝴蝶、花瓣与青瓦小亭，为主对话输入框增添淡雅的动态氛围。

### 安装

> **安装避坑提示**
> - **不要**把插件文件夹拖进聊天框让 Antigravity AI 帮你安装（AI 会按安全策略拒绝配置本地插件）。
> - 请将**完整仓库目录**（必须包含根目录的 `plugin.json` 和 `src/`，不要只拷贝 `sidecars` 子目录）放到插件目录后重启 Antigravity。
> - 已兼容 **Antigravity v2.40.0+** 及旧版；支持搭配 **AGY Beautify** 使用。

#### 方式一：终端一键克隆（推荐）

**macOS / Linux：**
```bash
git clone --depth 1 https://github.com/xuanx991/agy-bloom.git ~/.gemini/config/plugins/agy-bloom
```

**Windows（PowerShell）：**
```powershell
git clone --depth 1 https://github.com/xuanx991/agy-bloom.git "$env:USERPROFILE\.gemini\config\plugins\agy-bloom"
```

#### 方式二：手动下载 ZIP 安装

1. 点击右上角 **Code → Download ZIP** 下载并解压，将解压后的完整文件夹重命名为 `agy-bloom`。
2. 将 `agy-bloom` 放入 Antigravity 插件目录：
   - macOS / Linux：`~/.gemini/config/plugins/`
   - Windows：`%USERPROFILE%\.gemini\config\plugins\`
3. **完全退出并重启** Antigravity，在「自定义 / 插件」中确认 **AGY 浮光花影** 已启用，返回对话主页即可看到效果。

### 开关动画

将鼠标悬停在输入框右上方的青瓦小亭附近（约 0.5 cm），即可选择「✓ 宋韵花鸟」或「关闭动画」。选择会自动保留。

### 更新日志

* **修复单装默认显示与重启记忆**：新增本地持久化记忆（`~/.gemini/config/agy-widget-active.json`），退出重启 Antigravity 后稳稳停留在上次选中的挂件；同时修复单独安装本挂件时首次打开不默认显示的问题。
* **优化提示横幅精准避让**：新增输入框同级独立提示横幅（如 `Invalid Media` 警告条）精准避让，避免挂件遮挡提示信息且不误伤正常对话滚动视图。
* **二级弹窗智能避让**：优化层叠顺序，输入 `/` 或 `@` 弹出宽幅菜单时挂件自动淡出让位不遮挡；点击 `+` 号等小菜单时动画保持正常播放。
