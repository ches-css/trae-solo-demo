# EduPro 在线教育网站 - Code Wiki

## 项目概述

EduPro 是一个基于 Vue 3 + Vite + Tailwind CSS 构建的现代化在线教育展示网站，提供课程展示、讲师介绍和课程报名功能，支持中英文双语切换。

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue | ^3.4.0 | 前端框架（组合式 API） |
| Vue Router | ^4.3.0 | 路由管理 |
| Vue I18n | ^9.14.0 | 国际化（中英双语） |
| Vite | ^5.4.0 | 构建工具 |
| Tailwind CSS | ^3.4.0 | 样式框架 |
| PostCSS | ^8.4.0 | CSS 转换 |
| Autoprefixer | ^10.4.0 | CSS 自动前缀 |

## 项目结构

```
/workspace/
├── .github/workflows/deploy.yml  # GitHub Actions 部署配置
├── .trae/documents/              # Trae 文档
├── dist/                         # 构建输出目录
├── public/                       # 公共资源
├── src/
│   ├── assets/main.css           # 主样式文件
│   ├── components/               # Vue 组件
│   │   ├── CourseCard.vue        # 课程卡片组件
│   │   ├── EnrollmentModal.vue   # 报名弹窗组件
│   │   ├── Footer.vue            # 页脚组件
│   │   ├── InstructorCard.vue    # 讲师卡片组件
│   │   └── Navbar.vue            # 导航栏组件
│   ├── composables/useEnrollment.js  # 报名状态管理
│   ├── data/                     # 静态数据
│   │   ├── courses.js            # 课程数据
│   │   └── instructors.js        # 讲师数据
│   ├── i18n/                     # 国际化配置
│   │   ├── index.js              # i18n 入口
│   │   ├── zh.json               # 中文翻译
│   │   └── en.json               # 英文翻译
│   ├── router/index.js           # 路由配置
│   ├── views/                    # 页面组件
│   │   ├── Courses.vue           # 课程列表页
│   │   ├── Home.vue              # 首页
│   │   └── Instructors.vue       # 讲师列表页
│   ├── App.vue                   # 根组件
│   └── main.js                   # 应用入口
├── index.html                    # HTML 入口
├── package.json                  # 依赖配置
├── tailwind.config.js            # Tailwind 配置
└── vite.config.js                # Vite 配置
```

## 核心功能模块

### 1. 路由管理（src/router/index.js）

**职责**：管理页面路由，配置三个主要页面的导航。

**关键配置**：
- 使用 Vue Router 的 Hash 模式
- 路由配置：
  - `/` → Home 首页
  - `/courses` → Courses 课程列表页
  - `/instructors` → Instructors 讲师列表页
- 每次路由切换时自动滚动到顶部

### 2. 国际化（src/i18n/）

**职责**：支持中英文双语切换。

**关键实现**：
- 使用 Vue I18n 的 Composition API 模式
- 语言配置从 localStorage 读取，默认中文
- 翻译文件：zh.json（中文）、en.json（英文）
- 包含 nav（导航）、home（首页）、courses（课程）、instructors（讲师）、enrollment（报名）、footer（页脚）六个模块的翻译

### 3. 报名状态管理（src/composables/useEnrollment.js）

**职责**：管理报名弹窗的显示状态和当前选择的课程。

**核心函数**：
- `open(course)`：打开报名弹窗并设置当前课程
- `close()`：关闭报名弹窗并清空当前课程

**响应式状态**：
- `visible`：控制弹窗显示/隐藏
- `course`：存储当前要报名的课程对象

### 4. 数据管理（src/data/）

**courses.js**：课程数据
- 包含 9 门课程，分为 4 个分类（programming、design、business、language）
- 每个课程包含 id、多语言标题/描述、讲师、价格、分类、图片、热门标记
- 图片使用 Trae AI 生成的图片 API

