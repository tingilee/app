'use client';

import { PapercutCategory } from '@/types/papercut';

interface CategoryBadgeProps {
  category: PapercutCategory;
}

const categoryConfig: Record<PapercutCategory, { label: string; className: string }> = {
  bug: {
    label: 'bug',
    className: 'bg-red-500/10 text-red-400 border-red-500/20',
  },
  feature: {
    label: 'feature',
    className: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  },
  improvement: {
    label: 'improvement',
    className: 'bg-green-500/10 text-green-400 border-green-500/20',
  },
  ux: {
    label: 'ux',
    className: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
};

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const config = categoryConfig[category];

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium border rounded ${config.className}`}
    >
      {config.label}
    </span>
  );
}
