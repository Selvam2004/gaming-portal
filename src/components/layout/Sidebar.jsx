'use client';

import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { categories } from '@/data/games';

export default function Sidebar({ activeCategory, onCategoryChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 lg:hidden text-white p-3 rounded-lg shadow-lg transition-colors"
        style={{ backgroundColor: 'var(--color-primary)' }}
        onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--color-primary-dark)'}
        onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--color-primary)'}
      >
        {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen bg-gradient-to-b from-gray-900 to-gray-800
          text-white w-64 flex flex-col shadow-2xl z-40 transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-700">
          <h1
            className="text-3xl font-bold bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(to right, var(--color-primary-light), var(--color-secondary))`
            }}
          >
            GameVerse 🎮
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6">
          {/* Home Button */}
          <button
            onClick={() => {
              onCategoryChange('all');
              setIsOpen(false);
            }}
            className="w-full px-6 py-3 text-left transition-colors flex items-center gap-3"
            style={{
              backgroundColor: activeCategory === 'all' ? 'var(--color-primary)' : 'transparent',
              borderLeft: activeCategory === 'all' ? '4px solid var(--color-secondary)' : 'none'
            }}
            onMouseEnter={(e) => {
              if (activeCategory !== 'all') {
                e.target.style.backgroundColor = 'var(--color-primary)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeCategory !== 'all') {
                e.target.style.backgroundColor = 'transparent';
              }
            }}
          >
            <span className="text-xl">🏠</span>
            <span className="font-semibold">Home</span>
          </button>

          {/* Categories */}
          <div className="mt-8">
            <h2 className="px-6 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Categories
            </h2>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  onCategoryChange(category);
                  setIsOpen(false);
                }}
                className="w-full px-6 py-3 text-left transition-colors"
                style={{
                  backgroundColor: activeCategory === category ? 'var(--color-primary)' : 'transparent',
                  borderLeft: activeCategory === category ? '4px solid var(--color-secondary)' : 'none'
                }}
                onMouseEnter={(e) => {
                  if (activeCategory !== category) {
                    e.target.style.backgroundColor = 'var(--color-primary)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeCategory !== category) {
                    e.target.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-gray-700 text-xs text-gray-400">
          © 2025 GameVerse
        </div>
      </aside>
    </>
  );
}
