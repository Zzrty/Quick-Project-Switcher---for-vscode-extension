import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";

const CONFIG_KEY = "quick-project-switcher.projects";

interface ProjectItem {
  name: string;
  path: string;
  type: "folder" | "workspace"; // 默认为 folder
}

export function activate(context: vscode.ExtensionContext) {
  // 注册命令：打开项目
  let openProjectCmd = vscode.commands.registerCommand(
    "quick-project-switcher.openProject",
    async () => {
      const projects = getProjectsFromConfig();
      if (projects.length === 0) {
        vscode.window.showWarningMessage(
          "没有配置任何项目，请先在设置中添加项目路径。",
        );
        return;
      }

      // 构建快速选择项，添加类型标识
      const quickPickItems = projects.map((proj) => ({
        label: proj.name,
        description: `${proj.type === "workspace" ? "[工作区] " : "[文件夹] "}${proj.path}`,
        path: proj.path,
        type: proj.type,
      }));

      const selected = await vscode.window.showQuickPick(quickPickItems, {
        placeHolder: "选择要打开的项目",
        matchOnDescription: true,
      });

      if (!selected) return;

      // 验证路径有效性
      if (!fs.existsSync(selected.path)) {
        vscode.window.showErrorMessage(`路径不存在: ${selected.path}`);
        return;
      }

      // 如果是工作区类型但文件扩展名不是 .code-workspace，警告但继续
      if (
        selected.type === "workspace" &&
        !selected.path.endsWith(".code-workspace")
      ) {
        const confirm = await vscode.window.showWarningMessage(
          "该项目类型为工作区，但文件扩展名不是 .code-workspace，是否继续？",
          "继续",
          "取消",
        );
        if (confirm !== "继续") return;
      }

      // 询问打开方式
      const openInNewWindow = await vscode.window.showQuickPick(
        ["在当前窗口打开（替换当前工作区）", "在新窗口打开"],
        { placeHolder: "选择打开方式" },
      );

      if (!openInNewWindow) return;

      const uri = vscode.Uri.file(selected.path);
      const openInNew = openInNewWindow === "在新窗口打开";

      try {
        await vscode.commands.executeCommand(
          "vscode.openFolder",
          uri,
          openInNew,
        );
      } catch (error) {
        vscode.window.showErrorMessage(`打开失败: ${error}`);
      }
    },
  );

  // 注册命令：添加当前工作区为项目
  let addCurrentWorkspaceCmd = vscode.commands.registerCommand(
    "quick-project-switcher.addCurrentWorkspace",
    async () => {
      const workspaceFolders = vscode.workspace.workspaceFolders;
      const workspaceFile = vscode.workspace.workspaceFile;

      // 情况1：当前打开的是单个文件夹（无工作区文件）
      if (!workspaceFile && workspaceFolders && workspaceFolders.length === 1) {
        const folderPath = workspaceFolders[0].uri.fsPath;
        await addFolderProject(folderPath);
        return;
      }

      // 情况2：当前打开的是多根工作区（有工作区文件）
      if (workspaceFile) {
        const workspacePath = workspaceFile.fsPath;
        // 检查是否已在列表中
        const projects = getProjectsFromConfig();
        const exists = projects.some((p) => p.path === workspacePath);
        if (exists) {
          vscode.window.showWarningMessage("该项目已在列表中。");
          return;
        }

        const defaultName = path.basename(workspacePath, ".code-workspace");
        const name = await vscode.window.showInputBox({
          prompt: "请输入项目显示名称",
          value: defaultName,
          validateInput: (value) => {
            if (!value || value.trim() === "") return "名称不能为空";
            if (projects.some((p) => p.name === value.trim()))
              return "名称已存在";
            return null;
          },
        });
        if (!name) return;

        const newProject: ProjectItem = {
          name: name.trim(),
          path: workspacePath,
          type: "workspace",
        };
        projects.push(newProject);
        await updateProjectsConfig(projects);
        vscode.window.showInformationMessage(`已添加工作区项目: ${name}`);
        return;
      }

      // 情况3：未打开任何文件夹或工作区
      vscode.window.showErrorMessage(
        "当前没有打开的工作区或文件夹，无法添加。",
      );
    },
  );

  context.subscriptions.push(openProjectCmd, addCurrentWorkspaceCmd);
}

// 辅助函数：添加文件夹项目
async function addFolderProject(folderPath: string) {
  const projects = getProjectsFromConfig();
  const exists = projects.some((p) => p.path === folderPath);
  if (exists) {
    vscode.window.showWarningMessage("该项目已在列表中。");
    return;
  }

  const defaultName = path.basename(folderPath);
  const name = await vscode.window.showInputBox({
    prompt: "请输入项目显示名称",
    value: defaultName,
    validateInput: (value) => {
      if (!value || value.trim() === "") return "名称不能为空";
      if (projects.some((p) => p.name === value.trim())) return "名称已存在";
      return null;
    },
  });
  if (!name) return;

  const newProject: ProjectItem = {
    name: name.trim(),
    path: folderPath,
    type: "folder",
  };
  projects.push(newProject);
  await updateProjectsConfig(projects);
  vscode.window.showInformationMessage(`已添加文件夹项目: ${name}`);
}

// 从配置中读取项目列表（兼容旧格式）
function getProjectsFromConfig(): ProjectItem[] {
  const config = vscode.workspace.getConfiguration();
  const rawProjects = config.get<unknown>(CONFIG_KEY, []);
  if (!Array.isArray(rawProjects)) {
    return [];
  }

  return rawProjects
    .filter((item): item is Partial<ProjectItem> =>
      item && typeof item === "object" && !Array.isArray(item),
    )
    .map((item) => {
      const project: ProjectItem = {
        name: String(item.name || "").trim(),
        path: String(item.path || "").trim(),
        type: item.type === "workspace" ? "workspace" : "folder",
      };
      return project;
    })
    .filter((p) => p.name !== "" && p.path !== "");
}

// 更新配置
async function updateProjectsConfig(projects: ProjectItem[]): Promise<void> {
  const config = vscode.workspace.getConfiguration();
  await config.update(CONFIG_KEY, projects, vscode.ConfigurationTarget.Global);
}

export function deactivate() {}