**instructors.js**：讲师数据
- 包含 6 位讲师
- 每个讲师包含 id、多语言姓名/职位/专长/简介、头像、课程数量

## 主要组件详解

### Navbar.vue（导航栏）

**功能**：
- 响应式导航栏（桌面端/移动端适配）
- 语言切换按钮（中/英文切换）
- 支持路由高亮

**关键实现**：
- 使用 `mobileOpen` 状态控制移动端菜单展开/收起
- `toggleLocale()` 函数实现语言切换，并将选择保存到 localStorage

### CourseCard.vue（课程卡片）

**功能**：展示课程信息，包括图片、标题、讲师、价格和报名按钮。

**Props**：
- `course`：课程对象（必需）

**Emits**：
- `enroll`：点击报名按钮时触发，传递当前课程对象

### InstructorCard.vue（讲师卡片）

**功能**：展示讲师信息，包括头像、姓名、职位、专长、简介和课程数量。

**Props**：
- `instructor`：讲师对象（必需）

### EnrollmentModal.vue（报名弹窗）

**功能**：课程报名表单。

**核心特性**：
- 使用 Teleport 组件将弹窗挂载到 body 根元素
- 表单验证（姓名、邮箱、手机号必填，邮箱格式验证）
- 提交后显示成功状态
- 使用 Transition 组件实现平滑的显示/隐藏动画

### Footer.vue（页脚）

**功能**：显示网站介绍、快速链接和联系信息。

## 页面组件详解

### Home.vue（首页）

**主要内容**：
1. Hero 区域：网站标语和浏览课程按钮
2. Features 区域：展示平台特色（4个特性）
3. Hot Courses 区域：展示热门课程（hot=true 的课程）
4. Top Instructors 区域：展示前3位讲师

### Courses.vue（课程列表页）

**主要功能**：
- 课程分类筛选（全部/编程/设计/商业/语言）
- 课程网格展示
- 空状态提示

**核心逻辑**：
- `activeCategory` 响应式状态存储当前选择的分类
- `filteredCourses` 计算属性根据分类筛选课程

### Instructors.vue（讲师列表页）

**主要内容**：展示所有讲师的网格列表。

## 样式与设计

### Tailwind 自定义主题

在 tailwind.config.js 中定义了自定义颜色：

```javascript
colors: {
  primary: { 50-900 }, // 蓝色系主色
  accent: { 50-900 }   // 橙色系强调色
}
```

### 响应式设计

使用 Tailwind 的响应式前缀（sm:, md:, lg:）实现：
- 导航栏在桌面端显示完整菜单，移动端显示汉堡菜单
- 网格布局在不同屏幕尺寸下自动调整列数
- 字体大小、间距等随屏幕尺寸自适应

## 项目运行与构建

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```
启动本地开发服务器，默认访问地址：http://localhost:5173/

### 生产构建
```bash
npm run build
```
构建输出到 dist/ 目录

### 预览构建
```bash
npm run preview
```
预览生产构建结果

## 部署配置

项目使用 GitHub Actions 进行自动部署，配置在 .github/workflows/deploy.yml。

## 核心文件速查

| 文件 | 说明 |
|------|------|
| [src/main.js](file:///workspace/src/main.js) | 应用入口，初始化 Vue、Router、I18n |
| [src/App.vue](file:///workspace/src/App.vue) | 根组件，包含 Navbar、路由视图、Footer、EnrollmentModal |
| [src/router/index.js](file:///workspace/src/router/index.js) | 路由配置 |
| [src/composables/useEnrollment.js](file:///workspace/src/composables/useEnrollment.js) | 报名状态管理 |
| [src/data/courses.js](file:///workspace/src/data/courses.js) | 课程数据 |
| [src/data/instructors.js](file:///workspace/src/data/instructors.js) | 讲师数据 |
| [vite.config.js](file:///workspace/vite.config.js) | Vite 配置，包括路径别名 @ |
