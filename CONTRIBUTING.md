# Contributing

这是一份简短的贡献说明，适用于 `desktop-cat-pet` 学习项目。

## 如何运行项目

```bash
cd "/Users/susu/Documents/New project/desktop-cat-pet"
npm install
npm run dev
```

## 修改前检查

修改前先确认本次任务属于哪一类：

- Electron 窗口问题
- preload / IPC 问题
- React 交互问题
- 动画播放问题
- spritesheet 素材问题
- 文档问题

尽量一次只修改一类问题。

## 如何新增动作

1. 准备 spritesheet 帧。
2. 确保每帧 `256x256`，透明背景，不跨格。
3. 更新 `assets/pet/pet.json` 的 `states`。
4. 如需点击触发，更新 `src/components/Pet.jsx` 中的动作映射。
5. 运行 `npm run build`。
6. 手动运行 `npm run dev` 测试动画效果。

## 如何提交变更

提交前建议：

```bash
npm run build
```

变更说明建议写清：

- 改了哪些文件
- 解决了什么问题
- 是否影响拖拽、点击、动画或素材
- 如何测试

## 注意事项

- 不要提交 `.env`。
- 不要提交 `node_modules/`。
- 不要把素材问题和代码问题混在一个修改里。
- 不要为了小 bug 大面积重构。
