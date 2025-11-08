'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import TopNav from '@/components/layout/TopNav';
import GameSection from '@/components/games/GameSection';
import { games as gameData } from '@/data/games';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter games based on category and search
  const filterGames = (games) => {
    return games.filter((game) => {
      const matchesCategory = activeCategory === 'all' || game.category === activeCategory;
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  };

  const featuredGames = gameData.slice(0, 6);
  const popularGames = filterGames(gameData);
  const newReleases = filterGames(gameData.filter((game) => game.isNew));

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-black">
      {/* Sidebar */}
      <Sidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      {/* Main Content */}
      <main className="flex-1 min-h-screen lg:ml-0">
        {/* Top Navigation */}
        <TopNav searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Featured Games Section */}
          {!searchQuery && activeCategory === 'all' && (
            <GameSection title="Featured Games" games={featuredGames} />
          )}

          {/* Popular Games Section */}
          {popularGames.length > 0 && (
            <GameSection title="Popular Games" games={popularGames} />
          )}

          {/* New Releases Section */}
          {!searchQuery && newReleases.length > 0 && (
            <GameSection title="New Releases" games={newReleases} />
          )}

          {/* No Results */}
          {popularGames.length === 0 && (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-500 dark:text-gray-400">
                No games found. Try a different search or category.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
