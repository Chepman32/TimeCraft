export const lightColors = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',

  background: {
    primary: '#FFFFFF',
    secondary: '#F2F2F7',
    tertiary: '#E5E5EA',
    elevated: '#FFFFFF',
  },

  text: {
    primary: '#000000',
    secondary: '#3C3C43',
    tertiary: '#8E8E93',
    quaternary: '#C7C7CC',
    inverse: '#FFFFFF',
  },

  separator: {
    opaque: '#C6C6C8',
    transparent: 'rgba(60, 60, 67, 0.29)',
  },

  fill: {
    primary: 'rgba(120, 120, 128, 0.2)',
    secondary: 'rgba(120, 120, 128, 0.16)',
    tertiary: 'rgba(118, 118, 128, 0.12)',
    quaternary: 'rgba(116, 116, 128, 0.08)',
  },

  calendarColors: [
    '#FF3B30', '#FF9500', '#FFCC00', '#34C759',
    '#00C7BE', '#30B0C7', '#32ADE6', '#007AFF',
    '#5856D6', '#AF52DE', '#FF2D55', '#A2845E',
  ],
};

export const darkColors = {
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',

  background: {
    primary: '#000000',
    secondary: '#1C1C1E',
    tertiary: '#2C2C2E',
    elevated: '#1C1C1E',
  },

  text: {
    primary: '#FFFFFF',
    secondary: '#EBEBF5',
    tertiary: '#EBEBF5',
    quaternary: '#8E8E93',
    inverse: '#000000',
  },

  separator: {
    opaque: '#38383A',
    transparent: 'rgba(84, 84, 88, 0.65)',
  },

  fill: {
    primary: 'rgba(120, 120, 128, 0.36)',
    secondary: 'rgba(120, 120, 128, 0.32)',
    tertiary: 'rgba(118, 118, 128, 0.24)',
    quaternary: 'rgba(116, 116, 128, 0.18)',
  },

  calendarColors: [
    '#FF453A', '#FF9F0A', '#FFD60A', '#30D158',
    '#66D4CF', '#40CBE0', '#64D2FF', '#0A84FF',
    '#5E5CE6', '#BF5AF2', '#FF375F', '#AC8E68',
  ],
};

export type ColorScheme = typeof lightColors;
