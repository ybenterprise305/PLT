import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

const root = fileURLToPath(new URL('./phase-iii-preview/', import.meta.url));
const output = process.argv[2];
if (!output || !path.isAbsolute(output)) throw new Error('Provide an absolute preview output directory.');
const production = fileURLToPath(new URL('../dist/', import.meta.url));
if ((path.resolve(output) + path.sep).startsWith(production)) {
  throw new Error('Choose a preview destination outside the production build.');
}
await build({
  root,
  configFile: false,
  base: './',
  plugins: [react(), tailwind()],
  build: { outDir: output, emptyOutDir: true },
});
