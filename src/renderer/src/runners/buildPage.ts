// Turns the learner's files into the pieces the preview needs.
import { compileJsx, compileTypeScript, prepareModels, type TypeErrorInfo } from './typescript'
import { getModelPath } from '../monacoSetup'
import type { LineMap } from './sourceMap'
// The Tailwind "browser" script, as text. It's bundled inside the app, so it works offline.
// In the preview it turns Tailwind classes into CSS.
import tailwindScript from '@tailwindcss/browser?raw'
// React for the preview, as text (made by `npm run build:react-runtime`).
import reactRuntimeScript from '../../../../preview-runtime/dist/react-runtime.js?raw'
// The test tools (Vitest's expect, Testing Library…) for the testing lessons, as text.
import testRuntimeScript from '../../../../preview-runtime/dist/test-runtime.js?raw'
import { hoistMockCalls, isTestFile } from './testFiles'

// A mistake found while compiling (TypeScript type errors, JSX syntax errors).
export type CompileError = {
  file: string
  line: number
  message: string
  explanation: string
  isSyntaxError: boolean // a syntax mistake stops the page; a type error doesn't
}

// One .jsx file, compiled. The preview runs these as small modules that can import each other.
export type PageModule = {
  file: string
  code: string
}

export type PageParts = {
  html: string
  css: string
  js: string
  jsFile: string // e.g. "script.js", used in error messages ("script.js, line 3")
  setupCode: string // runs just before the learner's JS (e.g. things compiled code needs)
  tailwindScript: string // '' when the lesson doesn't use Tailwind
  reactRuntime: string // '' when the lesson has no .jsx files
  modules: PageModule[] // React lessons: the compiled .jsx files
  compileErrors: CompileError[]
  lineMaps: Record<string, LineMap> // "script.ts" → its line map, to find the learner's line
  testRuntime: string // '' when the lesson has no test files
  testFiles: string[] // e.g. ["features/products/hooks/useFetchProducts.test.tsx"]: run these instead of main
}

export async function buildPageParts(
  lessonId: string,
  files: Record<string, string>,
  useTailwind: boolean
): Promise<PageParts> {
  const parts: PageParts = {
    html: '',
    css: '',
    js: '',
    jsFile: '',
    setupCode: '',
    tailwindScript: useTailwind ? tailwindScript : '',
    reactRuntime: '',
    modules: [],
    compileErrors: [],
    lineMaps: {},
    testRuntime: '',
    testFiles: []
  }

  // In a React lesson (it has .jsx or .tsx files), .js and .ts files are modules too: hooks,
  // api, utils… that the components import. Elsewhere they are normal page scripts.
  const fileNames = Object.keys(files)
  // (A lesson with test files works the same way: the tests import the files they test.)
  const isReactLesson = fileNames.some(
    (fileName) => fileName.endsWith('.jsx') || fileName.endsWith('.tsx') || isTestFile(fileName)
  )

  // TypeScript checks imports between files ("import App from './App'"), so every file
  // must be known BEFORE the first one is checked.
  prepareModels(lessonId, files)

  for (const fileName in files) {
    const code = files[fileName]
    if (fileName.endsWith('.html')) {
      parts.html += code + '\n'
    } else if (fileName.endsWith('.css')) {
      parts.css += code + '\n'
    } else if (fileName.endsWith('.js') && isReactLesson) {
      await addJsx(parts, lessonId, fileName, code)
    } else if (fileName.endsWith('.js')) {
      parts.js += code + '\n'
      parts.jsFile = parts.jsFile || fileName
    } else if (fileName.endsWith('.tsx') || (fileName.endsWith('.ts') && isReactLesson)) {
      await addTypeScriptModule(parts, lessonId, fileName, code)
    } else if (fileName.endsWith('.ts')) {
      await addTypeScript(parts, lessonId, fileName, code)
    } else if (fileName.endsWith('.jsx')) {
      await addJsx(parts, lessonId, fileName, code)
    }
  }

  // Testing lessons: the test files run (instead of main), with the test tools.
  for (const module of parts.modules) {
    if (isTestFile(module.file)) {
      module.code = hoistMockCalls(module.code)
      parts.testFiles.push(module.file)
    }
  }
  if (parts.testFiles.length > 0) {
    parts.testRuntime = testRuntimeScript
  }

  if (parts.modules.length > 0) {
    parts.reactRuntime = reactRuntimeScript
    // With a syntax mistake, the compiled code is broken. Don't run it:
    // the console already explains the mistake, with the right line number.
    // (Type errors are different: the code still works, so it still runs, like in the TS lessons.)
    const hasSyntaxError = parts.compileErrors.some((error) => error.isSyntaxError)
    if (hasSyntaxError) {
      parts.modules = []
    }
  }

  return parts
}

async function addTypeScript(parts: PageParts, lessonId: string, fileName: string, code: string) {
  const result = await compileTypeScript(getModelPath(lessonId, fileName), code)
  parts.js += result.js + '\n'
  parts.jsFile = parts.jsFile || fileName
  parts.lineMaps[fileName] = result.lineMap
  addErrors(parts, fileName, result.errors)
  // The compiled code says `Object.defineProperty(exports, …)`. In a browser page
  // "exports" doesn't exist, so we create an empty one first.
  parts.setupCode = 'var exports = {};'
}

// Compiles a React module written in TypeScript (.tsx, or .ts in a React lesson).
// Like addJsx below, but with type errors too.
async function addTypeScriptModule(parts: PageParts, lessonId: string, fileName: string, code: string) {
  const result = await compileTypeScript(getModelPath(lessonId, fileName), code)
  parts.modules.push({ file: fileName, code: result.js })
  parts.lineMaps[fileName] = result.lineMap
  addErrors(parts, fileName, result.errors)
}

// Compiles a React module (.jsx, or .js in a React lesson).
async function addJsx(parts: PageParts, lessonId: string, fileName: string, code: string) {
  const result = await compileJsx(getModelPath(lessonId, fileName), code)
  parts.modules.push({ file: fileName, code: result.js })
  parts.lineMaps[fileName] = result.lineMap
  addErrors(parts, fileName, result.errors)
}

function addErrors(parts: PageParts, fileName: string, errors: TypeErrorInfo[]) {
  for (const error of errors) {
    parts.compileErrors.push({ ...error, file: fileName })
  }
}
