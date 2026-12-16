![AGY Bloom Preview](preview.png)

# 🌸 AGY Bloom · Song Dynasty Bird & Flora Widget

A lightweight, standalone Song Dynasty fine-brushwork (工笔花鸟) ambient widget for the Antigravity chat composer. Blooming branches, a perched songbird, butterflies, drifting petals, and a celadon-tiled pavilion bring quiet eastern aesthetics to your workspace.

宋代工笔花鸟输入框氛围挂件，轻量独立插件。花枝、飞雀、蝴蝶、花瓣与青瓦小亭，为主对话输入框增添淡雅的动态氛围。

[English](#english) · [中文](#中文)

---

## English

### Features

- Song Dynasty fine-brushwork style: blooming branches, songbird, butterflies, drifting petals, and a miniature pavilion.
- Lightweight, zero-dependency standalone Antigravity plugin (no AGY Beautify required, and compatible with AGY Beautify).
- Compatible with **Antigravity v2.40.0+** and earlier versions.
- Hover near the pavilion at the top-right of the input bar (~0.5 cm) to toggle the animation on/off; your preference is saved automatically.

### Installation

> **Important Notes**
> - **Do NOT** drag the plugin folder into the Antigravity chat box and ask the AI to install it (the AI will refuse local plugin setup for security reasons).
> - Place the **entire repository folder** (must include root `plugin.json` and `src/`, not just `sidecars`) into your Antigravity plugins directory, then restart Antigravity.

#### Option 1: Terminal One-Line Clone (Recommended)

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
3. **Fully quit and restart** Antigravity, verify **AGY 浮光花影 (AGY Bloom)** is enabled under Customizations / Plugins, and return to the home chat view.

### Toggle Animation

Hover near the celadon-tiled pavilion above the top-right corner of the input bar (~0.5 cm) to switch between **「✓ 宋韵花鸟」** and **「关闭动画」 (Off)**. Your choice is persisted automatically.

### Windows Troubleshooting

1. **Enable Remote Debugging Port (Most Common)**: Launching Antigravity directly on Windows may not enable `DevToolsActivePort`, preventing widgets from injecting into the input bar.
   - Right-click the Antigravity desktop shortcut → **Properties** → append a **space** followed by `--remote-debugging-port=9222` to the **Target** field → **OK**.
   - **Fully quit Antigravity and relaunch** from that shortcut.
2. **Install Node.js**: If you see `node` or `ELECTRON_RUN_AS_NODE` errors in logs, install the **LTS** version from [nodejs.org](https://nodejs.org/) and restart Antigravity.

---

## 中文

### 简介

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

### Windows 用户必看（装完不显示 / 报错怎么办）

1. **开启调试端口（最常见）**：Windows 版 Antigravity 默认直接双击图标启动时未开启 `DevToolsActivePort` 调试通道，挂件无法注入到输入框。
   - 右键桌面上的 Antigravity 快捷方式 → **属性** → 在「目标(T)」栏最后面先加一个**空格**，再粘贴 `--remote-debugging-port=9222` → 点击确定。
   - **完全退出 Antigravity 后，通过这个快捷方式重新打开**即可。
2. **安装 Node.js**：如果后台提示找不到 `node` 或 `ELECTRON_RUN_AS_NODE` 相关报错，请先前往 [Node.js 官网](https://nodejs.org/) 下载并安装 **LTS 长期支持版**，装完后重启 Antigravity 即可。
