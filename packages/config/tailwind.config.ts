import type { Config } from 'tailwindcss';

export const themeTokens = {
  colors: {
    black: '#0B0B0B',
    darkGray: '#1E1E1E',
    gray700: '#2B2B2B',
    gray600: '#3A3A3A',
    gray400: '#7A7A7A',
    gray200: '#CFCFCF',
    gray100: '#EDEDED',
    white: '#FFFFFF',
    accent: '#BFBFBF'
  },
  glass: {
    surfaceBg: 'rgba(255,255,255,0.55)',
    backdropBlur: '12px',
    border: '1px solid rgba(255,255,255,0.35)',
    shadow: '0 10px 30px rgba(0,0,0,0.08)'
  }
};

export default {
  content: [
    '../../apps/web/app/**/*.{ts,tsx}',
    '../../apps/web/components/**/*.{ts,tsx}',
    '../../apps/web/features/**/*.{ts,tsx}',
    '../../packages/ui/**/*.{ts,tsx}'
  ],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        background: themeTokens.colors.white,
        foreground: themeTokens.colors.black,
        accent: themeTokens.colors.accent
      },
      borderRadius: {
        xl: '16px',
        '2xl': '24px'
      },
      transitionTimingFunction: {
        roovela: 'cubic-bezier(0.22, 1, 0.36, 1)'
      },
      transitionDuration: {
        short: '160ms',
        medium: '260ms',
        long: '420ms'
      },
      boxShadow: {
        glass: '0 10px 30px rgba(0,0,0,0.08)'
      },
      backdropBlur: {
        glass: '12px'
      }
    }
  },
  plugins: []
} satisfies Config;
