import { defineConfig } from 'vite'

// Builds react-runtime.ts into ONE plain script file (no imports left inside),
// so it can be put straight into the preview page.
export default defineConfig({
  // React's development build: slower, but gives learners much clearer warnings.
  define: {
    'process.env.NODE_ENV': '"development"'
  },
  build: {
    lib: {
      entry: 'preview-runtime/react-runtime.ts',
      formats: ['iife'], // a plain script that runs right away
      name: 'PreviewReactRuntime',
      fileName: () => 'react-runtime.js'
    },
    outDir: 'preview-runtime/dist',
    emptyOutDir: true,
    minify: false
  }
})
