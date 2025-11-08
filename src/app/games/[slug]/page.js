'use client';

import { notFound } from 'next/navigation';
import { games as gameData } from '@/data/games';
import Link from 'next/link';
import { FaArrowLeft, FaStar } from 'react-icons/fa';
import { useEffect, useState, use } from 'react';

export default function GamePage({ params }) {
  const { slug } = use(params);
  const [GameComponent, setGameComponent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const game = gameData.find((g) => g.slug === slug);

  if (!game) {
    notFound();
  }

  useEffect(() => {
    // Dynamically import the game component
    const loadGame = async () => {
      try {
        setLoading(true);
        const module = await import(`@/games/${slug}/index.jsx`);
        setGameComponent(() => module.default);
        setError(false);
      } catch (err) {
        console.error(`Failed to load game: ${slug}`, err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadGame();
  }, [slug]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 shadow-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Game Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              {game.title}
            </h1>
            {game.isNew && (
              <span
                className="px-3 py-1 rounded-full text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                NEW
              </span>
            )}
          </div>

          <div className="flex items-center gap-6 text-gray-600 dark:text-gray-400">
            <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800">
              {game.category}
            </span>
            {game.rating && (
              <div className="flex items-center gap-2">
                <FaStar className="text-yellow-500" />
                <span className="font-semibold text-gray-900 dark:text-white">
                  {game.rating}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Game Component - Dynamically loaded */}
        {loading ? (
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <p className="text-xl">Loading game...</p>
            </div>
          </div>
        ) : error || !GameComponent ? (
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-8">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <p className="text-xl mb-4">Game coming soon!</p>
              <p className="text-sm">We're working on {game.title}</p>
            </div>
          </div>
        ) : (
          <GameComponent />
        )}
      </div>
    </div>
  );
}
