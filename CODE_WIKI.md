# EduPro 在线教育网站 - Code Wiki

## 目录
- [项目概述](#项目概述)
- [技术栈](#技术栈)
- [项目架构](#项目架构)
- [核心模块](#核心模块)
- [关键组件](#关键组件)
- [数据结构](#数据结构)
- [依赖关系](#依赖关系)
- [项目运行](#项目运行)
- [部署说明](#部署说明)

---

## 项目概述

EduPro 是一个现代化的在线教育展示网站，使用 Vue 3 构建，提供课程浏览、讲师展示和课程报名功能。

### 核心特性
- 🎓 课程浏览与分类筛选
- 👨‍🏫 讲师团队展示
- 📝 课程报名表单
- 🌐 中英文双语支持 (i18n)
- 📱 响应式设计
- 🎨 现代化 UI (Tailwind CSS)

---

## 技术栈

| 分类 | 技术 | 版本 |
|------|------|------|
| 核心框架 | Vue | ^3.4.0 |
| 路由 | Vue Router | ^4.3.0 |
| 国际化 | Vue I18n | ^9.14.0 |
| 构建工具 | Vite | ^5.4.0 |
| CSS 框架 | Tailwind CSS | ^3.4.0 |
| 构建后处理 | PostCSS, Autoprefixer | ^8.4.0, ^10.4.0 |

---

## 项目架构

### 目录结构
```
/workspace
├── src/
│   ├── assets/           # 静态资源
│   │   └── main.css      # 主样式文件
│   ├── components/       # 可复用组件
│   │   ├── Navbar.vue    # 导航栏
│   │   ├── Footer.vue    # 页脚
│   │   ├── CourseCard.vue    # 课程卡片
│   │   ├── InstructorCard.vue# 讲师卡片
│   │   └── EnrollmentModal.vue # 报名弹窗
│   ├── composables/      # 组合式函数
│   │   └── useEnrollment.js   # 报名状态管理
│   ├── data/             # 静态数据
│   │   ├── courses.js    # 课程数据
│   │   └── instructors.js# 讲师数据
│   ├── i18n/             # 国际化配置
│   │   ├── index.js      # i18n 初始化
│   │   ├── zh.json       # 中文翻译
│   │   └── en.json       # 英文翻译
│   ├── router/           # 路由配置
│   │   └── index.js      # 路由定义
│   ├── views/            # 页面视图
│   │   ├── Home.vue      # 首页
│   │   ├── Courses.vue   # 课程页
│   │   └── Instructors.vue # 讲师页
│   ├── App.vue           # 根组件
│   └── main.js           # 应用入口
├── public/               # 公共资源
├── dist/                 # 构建产物
├── vite.config.js        # Vite 配置
├── tailwind.config.js    # Tailwind 配置
├── postcss.config.js     # PostCSS 配置
├── package.json          # 项目依赖
└── index.html            # HTML 入口
```

---

## 核心模块

### 1. 路由模块 [router/index.js](file:///workspace/src/router/index.js)

路由管理，使用 Hash 模式。

**路由表：**
| 路径 | 名称 | 组件 | 说明 |
|------|------|------|------|
| / | Home | Home.vue | 首页 |
| /courses | Courses | Courses.vue | 课程列表页 |
| /instructors | Instructors | Instructors.vue | 讲师列表页 |

### 2. 国际化模块 [i18n/index.js](file:///workspace/src/i18n/index.js)

多语言支持，提供中文(zh)和英文(en)两种语言。

**功能：**
- 语言切换
- 本地存储语言偏好
- 支持 Vue 3 Composition API

**配置：**
```javascript
locale: localStorage.getItem('locale') || 'zh'
fallbackLocale: 'zh'
```

### 3. 状态管理 [composables/useEnrollment.js](file:///workspace/src/composables/useEnrollment.js)

报名功能的响应式状态管理。

**API：**
- `enrollmentStore.visible` - 弹窗可见性
- `enrollmentStore.course` - 当前选中的课程
- `enrollmentStore.open(course)` - 打开弹窗
- `enrollmentStore.close()` - 关闭弹窗

---

## 关键组件

### 1. 根组件 [App.vue](file:///workspace/src/App.vue)

应用的根容器，包含：
- 导航栏
- 主内容区域（路由视图）
- 页脚
- 报名弹窗

### 2. 导航栏 [Navbar.vue](file:///workspace/src/components/Navbar.vue)

**功能：**
- Logo 和品牌展示
- 导航链接
- 语言切换按钮
- 移动端响应式菜单

**关键方法：**
- `toggleLocale()` - 切换中英文

### 3. 课程卡片 [CourseCard.vue](file:///workspace/src/components/CourseCard.vue)

展示单个课程信息。

**Props：**
| 属性 | 类型 | 必填 | 说明 |
|------|------|------|------|
| course | Object | 是 | 课程对象 |

**Events：**
| 事件 | 参数 | 说明 |
|------|------|------|
| enroll | course | 点击报名按钮触发 |

### 4. 讲师卡片 [InstructorCard.vue](file:///workspace/src/components/InstructorCard.vue)

展示单个讲师信息。

**Props：**
| 属性 | 类型 | 必填 | 说明 |
|------|------|------|------|
| instructor | Object | 是 | 讲师对象 |

### 5. 报名弹窗 [EnrollmentModal.vue](file:///workspace/src/components/EnrollmentModal.vue)

课程报名表单。

**功能：**
- 表单验证
- 提交反馈
- 平滑过渡动画

**表单字段：**
- 姓名（必填）
- 邮箱（必填，格式验证）
- 手机号（必填）
- 备注（可选）

### 6. 页面视图

#### 首页 [Home.vue](file:///workspace/src/views/Home.vue)
- Hero 区域
- 特色功能介绍
- 热门课程展示
- 优秀讲师展示

#### 课程页 [Courses.vue](file:///workspace/src/views/Courses.vue)
- 课程分类筛选
- 课程网格展示
- 空状态处理

#### 讲师页 [Instructors.vue](file:///workspace/src/views/Instructors.vue)
- 讲师网格展示

---

## 数据结构

### 课程对象 [courses.js](file:///workspace/src/data/courses.js)

```javascript
{
  id: number,
  title: { zh: string, en: string },
  description: { zh: string, en: string },
  instructor: { zh: string, en: string },
  price: number,
  category: 'programming' | 'design' | 'business' | 'language',
  image: string,
  hot: boolean
}
```

### 讲师对象 [instructors.js](file:///workspace/src/data/instructors.js)

```javascript
{
  id: number,
  name: { zh: string, en: string },
  title: { zh: string, en: string },
  specialty: { zh: string, en: string },
  bio: { zh: string, en: string },
  avatar: string,
  coursesCount: number
}
```

---

## 依赖关系

### 依赖关系图

```
main.js
├── App.vue
│   ├── Navbar.vue
│   │   └── vue-i18n
│   ├── Footer.vue
│   │   └── vue-i18n
│   └── router-view
│       ├── Home.vue
│       │   ├── CourseCard.vue
│       │   ├── InstructorCard.vue
│       │   ├── useEnrollment
│       │   └── vue-i18n
│       ├── Courses.vue
│       │   ├── CourseCard.vue
│       │   ├── useEnrollment
│       │   └── vue-i18n
│       └── Instructors.vue
│           └── InstructorCard.vue
├── router
├── vue-i18n
└── main.css
```

---

## 项目运行

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览构建
```bash
npm run preview
```

---

## 部署说明

### 部署配置

项目部署到 GitHub Pages，配置见 [.github/workflows/deploy.yml](file:///workspace/.github/workflows/deploy.yml)。

### Vite 配置 [vite.config.js](file:///workspace/vite.config.js)

**关键配置：**
- `base: '/trae-solo-demo/'` - 部署路径
- `alias: { '@': '/src' }` - 路径别名

### Tailwind 配置 [tailwind.config.js](file:///workspace/tailwind.config.js)

**主题扩展：**
- 主色调 `primary` (蓝色系)
- 强调色 `accent` (橙色系)

---

## 开发指南

### 添加新语言

1. 在 `src/i18n/` 目录下创建新的语言文件（如 `ja.json`）
2. 在 `src/i18n/index.js` 中引入并添加到 `messages`
3. 在 `Navbar.vue` 中更新语言切换逻辑

### 添加新课程

编辑 `src/data/courses.js`，按照课程对象结构添加新数据。

### 添加新页面

1. 在 `src/views/` 创建新页面组件
2. 在 `src/router/index.js` 添加路由
3. 在 `Navbar.vue` 添加导航链接

---

## 注意事项

1. **路径别名**：使用 `@` 作为 `src` 目录的别名
2. **国际化**：所有文本内容应通过 `t()` 函数获取
3. **响应式**：使用 Tailwind 响应式类确保多设备适配
4. **数据安全**：静态数据存放在 `src/data/` 目录，便于维护

---

*文档最后更新：2026-06-05*
