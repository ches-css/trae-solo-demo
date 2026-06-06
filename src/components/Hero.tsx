export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-tight">
          你好，我是 <span className="font-medium">张三</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          一名专注于创造优雅体验的设计师与开发者
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#projects" 
            className="px-8 py-3 bg-black text-white hover:bg-gray-800 transition-colors"
          >
            查看作品
          </a>
          <a 
            href="#contact" 
            className="px-8 py-3 border border-gray-300 hover:border-black transition-colors"
          >
            联系我
          </a>
        </div>
      </div>
    </section>
  );
}
