'use client';

interface VoteButtonsProps {
  votes: number;
  userVote: 1 | -1 | null;
  onVote: (vote: 1 | -1) => void;
}

export function VoteButtons({ votes, userVote, onVote }: VoteButtonsProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={() => onVote(1)}
        className={`p-1.5 rounded transition-colors ${
          userVote === 1
            ? 'text-accent bg-accent/10'
            : 'text-muted hover:text-foreground hover:bg-surface-hover'
        }`}
        aria-label="Upvote"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
      <span
        className={`text-sm font-medium tabular-nums min-w-[2ch] text-center ${
          votes > 0 ? 'text-accent' : votes < 0 ? 'text-error' : 'text-muted'
        }`}
      >
        {votes}
      </span>
      <button
        onClick={() => onVote(-1)}
        className={`p-1.5 rounded transition-colors ${
          userVote === -1
            ? 'text-error bg-error/10'
            : 'text-muted hover:text-foreground hover:bg-surface-hover'
        }`}
        aria-label="Downvote"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </button>
    </div>
  );
}
