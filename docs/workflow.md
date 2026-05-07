# Development Workflow

本文记录用 Codex 开发 `desktop-cat-pet` 的推荐工作流。

## 新需求怎么写给 Codex

推荐写法：

```text
请在当前 desktop-cat-pet 项目上继续修改。
不要新建项目，不要重构项目。
不要修改 package.json，除非我明确要求。
本次只修改 xxx 文件。
目标是：...
完成后请运行 npm run build，并告诉我怎么测试。
```

如果是素材问题，要明确：

```text
请只修改 assets/pet/spritesheet.png。
不要修改 React / Electron / preload / pet.json。
```

## Codex 改代码前应该先确认什么

- 当前工作目录是否是 `desktop-cat-pet`。
- 用户是否限制不能修改某些文件。
- 问题属于代码、素材还是运行环境。
- 是否已有旧 Electron / Vite 进程。
- `pet.json` 和 spritesheet 尺寸是否一致。
- 修改是否会影响拖拽、点击或窗口逻辑。

## 如何运行 npm run dev

```bash
cd "/Users/susu/Documents/New project/desktop-cat-pet"
npm run dev
```

运行后会启动：

- Vite 开发服务器：`http://127.0.0.1:5173`
- Electron 桌宠窗口

## 如何运行 npm run build

```bash
cd "/Users/susu/Documents/New project/desktop-cat-pet"
npm run build
```

`npm run build` 用于确认 React / Vite 构建无报错。

## 如何测试拖拽

1. 启动 `npm run dev`。
2. 鼠标按住猫咪。
3. 移动超过 `5px`。
4. 窗口应跟随鼠标移动。
5. 松开后窗口停在当前位置。
6. 拖拽过程中不应触发表情动作。

## 如何测试点击

1. 短点击脸部，应播放 `cute`。
2. 短点击头部，应播放 `happy`。
3. 短点击爪子，应播放 `wave`。
4. 短点击肚子，应播放 `shy`。
5. 短点击尾巴，应播放 `annoyed`。
6. 动作约 2 秒后回到 `idle`。

## 如何测试动画

- 观察 `idle` 是否循环播放。
- 点击不同区域，确认表情不同。
- 等待 `6-12` 秒，确认随机 idle 类动作触发。
- 如果动画露出相邻帧，检查 spritesheet 网格。

## 如何测试素材

- 打开 `assets/pet/debug-frames/qa-contact-sheet.png`。
- 检查每只猫是否完整处于一个 `256x256` 格子内。
- 检查脚、耳朵、尾巴是否跨过红色网格线。
- 检查每格背景是否透明。

## 如何避免 5173 端口占用

如果重复启动导致端口占用：

```bash
lsof -nP -iTCP:5173 -sTCP:LISTEN
```

找到 PID 后结束对应进程：

```bash
kill <PID>
```

也可以关闭旧的 Electron 窗口和终端会话后重新运行。
