# Changelog

本文件记录 `desktop-cat-pet` 作为 AI coding 学习案例的主要版本变化。

## v0.6.0

- 移除用于定位显示区域的红色调试边框。
- 保留已修复的干净 spritesheet。
- 桌宠显示恢复为无调试线的透明窗口。

## v0.5.0

- 定位并修复 spritesheet 双层残影问题。
- 确认双层猫脚不是 React DOM、canvas 裁切或 Electron 旧窗口导致。
- 生成 `assets/pet/debug-frames/qa-contact-sheet.png` 检查网格。
- 重新整理 `assets/pet/spritesheet.png`，保证每个 `256x256` 格子内只包含当前帧猫咪。

## v0.4.0

- 将用户点击触发动作的停留时间调整为 `interactionDurationMs = 2000`。
- 点击后动画保持约 2 秒再回到 `idle`。
- 再次点击其他身体部位时可以立即切换互动动画并重新计时。

## v0.3.0

- 修复桌宠窗口拖拽问题。
- 使用 preload 暴露 `window.electronAPI.moveWindow(deltaX, deltaY)`。
- 通过 Electron IPC 移动 BrowserWindow。
- 使用鼠标移动阈值区分拖拽和短点击。

## v0.2.0

- 增加身体部位点击识别。
- 点击脸部触发 `cute`。
- 点击头部触发 `happy`。
- 点击爪子触发 `wave`。
- 点击肚子触发 `shy`。
- 点击尾巴触发 `annoyed`。
- 增加空闲随机动作候选。

## v0.1.0

- 完成 Electron + React 桌宠 MVP。
- 创建透明、无边框、置顶窗口。
- 接入 `spritesheet.png` 和 `pet.json`。
- 实现基础 `idle` 动画播放。
- 支持点击触发简单互动动作。
