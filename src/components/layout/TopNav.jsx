'use client';

import { FaSearch } from 'react-icons/fa';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';

export default function TopNav({ searchQuery, onSearchChange }) {
  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search for games..."
              className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-gray-300 dark:border-gray-700
                       bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white
                       placeholder-gray-500 dark:placeholder-gray-400 transition-all outline-none focus:ring-2"
              style={{
                borderColor: 'var(--color-primary)',
                '--tw-ring-color': 'var(--color-primary-light)',
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--color-primary)'}
            />
          </div>
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
}
