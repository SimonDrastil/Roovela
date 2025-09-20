import baseConfig from '@roovela/config/tailwind';

export default {
  ...baseConfig,
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './features/**/*.{ts,tsx}',
    '../../packages/ui/**/*.{ts,tsx}'
  ]
};
