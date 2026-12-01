import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // 디자인 토큰: 기존 화면에서 쓰던 색을 이름으로 정리
      colors: {
        ink: '#1D1D1F',
        muted: '#86868B',
        surface: '#F5F5F7',
        canvas: '#F9F9FB',
      },
    },
  },
  plugins: [animate],
};
