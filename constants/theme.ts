

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#0b1b26',
    background: '#ffffff',
    tint: tintColorLight,
    icon: '#5b6b70',
    tabIconDefault: '#687076',

    primary: tintColorLight,
    accent: '#6ea8ff',
    negative: '#ff6b6b',
    surface: '#f7fbff',
    muted: '#d7e6ef',
  },
  dark: {
    text: '#e6eef8',
    background: '#0b0f14',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,

    primary: tintColorDark,
    accent: '#6ea8ff',
    negative: '#ff6b6b',
    surface: '#071220',
    muted: '#123046',
  },
};

export const Fonts = Platform.select({
  ios: {
  
    sans: 'system-ui',

    serif: 'ui-serif',
  
    rounded: 'ui-rounded',
 
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
