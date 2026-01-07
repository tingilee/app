'use client';

import { Papercut } from '@/types/papercut';
import { CategoryBadge } from './CategoryBadge';
import { VoteButtons } from './VoteButtons';

interface PapercutCardProps {
  papercut: Papercut;
  rank: number;
  userVote: 1 | -1 | null;
  onVote: (papercutId: string, vote: 1 | -1) => void;
}

export function PapercutCard({ papercut, rank, userVote, onVote }: PapercutCardProps) {
  const formattedDate = new Date(papercut.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="flex gap-4 p-4 bg-surface border border-border rounded-lg hover:border-border/80 transition-colors group">
      <div className="flex items-start gap-3">
        <span className="text-muted text-sm font-medium w-6 text-right tabular-nums">
          {rank}.
        </span>
        <VoteButtons
          votes={papercut.votes}
          userVote={userVote}
          onVote={(vote) => onVote(papercut.id, vote)}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-foreground font-medium leading-snug">
            {papercut.title}
          </h3>
          <CategoryBadge category={papercut.category} />
        </div>
        <p className="mt-1.5 text-sm text-muted leading-relaxed line-clamp-2">
          {papercut.description}
        </p>
        <div className="mt-2 flex items-center gap-3 text-xs text-muted">
          <span className="text-accent/80">@{papercut.author}</span>
          <span className="opacity-50">·</span>
          <span>{formattedDate}</span>
        </div>
      </div>
    </div>
  );
}
