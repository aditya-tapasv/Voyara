export const tokens = {
  colors: {
    background: '#09090B', // Sleek OLED/Zinc background
    surface: 'rgba(255, 255, 255, 0.04)',
    surface2: 'rgba(255, 255, 255, 0.08)',
    border: 'rgba(255, 255, 255, 0.1)',
    text: '#FAFAFA',
    mutedText: '#A1A1AA',
    primary: '#3B82F6', // Strong vibrant blue
    primary2: '#6366F1',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  },
  radii: {
    sm: 8,
    md: 16,
    lg: 24,
    full: 9999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    display: {
      fontSize: 32,
      fontWeight: '800' as const,
      letterSpacing: -0.8,
    },
    heading: {
      fontSize: 24,
      fontWeight: '700' as const,
      letterSpacing: -0.4,
    },
    subheading: {
      fontSize: 18,
      fontWeight: '600' as const,
      letterSpacing: -0.2,
    },
    body: {
      fontSize: 16,
      fontWeight: '500' as const,
    },
    label: {
      fontSize: 14,
      fontWeight: '600' as const,
    },
    helper: {
      fontSize: 12,
      fontWeight: '500' as const,
      color: '#A1A1AA',
    },
    mono: {
      fontSize: 12,
      fontWeight: '700' as const,
      letterSpacing: 0.2,
    },
  },
};

