interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "电商平台设计",
    description: "为品牌设计的全新电商体验，注重简约与功能性的平衡。",
    tags: ["UI/UX", "Web Design"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    link: "#"
  },
  {
    id: 2,
    title: "移动应用开发",
    description: "跨平台移动应用，提供流畅的用户体验和强大的功能。",
    tags: ["React Native", "Mobile"],
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
    link: "#"
  },
  {
    id: 3,
    title: "品牌视觉设计",
    description: "完整的品牌识别系统，从标志到整体视觉语言的设计。",
    tags: ["Branding", "Identity"],
    imageUrl: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop",
    link: "#"
  },
  {
    id: 4,
    title: "数据可视化平台",
    description: "将复杂数据转化为直观美观的可视化界面。",
    tags: ["Data Visualization", "Frontend"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    link: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-light mb-16 text-center">
          精选项目
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group cursor-pointer"
            >
              <div className="overflow-hidden mb-6">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-medium mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 text-sm bg-white border border-gray-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
