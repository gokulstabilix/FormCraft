import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: [
    'react',
    'react-dom',
    '@mui/material',
    '@mui/lab',
    '@mui/x-date-pickers',
    '@emotion/react',
    '@emotion/styled',
    'zod',
    'yup',
    'joi',
  ],
  treeshake: true,
  minify: false,
});
