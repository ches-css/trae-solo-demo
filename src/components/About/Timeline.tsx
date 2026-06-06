import { motion } from 'framer-motion';
import { experiences } from '../../data/projects';
import { Briefcase } from 'lucide-react';

export default function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[var(--color-border)] md:-translate-x-px" />

      {experiences.map((exp, index) => (
        <motion.div
          key={exp.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className={`relative mb-12 ${
            index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto md:text-left'
          }`}
          style={{ maxWidth: 'calc(50% - 2rem)' }}
        >
          <div
            className={`absolute top-0 w-4 h-4 rounded-full border-2 border-[var(--color-accent-primary)] bg-[var(--color-bg-primary)] ${
              index % 2 === 0 ? 'md:-right-2 md:left-auto left-0' : 'md:-left-2 right-auto left-0'
            }`}
            style={{ transform: 'translateX(-50%)' }}
          >
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 rounded-full bg-[var(--color-accent-primary)]"
              style={{ transform: 'scale(2)', transformOrigin: 'center' }}
            />
          </div>

          <div className={`ml-8 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
            <div className="flex items-center gap-2 mb-2 md:justify-end">
              <Briefcase size={16} className="text-[var(--color-accent-primary)]" />
              <span className="text-sm text-[var(--color-accent-primary)]">{exp.period}</span>
            </div>
            <h3 className="font-display text-xl font-semibold mb-1">{exp.title}</h3>
            <p className="text-[var(--color-accent-secondary)] font-medium mb-2">{exp.company}</p>
            <p className="text-[var(--color-text-secondary)] text-sm">{exp.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
