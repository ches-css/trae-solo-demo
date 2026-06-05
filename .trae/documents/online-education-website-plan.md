# 在线教育展示网站 - 开发计划

## 概述

开发一个在线教育展示网站，包含首页、课程列表页、讲师介绍页，支持中英文切换，有课程报名弹窗入口，风格简洁专业。

**技术栈**: Vue 3 + Vite + Vue Router + Tailwind CSS + vue-i18n

---

## 当前状态分析

- 工作区为空项目，仅有 `README.md`
- 需要从零搭建完整项目

---

## 项目结构

```
/workspace/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.js                    # 入口文件
│   ├── App.vue                    # 根组件
│   ├── router/
│   │   └── index.js               # 路由配置
│   ├── i18n/
│   │   ├── index.js               # i18n 配置
│   │   ├── zh.json                # 中文翻译
│   │   └── en.json                # 英文翻译
│   ├── components/
│   │   ├── Navbar.vue             # 导航栏（含语言切换）
│   │   ├── Footer.vue             # 页脚
│   │   ├── CourseCard.vue         # 课程卡片组件
│   │   ├── InstructorCard.vue     # 讲师卡片组件
│   │   └── EnrollmentModal.vue    # 报名弹窗组件
│   ├── views/
│   │   ├── Home.vue               # 首页
│   │   ├── Courses.vue            # 课程列表页
│   │   └── Instructors.vue        # 讲师介绍页
│   ├── data/
│   │   ├── courses.js             # 课程模拟数据
│   │   └── instructors.js         # 讲师模拟数据
│   └── assets/
│       └── (图片资源)
└── public/
    └── favicon.ico
```

---

## 实施步骤

### Step 1: 项目初始化

- 使用 `npm create vite@latest` 创建 Vue 3 项目
- 安装依赖：`vue-router`、`vue-i18n`、`tailwindcss`、`postcss`、`autoprefixer`
- 配置 Tailwind CSS（tailwind.config.js、postcss.config.js、引入指令）
- 配置 Vite（别名 @ 指向 src）

### Step 2: 路由与布局

- 创建 Vue Router 配置，定义三个页面路由：
  - `/` → Home
  - `/courses` → Courses
  - `/instructors` → Instructors
- 创建 App.vue 根组件，包含 Navbar + router-view + Footer 布局
- 创建 Navbar.vue：Logo、导航链接（首页/课程/讲师）、语言切换按钮
- 创建 Footer.vue：版权信息、联系方式

### Step 3: 国际化配置

- 创建 vue-i18n 实例，支持 zh/en 两种语言
- 编写 zh.json 和 en.json 翻译文件，覆盖所有页面文案
- 语言切换按钮点击后切换 locale 并持久化到 localStorage

### Step 4: 首页 Home.vue

- Hero 区域：大标题 + 副标题 + CTA 按钮（跳转课程页）
- 特色区域：3-4 个特色卡片（如：优质课程、专业讲师、灵活学习、证书认证）
- 热门课程预览：展示 3 个热门课程卡片，点击查看更多跳转课程列表
- 讲师预览：展示 3 位讲师卡片，点击查看更多跳转讲师页

### Step 5: 课程列表页 Courses.vue

- 页面标题 + 简介
- 课程分类筛选（全部/编程/设计/商业/语言等）
- 课程卡片网格布局，每个卡片包含：
  - 课程封面图
  - 课程标题
  - 讲师名称
  - 价格
  - "立即报名"按钮 → 打开报名弹窗
- 创建 CourseCard.vue 组件

### Step 6: 讲师介绍页 Instructors.vue

- 页面标题 + 简介
- 讲师卡片网格布局，每个卡片包含：
  - 讲师头像
  - 姓名/职称
  - 专业领域
  - 简介文字
  - 授课数量
- 创建 InstructorCard.vue 组件

### Step 7: 报名弹窗 EnrollmentModal.vue

- 弹窗组件，接收课程信息作为 prop
- 表单字段：姓名、邮箱、手机号、备注
- 表单验证（必填项、邮箱格式）
- 提交后显示成功提示
- 点击遮罩或关闭按钮关闭弹窗

### Step 8: 模拟数据

- 创建 courses.js：6-8 门课程数据（标题、描述、讲师、价格、分类、封面图URL）
- 创建 instructors.js：4-6 位讲师数据（姓名、职称、领域、简介、头像URL）
- 封面图和头像使用占位图服务

### Step 9: 样式优化与响应式

- 全局样式：配色方案（主色蓝/辅色橙）、字体、间距
- 响应式适配：移动端单列、平板双列、桌面三列
- 过渡动画：页面切换、弹窗出现/消失
- Hover 效果：卡片悬浮阴影、按钮变色

---

## 关键设计决策

| 决策项 | 选择 | 理由 |
|--------|------|------|
| 框架 | Vue 3 + Vite | 用户选择，开发体验好 |
| 样式 | Tailwind CSS | 用户选择，原子化CSS效率高 |
| 国际化 | vue-i18n | Vue 生态标准方案 |
| 报名方式 | 弹窗表单 | 用户选择，交互流畅 |
| 数据 | 本地模拟数据 | 纯前端展示，无需后端 |
| 图片 | 占位图服务 | 无需真实图片资源 |

---

## 验证步骤

1. `npm run dev` 启动开发服务器，确认页面正常加载
2. 验证三个页面路由切换正常
3. 验证中英文切换功能正常，所有文案正确切换
4. 验证课程报名弹窗打开/关闭/提交功能
5. 验证响应式布局在移动端/平板/桌面端表现正常
6. 验证课程分类筛选功能
7. `npm run build` 确认构建无错误
