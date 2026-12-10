import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brandOrange: '#F26430',
        brandBlue: '#5A82A6',
        brandNavy: '#2B1B3D',
      },
    },
  },
  plugins: [],
};

export default config;