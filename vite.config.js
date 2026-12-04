import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const manifestName = 'media-manifest.json';

// Inventory local optional files so a fresh checkout never requests absent images or audio.
function optionalMedia() {
  let root;
  function inventory() {
    return JSON.stringify(Object.fromEntries(['photos', 'audio'].map((type) => {
      const directory = resolve(root, 'assets', type);
      const extensions = type === 'photos' ? /\.(jpe?g|png|webp)$/i : /\.(mp3|ogg|m4a|wav)$/i;
      const files = existsSync(directory) ? readdirSync(directory, { withFileTypes: true }) : [];
      return [type, files.filter((file) => file.isFile() && extensions.test(file.name)).map((file) => file.name)];
    })));
  }

  return {
    name: 'optional-birthday-media',
    configResolved(config) { root = config.publicDir; },
    configureServer(server) {
      server.middlewares.use('/' + manifestName, (_request, response) => {
        response.setHeader('Content-Type', 'application/json');
        response.setHeader('Cache-Control', 'no-store');
        response.end(inventory());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: manifestName, source: inventory() });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), optionalMedia()],
});
