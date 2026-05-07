# Desktop Pet Builder Skill

这是一个学习用 Skill 示例，不一定需要立刻安装。

## 什么时候使用

当用户正在维护 `desktop-cat-pet` 这类 Electron + React 桌面宠物项目时使用。

适用任务：

- 修复透明桌面窗口问题
- 修复拖拽窗口问题
- 修复点击身体部位触发动作
- 调整动画播放时间
- 维护 `spritesheet.png`
- 维护 `pet.json`
- 编写桌宠项目文档

## 项目识别

这是独立 macOS 桌面宠物 App。

不要误解为：

- Codex App 内置宠物
- Petdex 宠物
- hatch-pet 项目
- 网页挂件

## 硬性规则

- 不要安装 `hatch-pet`。
- 不要上传 Petdex。
- 不要把素材改成 Codex 内置宠物格式。
- 不要新建项目，除非用户明确要求。
- 不要随意修改 `package.json`。
- 修改素材和修改代码要分开。
- 不要一边改拖拽，一边重新生成 spritesheet。
- 每次改完代码优先运行 `npm run build`。

## 排错优先级

### 双层残影

先检查：

1. `assets/pet/spritesheet.png` 实际尺寸
2. `assets/pet/pet.json` 的 `frameWidth / frameHeight / sheetWidth / sheetHeight`
3. `Pet.jsx` 的 `drawImage` 参数
4. 是否有多个 DOM 节点显示宠物
5. `qa-contact-sheet.png` 中每格是否跨格

如果猫脚出现在当前 `256x256` 格子内部，通常是 spritesheet 素材问题。

### 拖拽不生效

先检查：

1. `electron/preload.cjs`
2. `window.electronAPI`
3. `electron/main.js` 的 IPC 监听
4. `Pet.jsx` 是否调用 `moveWindow(deltaX, deltaY)`
5. 鼠标移动是否超过 `5px`

### 点击不生效

先检查：

1. 点击区域百分比
2. `CLICK_ACTIONS`
3. `ACTION_FALLBACKS`
4. `pet.json` 中是否有对应动画名

## 参考文档

- `references/pet-asset-spec.md`
- `docs/architecture.md`
- `docs/troubleshooting.md`
