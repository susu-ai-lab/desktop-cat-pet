# Architecture

本文解释 `desktop-cat-pet` 的核心架构。

## Electron 主进程

文件：`electron/main.js`

职责：

- 创建桌面窗口。
- 设置窗口透明、无边框、置顶。
- 设置窗口尺寸为桌宠显示区域。
- 加载 Vite 开发地址或生产构建文件。
- 监听 renderer 发来的 IPC 请求。
- 根据拖拽 delta 移动 BrowserWindow。

## preload / IPC

文件：`electron/preload.cjs`

职责：

- 在隔离上下文中暴露安全 API。
- 提供 `window.electronAPI.moveWindow(deltaX, deltaY)`。
- renderer 不直接访问 Node 或 Electron 模块。

IPC 流程：

```text
Pet.jsx mousemove
  -> window.electronAPI.moveWindow(deltaX, deltaY)
  -> ipcRenderer.send('pet-window-move')
  -> ipcMain.on('pet-window-move')
  -> BrowserWindow.setPosition()
```

## React 渲染层

入口：

- `src/main.jsx`
- `src/App.jsx`

React 只负责渲染一个宠物组件：

```text
App.jsx
  -> Pet.jsx
```

## Pet.jsx

文件：`src/components/Pet.jsx`

职责：

- 加载 `spritesheet.png`。
- 创建 canvas。
- 根据当前动画状态和帧序号裁切当前帧。
- 识别点击身体部位。
- 触发对应动画。
- 区分拖拽和短点击。
- 调用 `window.electronAPI.moveWindow()` 移动窗口。

## usePetAnimation.js

文件：`src/hooks/usePetAnimation.js`

职责：

- 根据 `pet.json` 读取当前动画配置。
- 按 `fps` 更新帧序号。
- 支持循环动画。
- 支持非循环动画结束后回到 `idle`。
- 支持用户互动动画至少停留 `interactionDurationMs`。

## spritesheet.png

文件：`assets/pet/spritesheet.png`

职责：

- 存储所有动画帧。
- 当前尺寸 `1536x1536`。
- 当前布局 `6列 x 6行`。
- 每帧 `256x256`。

## pet.json

文件：`assets/pet/pet.json`

职责：

- 定义每帧尺寸。
- 定义整张图集尺寸。
- 定义每个动作对应哪一行、哪些列。
- 定义动画帧率、循环方式和结束后的下一状态。

## 拖拽逻辑

拖拽使用 renderer 鼠标事件和 Electron IPC：

1. `mousedown` 记录起点。
2. `mousemove` 计算移动距离。
3. 超过 `5px` 判定为拖拽。
4. 每次移动计算 `deltaX / deltaY`。
5. 调用 `electronAPI.moveWindow(deltaX, deltaY)`。
6. `mouseup` 停止拖拽。

## 点击区域逻辑

点击区域使用宠物显示矩形的百分比判断：

```text
face   x=30%-70%, y=10%-45%
head   x=25%-75%, y=0%-35%
paw    x=20%-80%, y=65%-95%
belly  x=25%-75%, y=45%-75%
tail   x=0%-30%,  y=50%-85%
body   默认区域
```

动作映射：

```text
face   -> cute
head   -> happy
paw    -> wave
belly  -> shy
tail   -> annoyed
body   -> happy
```
