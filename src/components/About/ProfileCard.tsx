import { motion } from 'framer-motion';

export default function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center md:flex-row gap-8"
    >
      <div className="relative">
        <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-[var(--color-accent-primary)] glow-primary">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 rounded-full border-2 border-[var(--color-accent-primary)] -z-10"
          style={{ transform: 'scale(1.15)' }}
        />
      </div>

      <div className="text-center md:text-left">
        <h2 className="font-display text-3xl font-bold mb-2">
          陈明远
        </h2>
        <p className="text-[var(--color-accent-primary)] font-medium mb-4">
          高级前端工程师
        </p>
        <p className="text-[var(--color-text-secondary)] max-w-md leading-relaxed">
          热爱技术，专注于构建优雅且高性能的 Web 应用。擅长 React、Vue 等前端框架，
          对 UI/UX 设计也有深入理解。相信好的产品源于对细节的极致追求。
        </p>

        <div className="flex gap-4 mt-6 justify-center md:justify-start">
          <a
            href="/contact"
            className="px-6 py-2 rounded-full bg-[var(--color-accent-primary)] text-[var(--color-bg-primary)] font-semibold hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] transition-shadow"
          >
            联系我
          </a>
          <a
            href="/portfolio"
            className="px-6 py-2 rounded-full border border-[var(--color-border)] text-[var(--color-text-primary)] font-semibold hover:border-[var(--color-accent-primary)] hover:text-[var(--color-accent-primary)] transition-colors"
          >
            查看作品
          </a>
        </div>
      </div>
    </motion.div>
  );
}
