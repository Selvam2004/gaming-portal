'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FaPlay, FaStar } from 'react-icons/fa';
import { useState } from 'react';

export default function GameCard({ game }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = (e) => {
    e.stopPropagation();
    setIsHovered(true);
  };

  const handleMouseLeave = (e) => {
    e.stopPropagation();
    setIsHovered(false);
  };

  return (
    <div
      className="relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-shadow duration-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Thumbnail */}
      <div
        className="relative h-48 overflow-hidden"
        style={{
          background: `linear-gradient(to bottom right, var(--color-primary-light), var(--color-secondary))`
        }}
      >
        <Image
          src={game.thumbnail}
          alt={game.title}
          fill
          className="object-cover transition-transform duration-300"
          style={{
            transform: isHovered ? 'scale(1.1)' : 'scale(1)'
          }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
          quality={75}
        />

        {/* Overlay on hover */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 transition-opacity duration-300 z-10"
          style={{
            opacity: isHovered ? 1 : 0
          }}
        ></div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <Link
            href={`/games/${game.slug}`}
            className="text-white px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 pointer-events-auto"
            style={{
              backgroundColor: 'var(--color-primary)',
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'scale(1)' : 'scale(0.75)',
              pointerEvents: isHovered ? 'auto' : 'none'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary-dark)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-primary)'}
          >
            <FaPlay />
            <span className="font-semibold">Play Now</span>
          </Link>
        </div>

        {/* New Badge */}
        {game.isNew && (
          <div
            className="absolute top-2 right-2 text-white px-3 py-1 rounded-full text-xs font-bold z-30"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            NEW
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 truncate">
          {game.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
            {game.category}
          </span>
          {game.rating && (
            <div className="flex items-center gap-1 text-yellow-500">
              <FaStar />
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {game.rating}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
