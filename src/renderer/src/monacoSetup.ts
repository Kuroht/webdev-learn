// Makes Monaco (the code editor) work offline.
// By default @monaco-editor/react downloads Monaco from the internet (a CDN).
// Here we give it the copy installed with npm, so it's bundled inside the app.
import * as monaco from 'monaco-editor'
import { loader } from '@monaco-editor/react'

// Monaco runs language features (errors, autocomplete) in background "workers".
// "?worker" tells Vite to bundle each one as its own file.
import EditorWorker from 'monaco-editor/editor/editor.worker?worker'
import HtmlWorker from 'monaco-editor/language/html/html.worker?worker'
import CssWorker from 'monaco-editor/language/css/css.worker?worker'
import TsWorker from 'monaco-editor/language/typescript/ts.worker?worker'

// React's type descriptions (the ".d.ts" files), as text, bundled inside the app.
// TypeScript lessons with React need them to know what useState, JSX, etc. look like.
import reactTypes from '../../../node_modules/@types/react/index.d.ts?raw'
import reactGlobalTypes from '../../../node_modules/@types/react/global.d.ts?raw'
import reactJsxRuntimeTypes from '../../../node_modules/@types/react/jsx-runtime.d.ts?raw'
import reactDomTypes from '../../../node_modules/@types/react-dom/index.d.ts?raw'
import reactDomClientTypes from '../../../node_modules/@types/react-dom/client.d.ts?raw'
import cssTypes from '../../../node_modules/csstype/index.d.ts?raw'
import reactRouterTypes from '../../../preview-runtime/types/react-router.d.ts?raw'
// The test tools of the testing lessons (simplified descriptions, see preview-runtime/types).
import vitestTypes from '../../../preview-runtime/types/vitest.d.ts?raw'
import testingLibraryTypes from '../../../preview-runtime/types/testing-library-react.d.ts?raw'
import userEventTypes from '../../../preview-runtime/types/user-event.d.ts?raw'

// Monaco calls this when it needs a worker for a language.
self.MonacoEnvironment = {
  getWorker(_workerId: string, label: string) {
    if (label === 'html') {
      return new HtmlWorker()
    }
    if (label === 'css') {
      return new CssWorker()
    }
    if (label === 'typescript' || label === 'javascript') {
      return new TsWorker()
    }
    return new EditorWorker()
  }
}

// TypeScript settings for the TS lessons (and the React lessons written in TypeScript).
monaco.typescript.typescriptDefaults.setCompilerOptions({
  target: monaco.typescript.ScriptTarget.ES2020,
  module: monaco.typescript.ModuleKind.CommonJS,
  strict: true, // report missing types, like a real project would
  noEmitOnError: false, // still make JS when there are type errors, so the page runs
  // 3 = "Force": treat every file as its own module, so two lessons that both
  // create "let age" don't clash with each other.
  moduleDetection: 3,
  allowNonTsExtensions: true,
  sourceMap: true, // lets us show the learner's line for errors while the page runs
  // For .tsx files: turn <App /> into normal JavaScript, like in the React lessons.
  jsx: monaco.typescript.JsxEmit.ReactJSX,
  esModuleInterop: true,
  // Find 'react' in the type files below, like a real project finds them in node_modules.
  moduleResolution: monaco.typescript.ModuleResolutionKind.NodeJs,
  outDir: 'compiled' // (see the JavaScript settings below)
})

// Put React's types where TypeScript looks for them: in a pretend node_modules folder.
function addTypeFile(path: string, text: string) {
  monaco.typescript.typescriptDefaults.addExtraLib(text, 'file:///node_modules/' + path)
}
addTypeFile('@types/react/index.d.ts', reactTypes)
addTypeFile('@types/react/global.d.ts', reactGlobalTypes)
addTypeFile('@types/react/jsx-runtime.d.ts', reactJsxRuntimeTypes)
addTypeFile('@types/react-dom/index.d.ts', reactDomTypes)
addTypeFile('@types/react-dom/client.d.ts', reactDomClientTypes)
addTypeFile('csstype/index.d.ts', cssTypes)
addTypeFile('react-router/index.d.ts', reactRouterTypes)
addTypeFile('vitest/index.d.ts', vitestTypes)
addTypeFile('@testing-library/react/index.d.ts', testingLibraryTypes)
addTypeFile('@testing-library/user-event/index.d.ts', userEventTypes)
// jest-dom only adds matchers to expect (described in vitest.d.ts), so its import has no types.
addTypeFile('@testing-library/jest-dom/index.d.ts', 'export {};')
addTypeFile('@testing-library/jest-dom/vitest.d.ts', 'export {};')

// JavaScript settings. These matter for the React lessons: .jsx files are compiled
// with them ("react-jsx" turns <App /> into normal JavaScript).
monaco.typescript.javascriptDefaults.setCompilerOptions({
  target: monaco.typescript.ScriptTarget.ES2020,
  module: monaco.typescript.ModuleKind.CommonJS,
  jsx: monaco.typescript.JsxEmit.ReactJSX,
  allowJs: true,
  // So `import React from 'react'` (common in older tutorials) also works.
  esModuleInterop: true,
  moduleDetection: 3, // every file is its own module (see above)
  allowNonTsExtensions: true,
  sourceMap: true, // (see above)
  // Compiled files go to a pretend "compiled" folder. Without it, compiling "api.js" would
  // have to write "api.js" over itself, so the compiler would quietly make nothing.
  outDir: 'compiled'
})
// Only show real syntax mistakes in JavaScript, not type hints
// (e.g. "can't find module 'react'", which works fine in the preview).
monaco.typescript.javascriptDefaults.setDiagnosticsOptions({
  noSemanticValidation: true,
  noSyntaxValidation: false
})

loader.config({ monaco })

// The name Monaco uses for one file of one lesson, e.g. "ts-01-types/script.ts".
// The editor (CodeEditor) and the TypeScript compiler (runners/typescript.ts) both use it,
// so they work on the same code.
export function getModelPath(lessonId: string, fileName: string): string {
  return lessonId + '/' + fileName
}
