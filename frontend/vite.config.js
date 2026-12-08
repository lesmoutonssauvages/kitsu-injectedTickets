import { defineKitsuPluginConfig } from './src-plugin-kit/vite/index.js'
import { defineConfig } from 'vite'

const plugin = defineKitsuPluginConfig({
  // Default
  // entry: 'src/plugin.js',
  server: {
    port: 5175,
    // For Docker Desktop
    // watch: { usePolling: true },
  },
})

export default defineConfig({
  ...plugin,
  optimizeDeps: {
    ...plugin.optimizeDeps,
    exclude: [
      ...(plugin.optimizeDeps?.exclude ?? []),
      '@cgwire/kitsu-client',
    ],
  },
})
