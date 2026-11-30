import react from '@vitejs/plugin-react';
import path from 'path';
import type { UserConfig } from 'vite';
import svgrPlugin from 'vite-plugin-svgr';
import viteTsconfigPaths from 'vite-tsconfig-paths';

// https://vitejs.dev/config/
const configuration: UserConfig = {
  build: {
    outDir: 'build',
  },
  server: {
    open: true, //  open app on server start
    port: 4600,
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

export default configuration;
