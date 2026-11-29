import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { IncomingMessage } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const DATA_IMG_RE = /^data:image\/([a-z0-9.+-]+);base64,(.+)$/i;

function extForMime(subtype: string): string {
  const s = subtype.toLowerCase();
  if (s === 'jpeg') return 'jpg';
  if (s === 'svg+xml') return 'svg';
  if (s === 'png' || s === 'webp' || s === 'gif' || s === 'avif') return s;
  return 'png';
}

function isLoopbackRequest(req: IncomingMessage): boolean {
  const addr = req.socket.remoteAddress || '';
  const host = String(req.headers.host || '').split(':')[0].toLowerCase();
  const validAddr = addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1';
  const validHost =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '[::1]' ||
    /^ais-dev-[a-z0-9.-]+\.run\.app$/i.test(host);
  return validAddr && validHost;
}

function localSyncPlugin(): Plugin {
  return {
    name: 'pentatech-local-sync',
    configureServer(server) {
      server.middlewares.use('/__pt_sync', (req, res, next) => {
        if (req.method !== 'POST') return next();
        if (!isLoopbackRequest(req)) {
          res.statusCode = 403;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Local file sync is only allowed from localhost.' }));
          return;
        }

        const chunks: Buffer[] = [];
        let totalBytes = 0;
        const maxBytes = 64 * 1024 * 1024;

        req.on('data', (chunk: Buffer) => {
          totalBytes += chunk.length;
          if (totalBytes <= maxBytes) chunks.push(chunk);
        });

        req.on('end', () => {
          if (totalBytes > maxBytes) {
            res.statusCode = 413;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Payload too large (over 64 MB).' }));
            return;
          }

          try {
            const payload = JSON.parse(Buffer.concat(chunks).toString('utf8')) as {
              items?: unknown[];
              blocks?: Record<string, string>;
            };
            const uploadsDir = resolve(process.cwd(), 'public/uploads');
            let savedImages = 0;

            const persistDataUrl = (val: unknown): unknown => {
              if (typeof val === 'string') {
                const match = DATA_IMG_RE.exec(val);
                if (!match) return val;
                const ext = extForMime(match[1]);
                const buf = Buffer.from(match[2], 'base64');
                const hash = createHash('sha1').update(buf).digest('hex').slice(0, 12);
                const filename = `media-${hash}.${ext}`;
                mkdirSync(uploadsDir, { recursive: true });
                writeFileSync(resolve(uploadsDir, filename), buf);
                savedImages += 1;
                return `/uploads/${filename}`;
              }
              if (Array.isArray(val)) return val.map(persistDataUrl);
              if (val && typeof val === 'object') {
                const out: Record<string, unknown> = {};
                for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
                  out[k] = persistDataUrl(v);
                }
                return out;
              }
              return val;
            };

            const cleanItems = persistDataUrl(Array.isArray(payload.items) ? payload.items : []);
            const cleanBlocks = persistDataUrl(
              payload.blocks && typeof payload.blocks === 'object' ? payload.blocks : {},
            );
            const updatedAt = new Date().toISOString();

            const outPath = resolve(process.cwd(), 'src/lib/published.json');
            writeFileSync(
              outPath,
              `${JSON.stringify({ updatedAt, blocks: cleanBlocks, items: cleanItems }, null, 2)}\n`,
              'utf8',
            );

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                ok: true,
                savedImages,
                updatedAt,
                items: cleanItems,
                blocks: cleanBlocks,
              }),
            );
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                error: err instanceof Error ? err.message : 'Failed to write project files.',
              }),
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localSyncPlugin()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    hmr: process.env.DISABLE_HMR !== 'true',
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          supabase: ['@supabase/supabase-js'],
        },
      },
    },
  },
});
