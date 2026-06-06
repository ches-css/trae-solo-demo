import { motion } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';
import ScrollIndicator from './ScrollIndicator';

const tags = ['前端开发', 'UI/UX设计', '创意编程'];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleCanvas />

      <div className="relative z-10 text-center px-6">
        <div className="mb-6">
          {tags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
              className="inline-block mx-2 mb-2 px-4 py-1.5 rounded-full text-sm font-medium glass text-accent-primary border border-accent-primary/30"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
        >
          <span className="text-[var(--color-text-primary)]">陈</span>
          <span className="text-[var(--color-accent-primary)]">明</span>
          <span className="text-[var(--color-text-primary)]">远</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-xl md:text-2xl text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-4"
        >
          创造美好的数字体验
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-[var(--color-text-muted)] max-w-xl mx-auto"
        >
          5年+前端开发经验，专注于构建优雅、高性能的 Web 应用
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="mt-10"
        >
          <a
            href="/portfolio"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[var(--color-accent-primary)] text-[var(--color-bg-primary)] font-semibold hover:shadow-[0_0_30px_rgba(0,255,136,0.4)] transition-shadow"
          >
            查看作品
          </a>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
