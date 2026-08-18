// Theme constants for consistent styling across the application

export const COLORS = {
  // Primary backgrounds
  primaryBg: '#0d1117',
  secondaryBg: '#161b22',
  surfaceBg: '#21262d',
  surfaceHover: '#30363d',

  // Text colors
  textPrimary: '#f0f6fc',
  textSecondary: '#8b949e',
  textMuted: '#6e7681',

  // Accents - Modern Vibrant Palette
  accentPrimary: '#58a6ff',      // Blue
  accentSecondary: '#f85149',     // Red
  accentSuccess: '#3fb950',       // Green
  accentWarning: '#d29922',       // Orange

  // Modern Gradient Colors
  accentPurple: '#a371f7',        // Purple for ML/AI
  accentTeal: '#14b8a6',          // Teal for Web
  accentPink: '#ec4899',          // Pink for Design
  accentCyan: '#06b6d4',          // Cyan for Data
  accentLime: '#10b981',          // Lime for Research
  accentAmber: '#f59e0b',         // Amber for Startups

  // Borders
  borderDefault: '#30363d',
  borderMuted: '#21262d',
  borderGlow: 'rgba(88, 166, 255, 0.2)',

  // Social/Brands
  spotifyGreen: '#1DB954',
  githubBlue: '#58a6ff',

  // Gradient aliases
  gradientBlue: 'linear-gradient(135deg, #58a6ff, #14b8a6)',
  gradientPurple: 'linear-gradient(135deg, #a371f7, #ec4899)',
  gradientWarming: 'linear-gradient(135deg, #f59e0b, #f85149)',
  gradientCool: 'linear-gradient(135deg, #06b6d4, #3fb950)',
  gradientPremium: 'linear-gradient(135deg, #a371f7 0%, #ec4899 50%, #f85149 100%)',
};

export const SPACING = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
};

export const TYPOGRAPHY = {
  fontPrimary: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  fontMono: "'JetBrains Mono', 'Fira Code', Consolas, monospace",

  sizes: {
    xs: '0.8125rem',
    sm: '0.9375rem',
    base: '1.0625rem',
    lg: '1.1875rem',
    xl: '1.375rem',
    '2xl': '1.625rem',
    '3xl': '2rem',
    '4xl': '2.5rem',
  },

  weights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};

export const SHADOWS = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  neon: '0 0 20px rgba(88, 166, 255, 0.3)',
};

export const BORDER_RADIUS = {
  sm: '0.375rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
};

export const TRANSITIONS = {
  fast: '0.15s ease',
  base: '0.3s ease',
  slow: '0.5s ease',
  bounce: '0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
};

// Experience colors for career player
export const EXPERIENCE_COLORS = {
  0: '#58a6ff', // SquareResults
  1: '#f85149', // Adaptive Concepts Academy
  2: '#a371f7', // KAP Ventures
  3: '#14b8a6', // Northeastern University - TA
  4: '#10b981', // Institute for Experiential AI
  5: '#06b6d4', // Northeastern University - Data Scientist RA
  6: '#f59e0b', // The Spiral Squad
  7: '#ec4899', // Kleren Oak Group
  8: '#06b6d4', // Blanc Space Branding
};

// Experience emojis for career player
export const EXPERIENCE_EMOJIS = {
  0: '🚂', // ML Engineer
  1: '💻', // Lead SDE
  2: '🤖', // ML Engineer
  3: '👨‍🏫', // Teaching Assistant
  4: '🔬', // AI Researcher
  5: '📊', // Data Scientist
  6: '🎨', // Co-founder & Creative Lead
  7: '🎯', // UI/UX Designer & Fullstack SWE
  8: '✨', // Web Designer & Frontend SWE
};

const theme = {
  COLORS,
  SPACING,
  TYPOGRAPHY,
  SHADOWS,
  BORDER_RADIUS,
  TRANSITIONS,
  EXPERIENCE_COLORS,
  EXPERIENCE_EMOJIS,
};

export default theme;
