# Sprite Generation Prompt

下面是一段用于生成或整理 spritesheet 的 Prompt。

```text
请只重新整理 assets/pet/spritesheet.png。

要求：
1. 不要修改 React / Electron / preload / 拖拽逻辑。
2. 不要修改 package.json。
3. pet.json 保持对齐，除非必须调整。
4. 最终 spritesheet 尺寸为 1536x1536。
5. 排列为 6列 x 6行。
6. 每格严格 256x256。
7. 每格背景透明。
8. 每格只能有当前这一只宠物。
9. 猫咪主体高度约 220px。
10. 每格上下左右留透明安全边距。
11. 不允许上一行/下一行残影进入当前格。
12. 不允许相邻帧内容进入当前格。
13. 生成 qa-contact-sheet.png，标出每个 256x256 格子。

如果发现双层残影，请先判断：
- 是 drawImage 裁切参数错误
- 还是 spritesheet 格子本身不干净

如果是素材格子不干净，请只整理 spritesheet，不要改代码。
```

## pet.json 对齐规则

当前配置：

```text
frameWidth  = 256
frameHeight = 256
sheetWidth  = 1536
sheetHeight = 1536
columns     = 6
rows        = 6
```

`row` 和 `frames` 必须和图集中的行列一致。
