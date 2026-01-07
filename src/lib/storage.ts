import { Papercut } from '@/types/papercut';

const PAPERCUTS_KEY = 'papercuts';
const VOTES_KEY = 'user_votes';

// Default papercuts to seed the app
const defaultPapercuts: Papercut[] = [
  {
    id: '1',
    title: 'Add keyboard shortcuts for common actions',
    description: 'Allow users to navigate and perform actions using keyboard shortcuts like Ctrl+K for search, Ctrl+N for new item.',
    category: 'feature',
    votes: 42,
    createdAt: '2024-01-15T10:00:00Z',
    author: 'alex',
  },
  {
    id: '2',
    title: 'Fix flickering on dark mode toggle',
    description: 'When switching between light and dark mode, there is a brief flash of the opposite theme before settling.',
    category: 'bug',
    votes: 38,
    createdAt: '2024-01-14T15:30:00Z',
    author: 'sam',
  },
  {
    id: '3',
    title: 'Improve loading states with skeleton screens',
    description: 'Replace spinning loaders with skeleton screens that match the layout of the content being loaded.',
    category: 'ux',
    votes: 31,
    createdAt: '2024-01-13T09:15:00Z',
    author: 'jordan',
  },
  {
    id: '4',
    title: 'Add syntax highlighting for code blocks',
    description: 'Code snippets should have proper syntax highlighting based on the detected or specified language.',
    category: 'feature',
    votes: 28,
    createdAt: '2024-01-12T14:45:00Z',
    author: 'taylor',
  },
  {
    id: '5',
    title: 'Reduce bundle size by 30%',
    description: 'Audit and optimize dependencies, implement code splitting, and lazy load non-critical components.',
    category: 'improvement',
    votes: 25,
    createdAt: '2024-01-11T11:20:00Z',
    author: 'casey',
  },
  {
    id: '6',
    title: 'Fix tooltip positioning on scroll',
    description: 'Tooltips sometimes appear in wrong positions when the page is scrolled. They should reposition correctly.',
    category: 'bug',
    votes: 22,
    createdAt: '2024-01-10T16:00:00Z',
    author: 'morgan',
  },
  {
    id: '7',
    title: 'Add command palette (Cmd+K)',
    description: 'Implement a command palette for quick access to all features and navigation, similar to VS Code or Linear.',
    category: 'feature',
    votes: 45,
    createdAt: '2024-01-09T08:30:00Z',
    author: 'riley',
  },
  {
    id: '8',
    title: 'Improve error messages with actionable suggestions',
    description: 'Error messages should not just describe the problem but also suggest how to fix it.',
    category: 'ux',
    votes: 19,
    createdAt: '2024-01-08T13:10:00Z',
    author: 'jamie',
  },
];

export function getPapercuts(): Papercut[] {
  if (typeof window === 'undefined') return defaultPapercuts;

  const stored = localStorage.getItem(PAPERCUTS_KEY);
  if (!stored) {
    localStorage.setItem(PAPERCUTS_KEY, JSON.stringify(defaultPapercuts));
    return defaultPapercuts;
  }
  return JSON.parse(stored);
}

export function savePapercuts(papercuts: Papercut[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PAPERCUTS_KEY, JSON.stringify(papercuts));
}

export function getUserVotes(): Record<string, 1 | -1> {
  if (typeof window === 'undefined') return {};

  const stored = localStorage.getItem(VOTES_KEY);
  if (!stored) return {};
  return JSON.parse(stored);
}

export function saveUserVotes(votes: Record<string, 1 | -1>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
