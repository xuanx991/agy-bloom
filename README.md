![AGY 浮光花影预览](preview.png)

# AGY 浮光花影

宋代工笔花鸟输入框氛围挂件，轻量独立插件。花枝、飞雀、蝴蝶、花瓣与青瓦小亭，为主对话输入框增添淡雅的动态氛围。

## 安装

> **安装避坑提示**
> - **不要**把插件文件夹拖进聊天框让 Antigravity AI 帮你安装（AI 会按安全策略拒绝配置本地插件）。
> - 请将**完整仓库目录**（必须包含根目录的 `plugin.json` 和 `src/`，不要只拷贝 `sidecars` 子目录）放到插件目录后重启 Antigravity。
> - 已兼容 **Antigravity v2.40.0+** 及旧版；支持搭配 **AGY Beautify** 使用。

### 方式一：终端一键克隆（推荐）

**macOS / Linux：**
```bash
git clone --depth 1 https://github.com/xuanx991/agy-bloom.git ~/.gemini/config/plugins/agy-bloom
```

**Windows（PowerShell）：**
```powershell
git clone --depth 1 https://github.com/xuanx991/agy-bloom.git "$env:USERPROFILE\.gemini\config\plugins\agy-bloom"
```

### 方式二：手动下载 ZIP 安装

1. 点击右上角 **Code → Download ZIP** 下载并解压，将解压后的完整文件夹重命名为 `agy-bloom`。
2. 将 `agy-bloom` 放入 Antigravity 插件目录：
   - macOS / Linux：`~/.gemini/config/plugins/`
   - Windows：`%USERPROFILE%\.gemini\config\plugins\`
3. **完全退出并重启** Antigravity，在「自定义 / 插件」中确认 **AGY 浮光花影** 已启用，返回对话主页即可看到效果。

## 开关动画

将鼠标悬停在输入框右上方的青瓦小亭附近（约 0.5 cm），即可选择「✓ 宋韵花鸟」或「关闭动画」。选择会自动保留。

## Windows 用户必看（装完不显示 / 报错怎么办）

1. **开启调试端口（最常见）**：Windows 版 Antigravity 默认直接双击图标启动时未开启 `DevToolsActivePort` 调试通道，挂件无法注入到输入框。
   - 右键桌面上的 Antigravity 快捷方式 → **属性** → 在「目标(T)」栏最后面先加一个**空格**，再粘贴 `--remote-debugging-port=9222` → 点击确定。
   - **完全退出 Antigravity 后，通过这个快捷方式重新打开**即可。
2. **安装 Node.js**：如果后台提示找不到 `node` 或 `ELECTRON_RUN_AS_NODE` 相关报错，请先前往 [Node.js 官网](https://nodejs.org/) 下载并安装 **LTS 长期支持版**，装完后重启 Antigravity 即可。
