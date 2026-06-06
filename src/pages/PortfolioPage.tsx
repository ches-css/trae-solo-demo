import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import FilterTabs from '../components/Portfolio/FilterTabs';
import ProjectGrid from '../components/Portfolio/ProjectGrid';
import ProjectModal from '../components/Portfolio/ProjectModal';
import { projects, type Project } from '../data/projects';

type FilterType = 'all' | 'web' | 'ui' | 'personal';

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            我的作品
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg max-w-2xl mx-auto">
            这里展示了我在 Web 开发、UI 设计和个人项目中的一些作品
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <FilterTabs activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </motion.div>

        <ProjectGrid
          projects={filteredProjects}
          onProjectClick={setSelectedProject}
        />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
