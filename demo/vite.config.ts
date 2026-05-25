import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      formcraft: path.resolve(__dirname, '../src/index.ts'),
    },
    dedupe: [
      'react',
      'react-dom',
      '@mui/material',
      '@mui/lab',
      '@mui/x-date-pickers',
      '@emotion/react',
      '@emotion/styled',
    ],
  },
  server: {
    port: 3000,
    open: true,
  },
});
