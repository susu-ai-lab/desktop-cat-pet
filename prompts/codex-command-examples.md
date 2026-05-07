# Codex Command Examples

这些命令可以以后直接复制给 Codex。

## 检查项目结构

```text
请先不要改代码，只检查当前 desktop-cat-pet 项目结构，并说明 electron、src、assets/pet 中每个重要文件的作用。
```

## 不改代码只解释

```text
请不要修改任何文件，只解释当前桌宠的动画播放流程：从 pet.json 到 usePetAnimation.js，再到 Pet.jsx 的 canvas.drawImage。
```

## 修复拖拽

```text
请只修复桌宠拖拽问题。
不要修改 spritesheet.png。
不要修改 pet.json。
不要修改点击动作逻辑。
重点检查 preload.cjs、main.js 的 IPC、Pet.jsx 是否调用 window.electronAPI.moveWindow。
完成后运行 npm run build。
```

## 修复素材残影

```text
请只排查 spritesheet 双层残影问题。
不要修改 React / Electron / preload / 拖拽逻辑。
生成 qa-contact-sheet.png 和单帧 debug 图片。
如果确认是素材格子不干净，只重新整理 spritesheet.png。
```

## 新增动作

```text
请为当前桌宠新增一个动作。
先告诉我需要在 spritesheet.png 中准备哪几帧，以及 pet.json 需要新增什么配置。
确认后再修改文件。
不要重构项目。
```

## 更新 README

```text
请只更新 README.md。
不要修改 src、electron、assets、package.json。
README 需要包含项目介绍、运行方式、素材规范、动画配置和常见问题。
```

## 运行 build

```text
请在 desktop-cat-pet 项目中运行 npm run build，并把结果告诉我。
不要修改任何文件。
```

## 排查端口占用

```text
请排查 5173 端口是否被占用。
如果被占用，请告诉我对应进程是什么。
先不要 kill，等我确认。
```
