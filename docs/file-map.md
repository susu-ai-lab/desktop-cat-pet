# File Map

本文件解释项目中重要文件的作用。

## 根目录

- `README.md`：项目总说明，适合第一次打开项目时阅读。
- `CHANGELOG.md`：版本变化记录。
- `PROJECT_NOTES.md`：AI coding 学习笔记。
- `CONTRIBUTING.md`：贡献和修改规范。
- `.env.example`：环境变量示例。当前项目不需要 API Key。
- `.gitignore`：忽略依赖、构建产物、环境变量和素材 debug 输出。
- `package.json`：项目脚本和依赖。
- `vite.config.js`：Vite 配置。
- `index.html`：Vite 页面入口。

## electron/

- `electron/main.js`：Electron 主进程。负责创建窗口、置顶、透明背景、IPC 移动窗口。
- `electron/preload.cjs`：当前使用的 preload。负责暴露 `window.electronAPI`。
- `electron/preload.js`：早期 preload 文件，当前主流程不依赖它。

## src/

- `src/main.jsx`：React 挂载入口。
- `src/App.jsx`：应用根组件，只渲染 `Pet`。
- `src/styles.css`：全局样式、窗口透明区域、宠物容器和 canvas 尺寸。
- `src/components/Pet.jsx`：桌宠核心组件。负责绘制、点击区域、拖拽事件。
- `src/hooks/usePetAnimation.js`：帧动画 hook。负责按 fps 更新当前帧。

## assets/

- `assets/pet/spritesheet.png`：宠物动画图集。
- `assets/pet/pet.json`：动画配置。
- `assets/pet/README.md`：素材规范说明。
- `assets/pet/debug-frames/qa-contact-sheet.png`：带网格的素材 QA 图。
- `assets/pet/debug-frames/frame-analysis.json`：素材分析数据。
- `assets/pet/debug-frames/frame-r*-c*.png`：单格导出的调试帧。

## docs/

- `docs/architecture.md`：架构说明。
- `docs/workflow.md`：开发工作流。
- `docs/troubleshooting.md`：排错记录。
- `docs/roadmap.md`：后续功能规划。
- `docs/file-map.md`：当前文件地图。

## prompts/

- `prompts/desktop-pet-design.md`：桌宠设计 Prompt。
- `prompts/bugfix-rules.md`：bugfix Prompt 规范。
- `prompts/sprite-generation.md`：spritesheet 生成和整理 Prompt。
- `prompts/codex-command-examples.md`：常用 Codex 指令模板。

## skills/

- `skills/desktop-pet-builder/SKILL.md`：学习用 Codex Skill 示例。
- `skills/desktop-pet-builder/references/pet-asset-spec.md`：素材规范参考文档。
