# 像素风机甲对战游戏 - 技术架构文档

## 1. 技术选型

### 前端技术栈
- **渲染引擎**: 原生 HTML5 Canvas
- **游戏循环**: requestAnimationFrame
- **状态管理**: 纯JavaScript对象
- **架构模式**: 极简游戏架构（无外部依赖）

### 项目结构
```
mecha-battle/
├── index.html          # 游戏入口
├── css/
│   └── style.css       # UI样式
├── js/
│   ├── game.js         # 游戏主循环
│   ├── player.js       # 机甲类
│   ├── renderer.js     # 渲染器
│   ├── input.js        # 输入处理
│   └── constants.js    # 常量定义
└── assets/
    └── (内联SVG/Canvas绘制)
```

## 2. 核心模块设计

### 2.1 游戏状态机
```
STATES: MENU → READY → PLAYING → GAME_OVER
```

### 2.2 机甲类 (Player)
```javascript
属性:
- x, y: 位置坐标
- vx, vy: 速度向量
- health: 当前血量
- state: idle/walk/jump/attack/defend/hurt
- facing: left/right
- animFrame: 当前动画帧

方法:
- update(): 更新状态
- move(direction): 移动
- jump(): 跳跃
- attack(): 攻击
- defend(): 防御
- takeDamage(amount): 受伤
```

### 2.3 碰撞检测
- AABB矩形碰撞检测
- 攻击判定框与受击判定框分离

### 2.4 渲染流程
1. 清空画布
2. 绘制背景
3. 绘制地面
4. 绘制机甲（按y排序）
5. 绘制特效/粒子
6. 绘制UI（血条、状态）

## 3. 关键算法

### 3.1 像素渲染
- 关闭图像平滑 (ctx.imageSmoothingEnabled = false)
- 整数坐标绘制
- 固定分辨率缩放

### 3.2 动画系统
- 帧率独立动画 (deltaTime)
- 动画状态机切换

### 3.3 物理系统
- 简单重力模拟
- 地面碰撞检测
- 移动速度限制

## 4. 性能优化
- 使用离屏Canvas预渲染静态元素
- 对象池管理粒子效果
- 避免每帧创建新对象
