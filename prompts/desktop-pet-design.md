# Desktop Pet Design Prompt

下面是一段可以复用给 Codex 的桌宠设计 Prompt。

```text
我想做一个 macOS 桌面陪伴型小宠物应用。

请注意：
1. 不要做网页组件。
2. 不要做 Codex App 内置宠物。
3. 不要安装 hatch-pet。
4. 目标是独立运行的 macOS 桌面应用。

技术方案：
- Electron + React + Vite
- 透明窗口
- 无边框
- 始终置顶
- 支持拖拽窗口位置
- React 中用 canvas 显示宠物
- 使用 spritesheet.png + pet.json 驱动动画

功能目标：
1. idle 动画循环播放。
2. 点击身体部位触发不同动作。
3. 支持 face / head / paw / belly / tail / body 区域。
4. 点击动画至少停留一段时间再回 idle。
5. 空闲 6-12 秒后随机播放 idle 类动作。
6. 拖拽和点击要区分，移动超过 5px 视为拖拽。

请先阅读当前项目结构，再说明准备修改哪些文件。
不要重构项目。
不要改变启动方式。
```
