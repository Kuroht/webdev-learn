import { defineConfig } from 'vite'

// Builds test-runtime.ts into ONE plain script file, like vite.config.ts does for React.
// React is left OUT ("external"): the script uses the React of the React runtime instead
// (window.__previewShared), because two copies of React on one page break hooks.
export default defineConfig({
  define: {
    'process.env.NODE_ENV': '"development"'
  },
  build: {
    lib: {
      entry: 'preview-runtime/test-runtime.ts',
      formats: ['iife'],
      name: 'PreviewTestRuntime',
      fileName: () => 'test-runtime.js'
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react-dom/client', 'react-dom/test-utils'],
      output: {
        globals: {
          react: '__previewShared.react',
          'react-dom': '__previewShared.reactDom',
          'react-dom/client': '__previewShared.reactDomClient',
          'react-dom/test-utils': '__previewShared.reactTestUtils'
        }
      }
    },
    outDir: 'preview-runtime/dist',
    emptyOutDir: false, // keep react-runtime.js, built just before
    minify: false
  }
})
