import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Calendar } from 'lucide-react';
import type { Project } from '../../data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-[var(--color-bg-primary)]/90 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25 }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-border)]"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-border)] transition-colors"
          >
            <X size={20} />
          </button>

          <div className="aspect-video overflow-hidden rounded-t-2xl">
            <img
              src={project.images[0]}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8">
            <div className="flex items-center gap-4 mb-4">
              <span
                className={`text-xs font-medium px-3 py-1 rounded-full ${
                  project.category === 'web'
                    ? 'bg-[var(--color-accent-primary)]/20 text-[var(--color-accent-primary)]'
                    : project.category === 'ui'
                    ? 'bg-[var(--color-accent-secondary)]/20 text-[var(--color-accent-secondary)]'
                    : 'bg-[var(--color-accent-tertiary)]/20 text-[var(--color-accent-tertiary)]'
                }`}
              >
                {project.category === 'web'
                  ? 'Web开发'
                  : project.category === 'ui'
                  ? 'UI设计'
                  : '个人项目'}
              </span>
              <span className="flex items-center gap-1 text-sm text-[var(--color-text-muted)]">
                <Calendar size={14} />
                {project.date}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold mb-4">{project.title}</h2>
            <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">
              {project.description}
            </p>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[var(--color-text-muted)] mb-3 uppercase tracking-wider">
                技术栈
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-sm bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-accent-primary)] text-[var(--color-bg-primary)] font-semibold hover:shadow-[0_0_30px_rgba(0,255,136,0.4)] transition-shadow"
            >
              <ExternalLink size={18} />
              查看项目
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
