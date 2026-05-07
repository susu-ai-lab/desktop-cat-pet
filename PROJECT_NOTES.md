# Project Notes

这是一份 AI coding 学习笔记，记录 `desktop-cat-pet` 从 MVP 到可互动桌宠的开发过程。

## 项目开发过程

项目从一个最小可运行 Electron + React 桌宠开始：

1. 先创建透明、无边框、置顶的 macOS 桌面窗口。
2. 用 React 负责渲染宠物组件。
3. 用 `spritesheet.png` 和 `pet.json` 组织宠物动画。
4. 实现 `idle` 动画播放。
5. 增加点击反馈和拖拽窗口。
6. 增加身体部位点击识别。
7. 增加互动动画停留时间。
8. 排查并修复素材残影问题。
9. 最后整理成 AI coding 学习案例。

## Codex 帮忙做了什么

- 设计 Electron + React 项目结构。
- 编写透明桌面窗口和 React 渲染层。
- 实现 canvas 单帧裁切渲染。
- 实现点击身体部位识别。
- 实现拖拽和点击的冲突判断。
- 修复 preload / IPC 链路。
- 生成并整理桌宠 spritesheet。
- 通过 QA contact sheet 定位素材格子残影。
- 编写 README、Prompt、Skill 和排错文档。

## 遇到过的问题

- 运行命令没有进入项目目录，导致找不到 `package.json`。
- 旧 Electron 或 Vite 进程可能占用 `5173` 端口。
- preload 注入失败会导致 `window.electronAPI` 不存在。
- Codex 环境里的 `ELECTRON_RUN_AS_NODE` 会影响直接测试 Electron。
- 点击动画停留时间太短，看不到表情变化。
- 拖拽和点击需要用移动阈值区分。
- spritesheet 格子不干净会导致上一行猫脚显示在当前帧内。

## 哪些是代码问题

- preload 写法和 Electron 环境不匹配。
- IPC 没有稳定暴露 `moveWindow`。
- 拖拽时没有区分短点击和移动。
- 点击动画播放完太快回到 `idle`。
- Electron 窗口尺寸和 canvas 显示区域需要对齐。

## 哪些是素材问题

- 原 spritesheet 中猫咪太大。
- 多个格子里的猫脚跨过了 `256x256` 网格线。
- 代码正确裁切当前格子时，仍然会把格子内部的残影画出来。
- 解决方式不是改 `drawImage`，而是重新整理 spritesheet。

## 学到的 AI coding 方法

- 先把需求拆成代码、素材、运行环境三类问题。
- 修 bug 时一次只修一个问题。
- 不要一边改代码一边改素材，否则很难定位原因。
- 复杂问题先生成 debug 输出，比如 contact sheet。
- 让 Codex 明确说明要修改哪些文件。
- 每次修改后都要给出重新运行和测试步骤。
- Prompt 要写清楚边界：不要重构、不要改启动方式、不要动素材等。
