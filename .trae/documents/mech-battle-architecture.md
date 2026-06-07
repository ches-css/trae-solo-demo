## 1. Architecture Design
采用纯前端架构，使用 Canvas 进行游戏渲染，无需后端服务。

```mermaid
flowchart LR
    A[用户界面层] -->|事件触发| B[游戏逻辑层]
    B -->|渲染请求| C[Canvas渲染层]
    B -->|状态更新| A
```

## 2. Technology Description
- **Frontend**: 原生 HTML5 + JavaScript + Canvas
- **Initialization Tool**: 无需框架，直接使用原生技术
- **Backend**: 无
- **Database**: 无
- **核心库**: 无额外依赖

## 3. 文件结构
```
/workspace/
├── game/
│   ├── index.html          # 游戏入口页面
│   ├── css/
│   │   └── style.css       # 样式文件
│   └── js/
│       ├── game.js         # 游戏主逻辑
│       ├── mech.js         # 机甲类
│       ├── input.js        # 输入控制
│       └── render.js       # 渲染系统
```

## 4. 核心类设计

### 4.1 Mech 类
```javascript
class Mech {
  constructor(x, y, playerId) {
    this.x = x;
    this.y = y;
    this.width = 64;
    this.height = 80;
    this.playerId = playerId;
    this.health = 100;
    this.maxHealth = 100;
    this.speed = 3;
    this.isAttacking = false;
    this.isDefending = false;
    this.attackCooldown = 0;
    this.direction = playerId === 1 ? 1 : -1;
    this.animationFrame = 0;
    this.state = 'idle'; // idle, move, attack, defend, hit
  }

  move(direction) { /* 移动逻辑 */ }
  attack() { /* 攻击逻辑 */ }
  defend(isDefending) { /* 防御逻辑 */ }
  takeDamage(amount) { /* 受伤逻辑 */ }
  update() { /* 更新状态 */ }
  render(ctx) { /* 渲染 */ }
}
```

### 4.2 Game 类
```javascript
class Game {
  constructor() {
    this.state = 'start'; // start, select, battle, end
    this.mechs = [];
    this.keys = {};
    this.particles = [];
    this.winner = null;
  }

  init() { /* 初始化游戏 */ }
  startBattle() { /* 开始战斗 */ }
  update() { /* 更新游戏状态 */ }
  render() { /* 渲染游戏 */ }
  checkCollision() { /* 碰撞检测 */ }
  checkWinner() { /* 判定胜负 */ }
}
```

## 5. 输入控制
- **玩家1 (左侧)**: 
  - A/D 键：左右移动
  - W 键：攻击
  - S 键：防御
- **玩家2 (右侧)**: 
  - ←/→ 箭头键：左右移动
  - ↑ 箭头键：攻击
  - ↓ 箭头键：防御
- 同时支持触摸控制按钮

## 6. 像素绘制方案
使用 Canvas 的像素化绘制方式，关闭抗锯齿，采用像素风格的颜色配色：
- 深青色：#0a192f
- 青绿色：#64ffda
- 红色：#ff6b6b
- 橙色：#ffa94d
- 灰色：#8892b0
