import { lightColors, darkColors, ColorScheme } from './colors';
import { fonts, fontSizes, lineHeights, fontWeights } from './typography';
import { spacing, borderRadius, shadows } from './spacing';

export interface Theme {
  colors: ColorScheme;
  fonts: typeof fonts;
  fontSizes: typeof fontSizes;
  lineHeights: typeof lineHeights;
  fontWeights: typeof fontWeights;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  shadows: typeof shadows;
  isDark: boolean;
}

export const lightTheme: Theme = {
  colors: lightColors,
  fonts,
  fontSizes,
  lineHeights,
  fontWeights,
  spacing,
  borderRadius,
  shadows,
  isDark: false,
};

export const darkTheme: Theme = {
  colors: darkColors,
  fonts,
  fontSizes,
  lineHeights,
  fontWeights,
  spacing,
  borderRadius,
  shadows,
  isDark: true,
};

export const getTheme = (mode: 'light' | 'dark' | 'auto'): Theme => {
  if (mode === 'auto') {
    // In a real app, this would check system preferences
    return lightTheme;
  }
  return mode === 'dark' ? darkTheme : lightTheme;
};

export * from './colors';
export * from './typography';
export * from './spacing';
