import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const BLOCKED_PREFIXES = ['/.env', '/server', '/.git', '/.vscode', '/package.json', '/package-lock.json'];

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '0',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' ws: wss:; worker-src 'self' blob:; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
};

function securityHeadersPlugin() {
  const applyMiddleware = (server) => {
    server.middlewares.use((req, res, next) => {
      const cleanUrl = (req.url || '/').split('?')[0].toLowerCase();
      if (BLOCKED_PREFIXES.some((prefix) => cleanUrl === prefix || cleanUrl.startsWith(prefix + '/'))) {
        res.statusCode = 403;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: 'Access denied.' }));
        return;
      }
      for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
        res.setHeader(k, v);
      }
      const hostHdr = String(req.headers.host || '').split(':')[0].toLowerCase();
      if (hostHdr === 'localhost' || hostHdr === '127.0.0.1' || req.socket?.encrypted) {
        res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
      }
      next();
    });
  };

  return {
    name: 'sambasiva-security-headers',
    configureServer: applyMiddleware,
    configurePreviewServer: applyMiddleware,
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), securityHeadersPlugin()],
  build: {
    sourcemap: false,
    minify: 'esbuild',
  },
  server: {
    fs: {
      strict: true,
      deny: ['.env', '.env.*', '*.db.json', '.git', 'server', '.vscode'],
    },
    proxy: {
      '/api/milk-attendance': {
        target: 'http://127.0.0.1:5174',
        changeOrigin: true,
      },
    },
  },
});
