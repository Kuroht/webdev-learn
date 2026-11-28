// Teaches TypeScript about Vite features: importing .css files,
// and loading lesson files with import.meta.glob.
/// <reference types="vite/client" />

// Teaches TypeScript about window.api, which the preload script adds.
interface Window {
  api: import('../../preload/index').Api
}
