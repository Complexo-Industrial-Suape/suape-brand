import { execSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import * as esbuild from 'esbuild';

rmSync('dist', { recursive: true, force: true });

await esbuild.build({
  entryPoints: [
    'react/index.ts',
    'react/SuapeLogo.tsx',
    'react/ui.tsx',
    'react/layout.tsx',
  ],
  outdir: 'dist',
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2020'],
  jsx: 'automatic',
  sourcemap: true,
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    'gsap',
    '*.css',
    '../core/*',
  ],
});

execSync('npx tsc -p tsconfig.build.json', { stdio: 'inherit' });
