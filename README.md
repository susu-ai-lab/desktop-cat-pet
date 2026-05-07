# Desktop Cat Pet

一个本地运行的 macOS 桌面陪伴型小猫应用，也是一个 AI coding 学习案例项目。

它不是网页组件，也不是 Codex App 内置宠物，而是一个独立的 Electron 桌面应用：透明窗口、无边框、置顶显示，可以拖动位置，并根据点击身体部位播放不同动作。

## 当前已实现功能

- Electron 透明、无边框、置顶桌面窗口
- React 渲染桌宠主体
- 使用 canvas 按单帧绘制 spritesheet
- 支持 `idle / blink / lookAround / stretch / sleepy` 空闲动作
- 支持 `happy / cute / wave / shy / annoyed / click` 互动动作
- 点击脸、头、爪子、肚子、尾巴触发不同动画
- 用户点击动画停留约 `2` 秒后回到 `idle`
- `6-12` 秒无操作后随机播放 idle 类动作
- 鼠标拖拽移动整个桌宠窗口
- 移动超过 `5px` 判定为拖拽，不触发点击动画
- 已修复 spritesheet 格子残影导致的双层猫脚问题
- 已移除调试红色边框

## 技术栈

- Electron：创建 macOS 桌面窗口、处理窗口移动 IPC
- React：组织桌宠 UI 和交互
- Vite：本地开发服务器和前端构建
- Canvas：按 `pet.json` 配置裁切并绘制当前动画帧
- Sprite Sheet：统一管理宠物动画素材

## 目录结构

```text
desktop-cat-pet/
├── assets/
│   └── pet/
│       ├── spritesheet.png
│       ├── pet.json
│       ├── README.md
│       └── debug-frames/
│           ├── qa-contact-sheet.png
│           ├── frame-analysis.json
│           └── frame-r*-c*.png
├── docs/
│   ├── architecture.md
│   ├── file-map.md
│   ├── roadmap.md
│   ├── troubleshooting.md
│   └── workflow.md
├── electron/
│   ├── main.js
│   ├── preload.cjs
│   └── preload.js
├── prompts/
│   ├── bugfix-rules.md
│   ├── codex-command-examples.md
│   ├── desktop-pet-design.md
│   └── sprite-generation.md
├── skills/
│   └── desktop-pet-builder/
│       ├── SKILL.md
│       └── references/
│           └── pet-asset-spec.md
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   ├── components/Pet.jsx
│   └── hooks/usePetAnimation.js
├── CHANGELOG.md
├── CONTRIBUTING.md
├── PROJECT_NOTES.md
├── package.json
└── vite.config.js
```

## 如何运行

第一次运行先安装依赖：

```bash
cd "/Users/susu/Documents/New project/desktop-cat-pet"
npm install
```

启动开发模式：

```bash
npm run dev
```

构建检查：

```bash
npm run build
```

注意：必须先进入 `desktop-cat-pet` 目录，否则会出现 `Could not read package.json`。

## spritesheet.png 和 pet.json

`assets/pet/spritesheet.png` 是桌宠动画图集。

当前素材规格：

- 总尺寸：`1536x1536`
- 网格：`6列 x 6行`
- 每帧：`256x256`
- 背景：透明
- 猫主体高度约 `220px`
- 每格保留透明安全边距，避免上一行或下一行残影

`assets/pet/pet.json` 是动画配置文件。

它定义：

- 每帧宽高
- 整张图集宽高
- 每个动画所在行
- 每个动画播放哪些列
- 帧率
- 是否循环
- 动画结束后回到哪个状态
- 点击互动动画最短停留时间

## 如何更换宠物素材

1. 准备新的透明背景 `spritesheet.png`。
2. 保持 `1536x1536` 总尺寸。
3. 保持 `6列 x 6行`。
4. 每格严格 `256x256`。
5. 每格只放当前这一帧的小宠物。
6. 宠物身体、脚、尾巴不能跨出格子。
7. 建议主体高度控制在 `210-230px`。
8. 替换 `assets/pet/spritesheet.png`。
9. 如果行列含义不变，`pet.json` 不需要修改。
10. 用 `assets/pet/debug-frames/qa-contact-sheet.png` 检查网格边界。

## 如何新增动作

新增动作需要同时准备素材和配置：

1. 在 spritesheet 中安排新动作的帧。
2. 确认每帧都在 `256x256` 格子内。
3. 在 `assets/pet/pet.json` 的 `states` 中新增动作名。
4. 如果这个动作要由点击触发，在 `src/components/Pet.jsx` 中增加点击映射。

示例：

```json
{
  "sleep": {
    "row": 5,
    "frames": [0, 1, 2, 3],
    "fps": 3,
    "loop": true
  }
}
```

当前点击映射：

```text
face   -> cute
head   -> happy
paw    -> wave
belly  -> shy
tail   -> annoyed
body   -> happy
```

## 常见问题排查

更多细节见 [docs/troubleshooting.md](docs/troubleshooting.md)。

- `Could not read package.json`：没有进入项目目录。
- `Port 5173 is already in use`：旧的 Vite 或 Electron 进程还在运行。
- 拖拽不生效：优先检查 `preload.cjs`、`window.electronAPI`、IPC。
- 点击动画太短：检查 `assets/pet/pet.json` 里的 `interactionDurationMs`。
- 出现双层猫脚：优先检查 spritesheet 每个 `256x256` 格子是否干净。
- 红色边框还在：检查 `src/styles.css` 是否有调试 `outline` 或红色 `border`。

## 学习资料入口

- [PROJECT_NOTES.md](PROJECT_NOTES.md)：开发过程和 AI coding 学习笔记
- [CHANGELOG.md](CHANGELOG.md)：版本变化记录
- [docs/architecture.md](docs/architecture.md)：项目架构说明
- [docs/workflow.md](docs/workflow.md)：开发工作流
- [docs/troubleshooting.md](docs/troubleshooting.md)：真实踩坑记录
- [docs/roadmap.md](docs/roadmap.md)：后续功能规划
- [docs/file-map.md](docs/file-map.md)：文件地图
- [prompts/](prompts/)：可复用 Prompt
- [skills/desktop-pet-builder/](skills/desktop-pet-builder/)：学习用 Codex Skill 示例
