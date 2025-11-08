import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { themePresets } from '@/utils/theme';

export const useThemeStore = create(
  persist(
    (set, get) => ({
      // Current theme name
      currentTheme: 'purple',

      // Get current theme colors
      getColors: () => {
        const { currentTheme } = get();
        return themePresets[currentTheme];
      },

      // Switch theme
      setTheme: (themeName) => {
        if (themePresets[themeName]) {
          set({ currentTheme: themeName });

          // Update CSS variables
          if (typeof document !== 'undefined') {
            const theme = themePresets[themeName];
            const root = document.documentElement;

            root.style.setProperty('--color-primary', theme.primary.main);
            root.style.setProperty('--color-primary-light', theme.primary.light);
            root.style.setProperty('--color-primary-dark', theme.primary.dark);
            root.style.setProperty('--color-secondary', theme.secondary.main);
            root.style.setProperty('--color-secondary-light', theme.secondary.light);
            root.style.setProperty('--color-accent', theme.accent);
          }
        }
      },

      // Initialize theme (call on app mount)
      initTheme: () => {
        const { currentTheme } = get();
        if (typeof document !== 'undefined') {
          const theme = themePresets[currentTheme];
          const root = document.documentElement;

          root.style.setProperty('--color-primary', theme.primary.main);
          root.style.setProperty('--color-primary-light', theme.primary.light);
          root.style.setProperty('--color-primary-dark', theme.primary.dark);
          root.style.setProperty('--color-secondary', theme.secondary.main);
          root.style.setProperty('--color-secondary-light', theme.secondary.light);
          root.style.setProperty('--color-accent', theme.accent);
        }
      },
    }),
    {
      name: 'theme-storage',
    }
  )
);
