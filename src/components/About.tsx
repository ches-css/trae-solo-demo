const skills = [
  "React",
  "TypeScript",
  "UI/UX Design",
  "Figma",
  "Node.js",
  "Tailwind CSS",
  "Motion Design",
  "Prototyping"
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-light mb-16 text-center">
          关于我
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                我是一名热爱设计与开发的创意工作者，专注于创造有意义的数字体验。
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                在过去的几年里，我参与了多个行业的项目，从电商平台到企业级应用，
                始终追求简约、优雅且实用的设计理念。
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                我相信好的设计应该是隐形的，它能让用户专注于内容本身，
                而不是被多余的元素分散注意力。
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-8">技能与工具</h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div 
                    key={index} 
                    className="p-4 border border-gray-200 hover:border-black transition-colors"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
