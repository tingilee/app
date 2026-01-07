export type PapercutCategory = 'bug' | 'feature' | 'improvement' | 'ux';

export interface Papercut {
  id: string;
  title: string;
  description: string;
  category: PapercutCategory;
  votes: number;
  createdAt: string;
  author: string;
}

export interface VoteRecord {
  papercutId: string;
  vote: 1 | -1;
}
