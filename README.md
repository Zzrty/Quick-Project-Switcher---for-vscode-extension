# Quick Project Switcher

快速项目跳转器 - 一个VS Code扩展，让你快速跳转到预定义的项目目录。

## 功能特性

- 🚀 **快速项目切换**：从预配置的项目列表中快速选择并打开项目
- 📁 **支持多种项目类型**：支持文件夹项目和VS Code工作区文件(.code-workspace)
- 🆕 **灵活打开方式**：选择在新窗口或当前窗口打开项目
- ➕ **一键添加项目**：将当前工作区快速添加到项目列表
- ⚙️ **用户友好配置**：通过VS Code设置界面轻松管理项目列表

## 安装

### 从VS Code市场安装（推荐）

1. 打开VS Code
2. 按 `Ctrl+Shift+P` (Windows/Linux) 或 `Cmd+Shift+P` (Mac) 打开命令面板
3. 输入 `Extensions: Install Extensions`
4. 搜索 `Quick Project Switcher`
5. 点击安装

### 从源码安装

1. 克隆此仓库：
   ```bash
   git clone https://github.com/your-username/quick-project-switcher.git
   cd quick-project-switcher
   ```

2. 安装依赖：
   ```bash
   npm install
   ```

3. 编译扩展：
   ```bash
   npm run compile
   ```

4. 打包扩展：
   ```bash
   npx vsce package
   ```

5. 安装生成的 `.vsix` 文件：
   - 在VS Code中按 `Ctrl+Shift+P`
   - 选择 `Extensions: Install from VSIX...`
   - 选择生成的 `.vsix` 文件

## 使用方法

### 添加项目到列表

1. 打开你想要添加的项目文件夹或工作区
2. 按 `Ctrl+Shift+P` 打开命令面板
3. 输入 `快速项目跳转: 将当前工作区添加为项目`
4. 输入项目显示名称
5. 项目将被添加到配置中

### 打开项目

1. 按 `Ctrl+Shift+P` 打开命令面板
2. 输入 `快速项目跳转: 打开项目`
3. 从列表中选择要打开的项目
4. 选择打开方式：
   - 在当前窗口打开（替换当前工作区）
   - 在新窗口打开

## 配置

扩展通过VS Code的设置进行配置：

1. 按 `Ctrl+,` 打开设置
2. 搜索 `Quick Project Switcher`
3. 配置 `Projects` 项

### 项目配置格式

```json
{
  "quick-project-switcher.projects": [
    {
      "name": "我的项目",
      "path": "C:\\path\\to\\project",
      "type": "folder"
    },
    {
      "name": "工作区项目",
      "path": "C:\\path\\to\\workspace.code-workspace",
      "type": "workspace"
    }
  ]
}
```

### 配置项说明

- `name` (必需): 项目显示名称
- `path` (必需): 项目路径
  - 对于文件夹项目：文件夹的绝对路径
  - 对于工作区项目：`.code-workspace` 文件的绝对路径
- `type` (可选): 项目类型
  - `"folder"`: 文件夹项目（默认）
  - `"workspace"`: VS Code工作区文件

## 命令

扩展提供以下命令：

- `quick-project-switcher.openProject`: 打开项目选择器
- `quick-project-switcher.addCurrentWorkspace`: 将当前工作区添加到项目列表

## 开发

### 环境要求

- Node.js 16.x 或更高版本
- VS Code 1.74.0 或更高版本

### 开发设置

1. 克隆仓库并安装依赖：
   ```bash
   git clone https://github.com/your-username/quick-project-switcher.git
   cd quick-project-switcher
   npm install
   ```

2. 按 `F5` 启动调试会话

3. 在新的扩展开发主机窗口中测试扩展

### 构建和测试

```bash
# 编译
npm run compile

# 监听模式编译
npm run watch

# 运行测试
npm test
```

## 已知问题

- 暂无已知问题

## 版本历史

### 0.0.1
- 初始版本发布
- 支持项目列表配置
- 支持打开项目和添加项目功能

## 贡献

欢迎提交Issue和Pull Request！

## 许可证

MIT License

## Following extension guidelines

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

* Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
* Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
* Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**
