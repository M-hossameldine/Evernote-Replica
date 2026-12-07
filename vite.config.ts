import react from '@vitejs/plugin-react';
import path from 'path';
import { loadEnv, type ProxyOptions, type UserConfig } from 'vite';
import svgrPlugin from 'vite-plugin-svgr';
import viteTsconfigPaths from 'vite-tsconfig-paths';

/**
 * Dev-only proxy to a remote API (e.g. the live backend).
 *
 * The browser calls `http://localhost:4600/api/...` (same origin, so the
 * refresh cookie is first-party), and Vite forwards it to `API_PROXY_TARGET`.
 * The `Origin` header is rewritten to `API_PROXY_ORIGIN`, an origin the API
 * already allows, so CORS and the backend's origin check pass.
 */
function apiProxy(env: Record<string, string>): Record<string, ProxyOptions> {
  const target = env.API_PROXY_TARGET;
  if (!target) return {};

  const origin = env.API_PROXY_ORIGIN;
  return {
    '/api': {
      target,
      changeOrigin: true,
      secure: true,
      configure: (proxy) => {
        proxy.on('proxyReq', (proxyReq) => {
          if (origin) proxyReq.setHeader('origin', origin);
          proxyReq.removeHeader('referer');
        });
        proxy.on('proxyRes', (proxyRes) => {
          // The browser talks to localhost, so the remote CORS headers are moot.
          delete proxyRes.headers['access-control-allow-origin'];
          delete proxyRes.headers['access-control-allow-credentials'];
        });
      },
    },
  };
}

// https://vitejs.dev/config/
export default ({ mode }: { mode: string }): UserConfig => {
  // '' prefix: also read non-VITE_ vars, which are never exposed to the client.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    build: {
      outDir: 'build',
    },
    server: {
      open: true, //  open app on server start
      port: 4600,
      proxy: apiProxy(env),
    },
    plugins: [react(), viteTsconfigPaths(), svgrPlugin()],
    optimizeDeps: {
      include: ['matchmedia-polyfill'], // Ensure this package is included in optimization
    },
    root: '.',
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  };
};
