export interface Project {
  id: string;
  title: string;
  category: 'web' | 'ui' | 'personal';
  thumbnail: string;
  images: string[];
  description: string;
  techStack: string[];
  link: string;
  date: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: '电商后台管理系统',
    category: 'web',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80'
    ],
    description: '一个完整的电商后台管理系统，包含商品管理、订单处理、数据分析等核心功能模块。采用响应式设计，支持多端访问。',
    techStack: ['React', 'TypeScript', 'Ant Design', 'ECharts'],
    link: 'https://example.com/ecommerce-admin',
    date: '2024-03'
  },
  {
    id: '2',
    title: '音乐播放器 App',
    category: 'ui',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80'
    ],
    description: '现代感十足的音乐播放器界面设计，深色主题配合霓虹光效，打造沉浸式音乐体验。',
    techStack: ['Figma', 'Protopie'],
    link: 'https://dribbble.com/shots/12345678',
    date: '2024-02'
  },
  {
    id: '3',
    title: 'AI 写作助手',
    category: 'personal',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80'
    ],
    description: '基于大语言模型的写作辅助工具，支持文章续写、标题生成、语法检查等功能。',
    techStack: ['Next.js', 'OpenAI API', 'TailwindCSS', 'Prisma'],
    link: 'https://github.com/username/ai-writer',
    date: '2024-01'
  },
  {
    id: '4',
    title: '企业官网',
    category: 'web',
    thumbnail: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&q=80'
    ],
    description: '科技公司官网，展示公司产品与解决方案。采用微交互设计，提升用户体验。',
    techStack: ['Vue 3', 'Nuxt', 'GSAP', 'Three.js'],
    link: 'https://example.com/corp-site',
    date: '2023-12'
  },
  {
    id: '5',
    title: '健身 App UI',
    category: 'ui',
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80'
    ],
    description: '健身追踪应用界面设计，包含训练计划、进度统计、饮食记录等功能模块。',
    techStack: ['Figma', 'After Effects'],
    link: 'https://dribbble.com/shots/87654321',
    date: '2023-11'
  },
  {
    id: '6',
    title: '即时通讯应用',
    category: 'web',
    thumbnail: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=1200&q=80'
    ],
    description: '实时聊天应用，支持文字、表情、图片、文件等多种消息类型。',
    techStack: ['React', 'Socket.io', 'Express', 'MongoDB'],
    link: 'https://github.com/username/chat-app',
    date: '2023-10'
  }
];

export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'design' | 'tools';
}

export const skills: Skill[] = [
  { name: 'React', level: 90, category: 'frontend' },
  { name: 'TypeScript', level: 85, category: 'frontend' },
  { name: 'Vue', level: 80, category: 'frontend' },
  { name: 'Node.js', level: 75, category: 'frontend' },
  { name: 'TailwindCSS', level: 90, category: 'frontend' },
  { name: 'Next.js', level: 80, category: 'frontend' },
  { name: 'Figma', level: 85, category: 'design' },
  { name: 'UI/UX Design', level: 80, category: 'design' },
  { name: 'Motion Design', level: 70, category: 'design' },
  { name: 'Git', level: 90, category: 'tools' },
  { name: 'Docker', level: 70, category: 'tools' },
  { name: 'CI/CD', level: 75, category: 'tools' }
];

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    id: '1',
    title: '高级前端工程师',
    company: '某科技公司',
    period: '2022 - 至今',
    description: '负责公司核心产品的前端架构设计与开发，带领前端团队完成多个重要项目的交付。'
  },
  {
    id: '2',
    title: '前端开发工程师',
    company: '某互联网公司',
    period: '2020 - 2022',
    description: '参与电商平台的前端开发，负责用户界面设计与实现，优化页面性能。'
  },
  {
    id: '3',
    title: 'UI/UX 设计师',
    company: '某设计工作室',
    period: '2018 - 2020',
    description: '为客户设计移动应用和网站界面，参与产品交互设计。'
  }
];
