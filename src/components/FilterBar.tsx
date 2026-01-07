'use client';

import { PapercutCategory } from '@/types/papercut';

type SortOption = 'votes' | 'newest' | 'oldest';

interface FilterBarProps {
  selectedCategory: PapercutCategory | 'all';
  onCategoryChange: (category: PapercutCategory | 'all') => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  totalCount: number;
}

const categories: { value: PapercutCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'bug', label: 'Bugs' },
  { value: 'feature', label: 'Features' },
  { value: 'improvement', label: 'Improvements' },
  { value: 'ux', label: 'UX' },
];

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'votes', label: 'Top voted' },
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
];

export function FilterBar({
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  totalCount,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
      <div className="flex items-center gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onCategoryChange(cat.value)}
            className={`px-3 py-1.5 text-sm rounded transition-colors ${
              selectedCategory === cat.value
                ? 'bg-accent/10 text-accent border border-accent/20'
                : 'text-muted hover:text-foreground hover:bg-surface-hover border border-transparent'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted">
          {totalCount} {totalCount === 1 ? 'item' : 'items'}
        </span>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="px-3 py-1.5 text-sm bg-background border border-border rounded text-foreground focus:outline-none focus:border-accent/50 transition-colors"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
