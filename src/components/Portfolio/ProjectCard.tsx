import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { Project } from '../../data/projects';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-border)]">
        <div className="aspect-video overflow-hidden">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)] via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-300" />
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded ${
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
            <ExternalLink size={16} className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-primary)] transition-colors" />
          </div>

          <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-[var(--color-accent-primary)] transition-colors">
            {project.title}
          </h3>

          <p className="text-[var(--color-text-secondary)] text-sm line-clamp-2">
            {project.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
