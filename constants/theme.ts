// TOW IT — Design System
export const Colors = {
  light: {
    primary: '#FF6B35',
    primaryDark: '#E55A2B',
    primaryLight: '#FF8F66',
    secondary: '#1E3A5F',
    accent: '#00D4AA',
    background: '#F8F9FD',
    surface: '#FFFFFF',
    surfaceElevated: '#F0F2F8',
    text: '#1A1A2E',
    textSecondary: '#6B7280',
    textTertiary: '#9CA3AF',
    border: '#E5E7EB',
    danger: '#FF3B30',
    dangerLight: '#FFE5E3',
    warning: '#FFD60A',
    warningLight: '#FFF9DB',
    success: '#00D4AA',
    successLight: '#E0FFF7',
    overlay: 'rgba(0,0,0,0.5)',
    card: '#FFFFFF',
    tabBar: '#FFFFFF',
    tabBarInactive: '#9CA3AF',
    statusBar: 'dark-content' as const,
  },
  dark: {
    primary: '#FF6B35',
    primaryDark: '#FF8F66',
    primaryLight: '#E55A2B',
    secondary: '#4A7AB5',
    accent: '#00D4AA',
    background: '#0D1117',
    surface: '#161B22',
    surfaceElevated: '#21262D',
    text: '#F0F6FC',
    textSecondary: '#8B949E',
    textTertiary: '#6E7681',
    border: '#30363D',
    danger: '#FF453A',
    dangerLight: '#3D1517',
    warning: '#FFD60A',
    warningLight: '#3D3200',
    success: '#00D4AA',
    successLight: '#0D3D2E',
    overlay: 'rgba(0,0,0,0.7)',
    card: '#161B22',
    tabBar: '#161B22',
    tabBarInactive: '#6E7681',
    statusBar: 'light-content' as const,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
  massive: 64,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 999,
};

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  xxxl: 30,
  display: 36,
};

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 8,
  },
  glow: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  }),
};

export type ThemeColors = typeof Colors.light;
