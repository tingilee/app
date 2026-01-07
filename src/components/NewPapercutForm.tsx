'use client';

import { useState } from 'react';
import { PapercutCategory } from '@/types/papercut';

interface NewPapercutFormProps {
  onSubmit: (data: { title: string; description: string; category: PapercutCategory; author: string }) => void;
  onCancel: () => void;
}

const categories: { value: PapercutCategory; label: string }[] = [
  { value: 'bug', label: 'Bug' },
  { value: 'feature', label: 'Feature' },
  { value: 'improvement', label: 'Improvement' },
  { value: 'ux', label: 'UX' },
];

export function NewPapercutForm({ onSubmit, onCancel }: NewPapercutFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<PapercutCategory>('feature');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !author.trim()) return;
    onSubmit({ title: title.trim(), description: description.trim(), category, author: author.trim() });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-lg p-6">
      <h2 className="text-lg font-medium text-foreground mb-4">Submit a Papercut</h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-muted mb-1.5">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Brief summary of the issue or feature"
            className="w-full px-3 py-2 bg-background border border-border rounded text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-colors"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-muted mb-1.5">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the issue or feature in detail..."
            rows={3}
            className="w-full px-3 py-2 bg-background border border-border rounded text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-colors resize-none"
            required
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label htmlFor="category" className="block text-sm font-medium text-muted mb-1.5">
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as PapercutCategory)}
              className="w-full px-3 py-2 bg-background border border-border rounded text-foreground focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-colors"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label htmlFor="author" className="block text-sm font-medium text-muted mb-1.5">
              Your name
            </label>
            <input
              type="text"
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="username"
              className="w-full px-3 py-2 bg-background border border-border rounded text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-colors"
              required
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-muted hover:text-foreground transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium bg-accent text-background rounded hover:bg-accent-dim transition-colors"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
