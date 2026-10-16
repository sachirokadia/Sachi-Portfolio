/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        deep: '#6A2C9E',      // page background
        panel: '#4B1D78',     // panels / darker purple
        deepdark: '#33145a',  // deepest accents
        pxyellow: '#FFE14D',
        pxpink: '#FF4FA3',
        pxcyan: '#36E7E0',
        pxgreen: '#5FAD3E',
        pxorange: '#F4A24A',
        pxink: '#111111',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        body: ['VT323', 'monospace'],
      },
    },
  },
  plugins: [],
};
