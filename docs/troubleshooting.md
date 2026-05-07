# Troubleshooting

本文记录本项目真实踩过的坑。

## Port 5173 is already in use

原因：

- 旧的 Vite 开发服务器还在运行。
- 旧的 `npm run dev` 没有完全退出。
- Electron 进程残留。

排查：

```bash
lsof -nP -iTCP:5173 -sTCP:LISTEN
```

处理：

```bash
kill <PID>
```

然后重新运行：

```bash
npm run dev
```

## Could not read package.json

现象：

```text
Could not read package.json
```

原因：

没有进入 `desktop-cat-pet` 项目目录。

正确方式：

```bash
cd "/Users/susu/Documents/New project/desktop-cat-pet"
npm run dev
```

## preload.js / electronAPI 注入失败

现象：

- 拖拽不生效。
- `window.electronAPI` 不存在。

原因：

- preload 文件没有被 Electron 正确加载。
- ESM / CommonJS 写法和 Electron 环境不匹配。
- `main.js` 没有指向正确 preload 文件。

当前方案：

- 主进程使用 `electron/preload.cjs`。
- preload 用 CommonJS 暴露 `contextBridge`。
- React 中通过 `window.electronAPI.moveWindow(deltaX, deltaY)` 移动窗口。

## ELECTRON_RUN_AS_NODE 的影响

在某些自动化或 Codex 环境中，可能存在：

```bash
ELECTRON_RUN_AS_NODE=1
```

这个变量会让 Electron 像 Node 一样运行，导致主进程测试结果异常。

如果需要在这种环境里真实启动 Electron，可以临时移除：

```bash
env -u ELECTRON_RUN_AS_NODE npm run dev
```

普通用户终端通常不需要这样做。

## 拖拽不生效

优先检查：

- `window.electronAPI` 是否存在。
- `preload.cjs` 是否暴露 `moveWindow`。
- `main.js` 是否监听 `pet-window-move`。
- `Pet.jsx` 是否在移动超过 `5px` 后调用 `moveWindow`。
- 是否把 `-webkit-app-region: drag` 用在了宠物元素上。当前项目不依赖这个属性，因为还需要点击身体部位。

## 点击动作停留时间太短

检查：

```json
"interactionDurationMs": 2000
```

位置：

```text
assets/pet/pet.json
```

当前用户点击动作会至少停留约 2 秒。

## spritesheet 格子不干净导致双层猫脚

现象：

- 当前猫正常显示。
- 红色调试边框内部上方露出猫脚。
- 看起来像上一帧或上一行残影。

原因：

- 不是 DOM 多渲染。
- 不是 canvas 没清空。
- 不是 `drawImage` 参数错。
- 是 spritesheet 中上一行猫脚跨进了下一行 `256x256` 格子。

排查方法：

- 生成 `qa-contact-sheet.png`。
- 检查红色网格线是否穿过猫脚、尾巴、耳朵。
- 单独导出每格图片检查。

解决方式：

- 重新整理 `spritesheet.png`。
- 每只猫缩小到约 `220px` 高。
- 每格保留透明安全边距。

## 红色调试边框如何移除

调试时曾在 `.pet` 上加红色 `outline`。

移除方式：

- 打开 `src/styles.css`。
- 删除 `outline`、`outline-offset` 或红色 `border`。

当前版本已经移除红色调试边框。
