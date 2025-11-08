'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/store/themeStore';

export default function ThemeProvider({ children }) {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    // Initialize theme on mount
    initTheme();
  }, [initTheme]);

  return <>{children}</>;
}
