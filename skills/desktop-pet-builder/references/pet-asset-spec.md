# Pet Asset Spec

本文件说明 `spritesheet.png` 和 `pet.json` 的对应关系。

## Spritesheet

当前图集：

```text
file: assets/pet/spritesheet.png
width: 1536
height: 1536
columns: 6
rows: 6
frame width: 256
frame height: 256
background: transparent
```

每个格子坐标：

```text
sx = column * frameWidth
sy = row * frameHeight
sw = frameWidth
sh = frameHeight
```

## pet.json

`pet.json` 必须和图集尺寸一致：

```json
{
  "frameWidth": 256,
  "frameHeight": 256,
  "sheetWidth": 1536,
  "sheetHeight": 1536
}
```

动画配置示例：

```json
{
  "happy": {
    "row": 2,
    "frames": [0, 1, 2, 3, 4, 5],
    "fps": 7,
    "loop": false,
    "next": "idle"
  }
}
```

这表示：

- 从第 2 行取帧
- 依次播放第 0 到第 5 列
- 每秒播放 7 帧
- 不循环
- 播放结束后回到 `idle`

## 安全边距

建议每格内容 bbox 不要碰到边缘：

```text
top >= 12px
bottom <= 244px
left >= 12px
right <= 244px
```

当前整理后的素材中，猫主体高度约 `220px`，边缘检测没有贴边内容。

## 常见错误

### 跨格

上一行猫脚进入下一行格子，会导致下一行动画顶部出现猫脚。

### pet.json 行号错

如果 `row` 指错，会播放另一行动作。

### frameWidth 不一致

如果图集实际每格不是 `256x256`，但配置仍写 `256`，canvas 会裁错位置。
