![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)
![rank](https://make.fun/badge/best-open-world-game-20261224-0000/mukyuuhate/aetheria-open-world/rank.svg)
![reward](https://make.fun/badge/best-open-world-game-20261224-0000/mukyuuhate/aetheria-open-world/reward.svg)

Entry for the [make.fun bounty](https://make.fun/bounty/best-open-world-game-20261224-0000) — https://make.fun/bounty/best-open-world-game-20261224-0000

# 星尘原野 · Aetheria

一款单文件浏览器开放世界冒险游戏:探索村庄、森林、河流与湖泊,收集星辰碎片,
击退魔物,完成长老的委托,成为原野的守护者。

## 运行方法

任选其一:

1. **直接打开**:双击 `index.html` 即可在桌面浏览器游玩(无任何外部依赖)。
2. **Node 静态服务器**(Node.js 22.18+):

   ```bash
   node -e "require('http').createServer((req,res)=>{require('fs').readFile('index.html',(e,d)=>{res.writeHead(e?404:200,{'Content-Type':'text/html; charset=utf-8'});res.end(e?'not found':d)})}).listen(8080)"
   ```

   然后访问 <http://localhost:8080>。
3. **Python**:`python3 -m http.server 8080`,同样访问 <http://localhost:8080>。

## 玩法

- **目标(任务链)**:与村庄长老对话 → 收集 5 枚星辰碎片 → 击退 8 只魔物 → 回去复命。
  之后可继续自由探索;地图上共有 8 枚碎片、金币与爱心散布各处。
- **操作**:
  | 按键 | 作用 |
  |---|---|
  | W/A/S/D 或方向键 | 移动 |
  | Shift | 疾跑(消耗体力) |
  | 空格 / 鼠标点击 | 挥剑(点击朝鼠标方向) |
  | E | 与 NPC 对话 / 推进对话 |
  | P 或 Esc | 暂停 |
  | M | 静音 |
  | 触屏 | 虚拟摇杆 + 攻击/互动按钮 |
- **世界**:3400×2500 的大地图——中央村庄(8 间房屋)、纵贯南北的河流与木桥、
  西南湖泊、东北密林。树木、岩石、房屋、水面均有碰撞;河流只能从桥上通过。
- **NPC**:长老、铁匠、渔女、旅人、孩童,各有台词与闲逛行为;长老头顶有任务标记。
- **敌人**:史莱姆(慢、血少)与野狼(快、伤害高),会巡逻、索敌追击、被击退;
  击杀得经验升级、掉落金币/爱心,远处会重生保持世界活力。
- **昼夜与天气**:4 分钟一个昼夜循环,黄昏暖色、夜晚有星空萤火虫与玩家灯光,
  且夜里魔物移动更快;天气在晴/雨/雾之间变化,雨天移速略降,雾天视野受限。
- **HUD**:生命/体力/经验条、当前任务、金币与碎片计数、时钟天气,以及带
  碎片/NPC/敌人标记和视野框的实时小地图。
- **音效**:全部由 WebAudio 实时合成(挥剑、命中、拾取、升级、任务完成等),
  无音频文件。

## 技术实现

- 纯 HTML + CSS + JavaScript 单文件(`index.html`),Canvas 2D 渲染,零依赖、零构建。
- 程序化世界生成:种子伪随机生成地形、森林、岩石、花草;地形预渲染到离屏
  Canvas,运行时按相机视口贴图,保证帧率。
- 实体按 Y 坐标排序绘制实现纵深遮挡;圆形/矩形/水域混合碰撞解算。
- 相机跟随 + 世界边界钳制;HiDPI 适配;粒子、浮字、雨幕、雾效、暗角等氛围层。
- 兼容桌面浏览器(Chrome/Edge/Firefox/Safari)与触屏设备。

## 文件

- `index.html` — 游戏本体(全部代码)
- `README.md` — 本说明
