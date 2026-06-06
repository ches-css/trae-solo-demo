import { motion } from 'framer-motion';

type FilterType = 'all' | 'web' | 'ui' | 'personal';

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters: { id: FilterType; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'web', label: 'Web开发' },
  { id: 'ui', label: 'UI设计' },
  { id: 'personal', label: '个人项目' }
];

export default function FilterTabs({ activeFilter, onFilterChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {filters.map((filter) => (
        <motion.button
          key={filter.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onFilterChange(filter.id)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
            activeFilter === filter.id
              ? 'bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-[var(--color-bg-primary)] shadow-[0_0_20px_rgba(0,255,136,0.3)]'
              : 'bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] border border-[var(--color-border)]'
          }`}
        >
          {filter.label}
        </motion.button>
      ))}
    </div>
  );
}
