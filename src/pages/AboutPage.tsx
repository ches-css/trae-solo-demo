import { motion } from 'framer-motion';
import ProfileCard from '../components/About/ProfileCard';
import SkillsCloud from '../components/About/SkillsCloud';
import Timeline from '../components/About/Timeline';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            关于我
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg max-w-2xl">
            探索我的背景、技能和经验
          </p>
        </motion.div>

        <section className="mb-20">
          <ProfileCard />
        </section>

        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="font-display text-3xl font-bold mb-2">技能与专长</h2>
            <p className="text-[var(--color-text-secondary)]">
              多年的学习和实践让我掌握了以下技能
            </p>
          </motion.div>
          <SkillsCloud />
        </section>

        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="font-display text-3xl font-bold mb-2">工作经历</h2>
            <p className="text-[var(--color-text-secondary)]">
              过去的经验塑造了现在的我
            </p>
          </motion.div>
          <Timeline />
        </section>
      </div>
    </div>
  );
}
