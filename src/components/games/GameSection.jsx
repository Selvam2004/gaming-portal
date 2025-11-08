'use client';

import { useRef } from 'react';
import GameCard from './GameCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function GameSection({ title, games }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
        <span
          className="w-1.5 h-8 rounded-full"
          style={{
            background: `linear-gradient(to bottom, var(--color-primary), var(--color-secondary))`
          }}
        ></span>
        {title}
      </h2>

      {/* Horizontal Carousel */}
      <div className="relative carousel-container group/carousel">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-30 text-white p-3 rounded-full shadow-lg opacity-0 group-hover/carousel:opacity-100 transition-all disabled:opacity-50"
          aria-label="Scroll left"
          style={{ backgroundColor: 'var(--color-primary)' }}
          onMouseEnter={(e) => {
            e.stopPropagation();
            e.target.style.backgroundColor = 'var(--color-primary-dark)';
          }}
          onMouseLeave={(e) => {
            e.stopPropagation();
            e.target.style.backgroundColor = 'var(--color-primary)';
          }}
        >
          <FaChevronLeft />
        </button>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {games.map((game) => (
            <div key={`${title}-${game.id}`} className="flex-shrink-0 w-50">
              <GameCard game={game} key={game.id} />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-30 text-white p-3 rounded-full shadow-lg opacity-0 group-hover/carousel:opacity-100 transition-all"
          aria-label="Scroll right"
          style={{ backgroundColor: 'var(--color-primary)' }}
          onMouseEnter={(e) => {
            e.stopPropagation();
            e.target.style.backgroundColor = 'var(--color-primary-dark)';
          }}
          onMouseLeave={(e) => {
            e.stopPropagation();
            e.target.style.backgroundColor = 'var(--color-primary)';
          }}
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}
