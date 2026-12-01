// vite.config.ts
import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vite';
import path from 'path';

export const GITHUB_PAGES_BASE = '/dsai-ap1-2Drogue/';
const buildSha = (process.env.VITE_BUILD_SHA ??
  execFileSync('git', ['rev-parse', '--short=7', 'HEAD'], { encoding: 'utf8' })).trim().slice(0, 7);

export default defineConfig(({ command, isPreview }) => ({
  root: path.resolve(__dirname, 'src'),
  base: command === 'build' || isPreview ? GITHUB_PAGES_BASE : '/',
  define: {
    __UMBRA_BUILD_SHA__: JSON.stringify(buildSha),
  },
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'src/index.html'),
    },
  },
  server: {
    open: true,
  },
}));
