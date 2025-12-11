/**
 * Modern Design System for Barefoot Arthemis
 * 
 * A cohesive design language with colors, typography, spacing, and shadows
 * for a polished, professional pet store app.
 */

export const Colors = {
  // Primary Brand Colors - Warm, pet-friendly palette
  primary: '#FF6B35',        // Vibrant orange - main CTAs
  primaryDark: '#E55A2B',    // Darker orange - pressed states
  primaryLight: '#FF8C61',   // Lighter orange - highlights
  primaryTint: '#FFF4F0',    // Very light orange - backgrounds
  
  // Secondary Colors
  secondary: '#4ECDC4',      // Teal - accents
  secondaryDark: '#3DB5AD',  // Darker teal
  secondaryLight: '#7FD9D2', // Lighter teal
  
  // Neutral Colors
  background: '#F8F9FA',     // App background
  surface: '#FFFFFF',        // Card backgrounds
  surfaceAlt: '#F5F7FA',     // Alternative surface
  
  // Text Colors
  text: '#1A1A1A',          // Primary text
  textSecondary: '#6B7280', // Secondary text
  textTertiary: '#9CA3AF',  // Tertiary/disabled text
  textInverse: '#FFFFFF',   // Text on dark backgrounds
  
  // Semantic Colors
  success: '#10B981',       // Success states
  successBg: '#D1FAE5',     // Success background
  warning: '#F59E0B',       // Warning states
  warningBg: '#FEF3C7',     // Warning background
  error: '#EF4444',         // Error states
  errorBg: '#FEE2E2',       // Error background
  info: '#3B82F6',          // Info states
  infoBg: '#DBEAFE',        // Info background
  
  // Border Colors
  border: '#E5E7EB',        // Default borders
  borderLight: '#F3F4F6',   // Light borders
  borderDark: '#D1D5DB',    // Dark borders
  
  // Status Colors
  pending: '#F59E0B',
  processing: '#3B82F6',
  completed: '#10B981',
  cancelled: '#EF4444',
  
  // Gradient Colors
  gradientStart: '#FF6B35',
  gradientEnd: '#FF8C61',
};

export const Typography = {
  // Font Families
  fontFamily: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
  
  // Font Sizes
  fontSize: {
    xs: 11,
    sm: 13,
    base: 15,
    lg: 17,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  
  // Line Heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  
  // Font Weights
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },
};

export const Spacing = {
  // Spacing scale (4px base unit)
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
};

export const BorderRadius = {
  none: 0,
  sm: 4,
  base: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
};

export const Shadows = {
  // Elevation shadows for depth
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  base: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 12,
  },
};

export const Layout = {
  // Common layout dimensions
  headerHeight: 60,
  tabBarHeight: 60,
  maxWidth: 600,
  screenPadding: Spacing.base,
};

export const Animation = {
  // Animation durations
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
  },
  
  // Easing functions (for Animated API)
  easing: {
    standard: 'ease-in-out',
    decelerate: 'ease-out',
    accelerate: 'ease-in',
  },
};

// Common component styles
export const CommonStyles = {
  // Card style
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.base,
    ...Shadows.base,
  },
  
  // Primary button
  button: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.base,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    ...Shadows.sm,
  },
  
  // Input field
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.base,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
    fontSize: Typography.fontSize.base,
    color: Colors.text,
  },
  
  // Screen container
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  
  // Section header
  sectionHeader: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
};

export default {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  Layout,
  Animation,
  CommonStyles,
};
