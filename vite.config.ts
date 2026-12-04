import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

const envPath = path.resolve(__dirname, '.env');
if (fs.existsSync(envPath) && typeof process.loadEnvFile === 'function') {
  try { process.loadEnvFile(envPath); } catch { /* already loaded */ }
}

function auraBackendPlugin(): Plugin {
  return {
    name: 'aura-backend-plugin',
    apply: 'serve', // DEV ONLY — never runs during `vite build`
    async configureServer(server) {
      const { handleApiRoute } = await import('./server/apiRouter');
      const { RoomRealtimeService } = await import('./server/services/roomRealtimeService');

      server.middlewares.use(async (req, res, next) => {
        if (!req.url || (!req.url.startsWith('/api/') && req.url !== '/healthz' && req.url !== '/readyz')) {
          return next();
        }

        if (req.url.startsWith('/api/community/rooms/') && req.url.includes('/stream')) {
          const match = req.url.match(/\/api\/community\/rooms\/([^/?]+)\/stream/);
          if (match) {
            RoomRealtimeService.handleSseConnection(req, res, match[1]);
            return;
          }
        }

        const runHandler = async (rawBody: string) => {
          let parsedBody: any = null;
          if (rawBody) {
            try { parsedBody = JSON.parse(rawBody); } catch { parsedBody = rawBody; }
          }
          try {
            const result = await handleApiRoute({
              method: req.method || 'GET',
              url: req.url || '/',
              body: parsedBody,
              headers: req.headers as Record<string, string | undefined>,
            });
            res.setHeader('Content-Type', 'application/json');
            res.statusCode = result.status;
            res.end(JSON.stringify(result.data));
          } catch (err: any) {
            console.error('[ViteAuraBackend] Error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Internal server error' }));
          }
        };

        if (req.method === 'GET' || req.method === 'HEAD' || (req as any).readableEnded) {
          return runHandler('');
        }
        let bodyData = '';
        req.on('data', chunk => { bodyData += chunk; });
        req.on('end', () => runHandler(bodyData));
        req.on('error', err => console.error('[ViteAuraBackend] Req error:', err));
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), auraBackendPlugin()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three')) return 'vendor-three';
            if (id.includes('lucide-react')) return 'vendor-lucide';
            if (id.includes('react') || id.includes('react-dom')) return 'vendor-react';
            return 'vendor-misc';
          }
        },
      },
    },
  },
});
