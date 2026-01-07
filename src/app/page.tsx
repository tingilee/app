'use client';

import { useState, useEffect, useMemo } from 'react';
import { Papercut, PapercutCategory } from '@/types/papercut';
import { getPapercuts, savePapercuts, getUserVotes, saveUserVotes, generateId } from '@/lib/storage';
import { PapercutCard } from '@/components/PapercutCard';
import { NewPapercutForm } from '@/components/NewPapercutForm';
import { FilterBar } from '@/components/FilterBar';

type SortOption = 'votes' | 'newest' | 'oldest';

export default function Home() {
  const [papercuts, setPapercuts] = useState<Papercut[]>([]);
  const [userVotes, setUserVotes] = useState<Record<string, 1 | -1>>({});
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<PapercutCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('votes');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load data from localStorage on client mount
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPapercuts(getPapercuts());
    setUserVotes(getUserVotes());
    setIsLoaded(true);
  }, []);

  const handleVote = (papercutId: string, vote: 1 | -1) => {
    const existingVote = userVotes[papercutId];
    let voteDelta: number = vote;

    if (existingVote === vote) {
      // Remove vote
      voteDelta = -vote as number;
      const newVotes = { ...userVotes };
      delete newVotes[papercutId];
      setUserVotes(newVotes);
      saveUserVotes(newVotes);
    } else if (existingVote) {
      // Change vote
      voteDelta = vote * 2;
      const newVotes = { ...userVotes, [papercutId]: vote };
      setUserVotes(newVotes);
      saveUserVotes(newVotes);
    } else {
      // New vote
      const newVotes = { ...userVotes, [papercutId]: vote };
      setUserVotes(newVotes);
      saveUserVotes(newVotes);
    }

    const newPapercuts = papercuts.map((p) =>
      p.id === papercutId ? { ...p, votes: p.votes + voteDelta } : p
    );
    setPapercuts(newPapercuts);
    savePapercuts(newPapercuts);
  };

  const handleNewPapercut = (data: {
    title: string;
    description: string;
    category: PapercutCategory;
    author: string;
  }) => {
    const newPapercut: Papercut = {
      id: generateId(),
      title: data.title,
      description: data.description,
      category: data.category,
      author: data.author,
      votes: 0,
      createdAt: new Date().toISOString(),
    };

    const newPapercuts = [newPapercut, ...papercuts];
    setPapercuts(newPapercuts);
    savePapercuts(newPapercuts);
    setShowForm(false);
  };

  const filteredAndSortedPapercuts = useMemo(() => {
    let result = [...papercuts];

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    switch (sortBy) {
      case 'votes':
        result.sort((a, b) => b.votes - a.votes);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
    }

    return result;
  }, [papercuts, selectedCategory, sortBy]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-accent/10 border border-accent/20 flex items-center justify-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                >
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
              <h1 className="text-xl font-semibold text-foreground">papercuts</h1>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-accent text-background rounded hover:bg-accent-dim transition-colors"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              New
            </button>
          </div>
          <p className="text-sm text-muted">
            Vote on features and fixes for engineers to prioritize
          </p>
        </header>

        {/* New Papercut Form */}
        {showForm && (
          <div className="mb-6">
            <NewPapercutForm onSubmit={handleNewPapercut} onCancel={() => setShowForm(false)} />
          </div>
        )}

        {/* Filter Bar */}
        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={filteredAndSortedPapercuts.length}
        />

        {/* Papercut List */}
        <div className="mt-4 space-y-3">
          {filteredAndSortedPapercuts.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-muted">No papercuts found</p>
              <button
                onClick={() => setShowForm(true)}
                className="mt-2 text-sm text-accent hover:text-accent-dim transition-colors"
              >
                Submit the first one
              </button>
            </div>
          ) : (
            filteredAndSortedPapercuts.map((papercut, index) => (
              <PapercutCard
                key={papercut.id}
                papercut={papercut}
                rank={index + 1}
                userVote={userVotes[papercut.id] || null}
                onVote={handleVote}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-border">
          <p className="text-xs text-muted text-center">
            Ranked by community votes · Built with Next.js
          </p>
        </footer>
      </div>
    </div>
  );
}
