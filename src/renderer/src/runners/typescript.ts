import * as monaco from 'monaco-editor'
import { explainTypeError } from './friendlyErrors'
import { readMappings, type LineMap } from './sourceMap'
import { getModelPath } from '../monacoSetup'

export type TypeErrorInfo = {
  line: number
  message: string // TypeScript's own message
  explanation: string // plain English ('' if we don't have one)
  isSyntaxError: boolean // true: the code is broken and can't run. false: a type error (it still runs)
}

export type CompileResult = {
  js: string
  errors: TypeErrorInfo[]
  lineMap: LineMap // compiled line → the learner's line (for runtime error messages)
}

// Monaco starts its TypeScript/JavaScript support a moment AFTER the first file of that
// language opens. Until then, asking for the worker fails ("JavaScript not registered!").
// So we try again every 100 ms, for up to 5 seconds.
async function waitForWorker<T>(askForWorker: () => Promise<T>): Promise<T> {
  for (let attempt = 1; attempt <= 50; attempt++) {
    try {
      return await askForWorker()
    } catch (error) {
      if (attempt === 50) {
        throw error
      }
      await new Promise((resolve) => setTimeout(resolve, 100))
    }
  }
  throw new Error('unreachable') // (the loop always returns or throws first)
}

// Compiles a .ts file to JavaScript, with type errors.
export async function compileTypeScript(modelPath: string, code: string): Promise<CompileResult> {
  const model = getOrCreateModel(modelPath, code, 'typescript')
  const getWorker = await waitForWorker(monaco.typescript.getTypeScriptWorker)
  const worker = await getWorker(model.uri)
  const fileName = model.uri.toString()

  const output = await worker.getEmitOutput(fileName)
  const syntaxErrors = await worker.getSyntacticDiagnostics(fileName)
  const typeErrors = await worker.getSemanticDiagnostics(fileName)
  return {
    js: getJs(output.outputFiles),
    errors: [...toErrorInfos(model, syntaxErrors, true), ...toErrorInfos(model, typeErrors, false)],
    lineMap: getLineMap(output.outputFiles)
  }
}

// Compiles a .jsx file (React) to JavaScript. Only syntax mistakes are reported.
export async function compileJsx(modelPath: string, code: string): Promise<CompileResult> {
  const model = getOrCreateModel(modelPath, code, 'javascript')
  const getWorker = await waitForWorker(monaco.typescript.getJavaScriptWorker)
  const worker = await getWorker(model.uri)
  const fileName = model.uri.toString()

  const output = await worker.getEmitOutput(fileName)
  const syntaxErrors = await worker.getSyntacticDiagnostics(fileName)
  return {
    js: getJs(output.outputFiles),
    errors: toErrorInfos(model, syntaxErrors, true),
    lineMap: getLineMap(output.outputFiles)
  }
}

// Makes sure every code file of the lesson has a model with its newest code, so
// TypeScript can follow imports between them (it only sees files that have a model).
export function prepareModels(lessonId: string, files: Record<string, string>): void {
  for (const fileName in files) {
    const language = getModelLanguage(fileName)
    if (language === '') {
      continue
    }
    const model = getOrCreateModel(getModelPath(lessonId, fileName), files[fileName], language)
    if (model.getValue() !== files[fileName]) {
      model.setValue(files[fileName])
    }
  }
}

function getModelLanguage(fileName: string): string {
  if (fileName.endsWith('.ts') || fileName.endsWith('.tsx')) {
    return 'typescript'
  }
  if (fileName.endsWith('.js') || fileName.endsWith('.jsx')) {
    return 'javascript'
  }
  return ''
}

// The editor normally creates the model ("its copy of the file"). If it hasn't yet,
// we create it, and the editor will use ours. Using the same model means the red
// squiggles in the editor and our messages always agree.
function getOrCreateModel(modelPath: string, code: string, language: string) {
  const uri = monaco.Uri.parse(modelPath)
  const model = monaco.editor.getModel(uri)
  if (model === null) {
    return monaco.editor.createModel(code, language, uri)
  }
  return model
}

function getJs(outputFiles: { name: string; text: string }[]): string {
  const jsFile = outputFiles.find((file) => file.name.endsWith('.js'))
  const js = jsFile?.text ?? ''
  // The compiled code ends with a note saying where its source map is. The preview has
  // no use for it (we read the map ourselves), so remove it.
  return js.replace(/\n\/\/# sourceMappingURL=.*$/, '')
}

// The source map comes as a separate output file ("script.js.map") holding JSON.
function getLineMap(outputFiles: { name: string; text: string }[]): LineMap {
  const mapFile = outputFiles.find((file) => file.name.endsWith('.js.map'))
  if (!mapFile) {
    return []
  }
  return readMappings(JSON.parse(mapFile.text).mappings)
}

type Diagnostic = {
  start?: number
  code: number
  messageText: string | { messageText: string }
}

function toErrorInfos(model: monaco.editor.ITextModel, diagnostics: Diagnostic[], isSyntaxError: boolean): TypeErrorInfo[] {
  const errors: TypeErrorInfo[] = []
  for (const diagnostic of diagnostics) {
    const message = getMessageText(diagnostic.messageText)
    errors.push({
      line: model.getPositionAt(diagnostic.start ?? 0).lineNumber,
      message: message,
      explanation: explainTypeError(diagnostic.code, message),
      isSyntaxError: isSyntaxError
    })
  }
  return errors
}

// Long TypeScript messages come as a chain of parts. The first part says the most.
function getMessageText(messageText: string | { messageText: string }): string {
  if (typeof messageText === 'string') {
    return messageText
  }
  return messageText.messageText
}
