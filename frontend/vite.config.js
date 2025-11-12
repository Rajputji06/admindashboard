// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nodePolyfills } from 'vite-plugin-node-polyfills'; // Import the polyfill plugin

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Add the plugin here
    nodePolyfills({
      // To enable Buffer support, you might need to enable it explicitly
      include: ['buffer'],
      globals: {
        Buffer: true,
      },
      protocolImports: true,
    }),
  ],
  // You may also need to add a resolver alias if the error continues:
  resolve: {
    alias: {
      buffer: 'buffer/', // Ensure buffer is correctly resolved
    },
  },
});