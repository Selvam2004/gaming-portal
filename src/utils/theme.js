// Theme Configuration
// Define theme presets here - change values to update the entire site theme

export const themePresets = {
  purple: {
    name: 'Purple Dream',
    primary: {
      main: '#9333ea',      // purple-600
      light: '#c084fc',     // purple-400
      dark: '#7e22ce',      // purple-700
    },
    secondary: {
      main: '#ec4899',      // pink-600
      light: '#f9a8d4',     // pink-300
      dark: '#db2777',      // pink-700
    },
    accent: '#22c55e',      // green-500
  },

  blue: {
    name: 'Ocean Blue',
    primary: {
      main: '#3b82f6',      // blue-600
      light: '#60a5fa',     // blue-400
      dark: '#2563eb',      // blue-700
    },
    secondary: {
      main: '#06b6d4',      // cyan-600
      light: '#67e8f9',     // cyan-300
      dark: '#0891b2',      // cyan-700
    },
    accent: '#10b981',      // green-500
  },

  red: {
    name: 'Fire Red',
    primary: {
      main: '#ef4444',      // red-600
      light: '#f87171',     // red-400
      dark: '#dc2626',      // red-700
    },
    secondary: {
      main: '#f97316',      // orange-600
      light: '#fb923c',     // orange-400
      dark: '#ea580c',      // orange-700
    },
    accent: '#eab308',      // yellow-500
  },

  green: {
    name: 'Nature Green',
    primary: {
      main: '#10b981',      // emerald-600
      light: '#34d399',     // emerald-400
      dark: '#059669',      // emerald-700
    },
    secondary: {
      main: '#14b8a6',      // teal-600
      light: '#5eead4',     // teal-300
      dark: '#0d9488',      // teal-700
    },
    accent: '#84cc16',      // lime-500
  },
};

// Static colors (don't change with theme)
export const staticColors = {
  background: {
    light: '#f9fafb',     // gray-50
    dark: '#000000',      // black
    card: {
      light: '#ffffff',   // white
      dark: '#1f2937',    // gray-800
    },
    sidebar: {
      from: '#111827',    // gray-900
      to: '#1f2937',      // gray-800
    },
  },
  text: {
    primary: {
      light: '#111827',   // gray-900
      dark: '#ffffff',    // white
    },
    secondary: {
      light: '#6b7280',   // gray-600
      dark: '#9ca3af',    // gray-400
    },
  },
  border: {
    light: '#e5e7eb',     // gray-200
    dark: '#374151',      // gray-700
  },
};
