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
        // 温暖的米白/浅灰系列 - 背景色
        warm: {
          50: '#faf9f6',
          100: '#f5f4f0',
          200: '#edece8',
          300: '#e3e2de',
          400: '#d4d3d0',
          500: '#c0bfc0',
          600: '#a8a7a0',
          700: '#8b8a85',
          800: '#6f6e6a',
          900: '#4a4a48',
        },
        // 柔和的灰蓝色 - 主色调
        softblue: {
          50: '#f0f5f9',
          100: '#dce8f2',
          200: '#c0d8e8',
          300: '#9bc3db',
          400: '#6fa8ca',
          500: '#508fb8',
          600: '#3a76a3',
          700: '#2f608a',
          800: '#2b4f72',
          900: '#1e3a5e',
        },
        // 温暖的棕色
        warmbrown: {
          50: '#fbf8f5',
          100: '#f5ede5',
          200: '#eadcd0',
          300: '#dbc5b0',
          400: '#c9a88a',
          500: '#b48d6a',
          600: '#9d7454',
          700: '#805e45',
          800: '#694d3a',
          900: '#574032',
        },
        // 柔和的绿色 (生命与希望)
        softgreen: {
          50: '#f2f7f4',
          100: '#e0ebe5',
          200: '#c7d9cf',
          300: '#a5c0b0',
          400: '#7fa38d',
          500: '#638972',
          600: '#4d6f5b',
          700: '#405a4b',
          800: '#374a3e',
          900: '#313f35',
        },
        // 文字颜色 - 提高对比度
        text: {
          primary: '#2d2d32',    // 深灰色，接近黑色
          secondary: '#4a4a4f',  // 中深灰色
          muted: '#6b6b72',      // 浅灰色
          light: '#8a8a92',      // 更浅的灰色
        },
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'soft-lg': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

export default config;
