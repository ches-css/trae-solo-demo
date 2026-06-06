import { motion } from 'framer-motion';
import { skills } from '../../data/projects';

export default function SkillsCloud() {
  const frontendSkills = skills.filter((s) => s.category === 'frontend');
  const designSkills = skills.filter((s) => s.category === 'design');
  const toolSkills = skills.filter((s) => s.category === 'tools');

  const getLevelColor = (level: number) => {
    if (level >= 85) return 'from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)]';
    if (level >= 70) return 'from-[var(--color-accent-secondary)] to-[var(--color-accent-tertiary)]';
    return 'from-[var(--color-text-muted)] to-[var(--color-text-secondary)]';
  };

  const SkillBar = ({ skill }: { skill: typeof skills[0] }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="mb-4"
    >
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-[var(--color-text-primary)]">
          {skill.name}
        </span>
        <span className="text-sm text-[var(--color-text-secondary)]">
          {skill.level}%
        </span>
      </div>
      <div className="h-2 bg-[var(--color-bg-secondary)] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${getLevelColor(skill.level)}`}
        />
      </div>
    </motion.div>
  );

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div>
        <h3 className="text-lg font-display font-semibold mb-4 text-[var(--color-accent-primary)]">
          前端技术
        </h3>
        {frontendSkills.map((skill) => (
          <SkillBar key={skill.name} skill={skill} />
        ))}
      </div>
      <div>
        <h3 className="text-lg font-display font-semibold mb-4 text-[var(--color-accent-secondary)]">
          设计能力
        </h3>
        {designSkills.map((skill) => (
          <SkillBar key={skill.name} skill={skill} />
        ))}
      </div>
      <div>
        <h3 className="text-lg font-display font-semibold mb-4 text-[var(--color-accent-tertiary)]">
          工具与流程
        </h3>
        {toolSkills.map((skill) => (
          <SkillBar key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  );
}
