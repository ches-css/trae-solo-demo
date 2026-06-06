export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="text-xl font-medium tracking-tight">
            Portfolio
          </a>
          <div className="flex items-center gap-8">
            <a href="#home" className="text-gray-600 hover:text-black transition-colors">
              首页
            </a>
            <a href="#projects" className="text-gray-600 hover:text-black transition-colors">
              项目
            </a>
            <a href="#about" className="text-gray-600 hover:text-black transition-colors">
              关于
            </a>
            <a href="#contact" className="text-gray-600 hover:text-black transition-colors">
              联系
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
