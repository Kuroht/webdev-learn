// Test files (like useFetchProducts.test.tsx) need one change before they run.
//
// In a test file, vi.mock('../api/products', …) says "when anyone imports that file, give
// them this fake instead". It must happen BEFORE the imports run, or the real file is
// already loaded. Vitest does this by moving vi.mock(...) to the top of the file
// ("hoisting"). We do the same with the compiled code.

export function isTestFile(fileName: string): boolean {
  return /\.test\.(jsx?|tsx?)$/.test(fileName)
}

// Moves every `vi.mock(...)` statement to the end of the first line ("use strict";).
// The original place is filled with spaces, so all the other lines keep their numbers
// and error messages still point at the right line.
export function hoistMockCalls(compiledCode: string): string {
  let code = compiledCode
  const hoisted: string[] = []
  // Compiled TypeScript writes vi.mock as "vitest_1.vi.mock(" (vi comes from the import).
  const startPattern = /(?:\b\w+\.)?\bvi\.mock\(/g
  let match = startPattern.exec(code)
  while (match !== null) {
    const start = match.index
    const end = findStatementEnd(code, start + match[0].length)
    const statement = code.slice(start, end)
    hoisted.push(useGlobalVi(statement).replace(/\s*\n\s*/g, ' '))
    code = code.slice(0, start) + blankOut(statement) + code.slice(end)
    startPattern.lastIndex = end
    match = startPattern.exec(code)
  }
  if (hoisted.length === 0) {
    return compiledCode
  }
  const firstLineEnd = code.indexOf('\n')
  if (firstLineEnd === -1) {
    return code + ' ' + hoisted.join(' ')
  }
  return code.slice(0, firstLineEnd) + ' ' + hoisted.join(' ') + code.slice(firstLineEnd)
}

// At the top, the import of 'vitest' hasn't run yet, so use the preview's own vi instead.
function useGlobalVi(statement: string): string {
  return statement.replace(/(?:\b\w+\.)?\bvi\./g, '__previewVi.')
}

// Same length and same line breaks, but no code.
function blankOut(text: string): string {
  return text.replace(/[^\n]/g, ' ')
}

// From just after "vi.mock(", finds the end of the call: the matching ")" plus a ";" if there
// is one. Brackets inside strings don't count.
function findStatementEnd(code: string, position: number): number {
  let depth = 1
  let index = position
  while (index < code.length && depth > 0) {
    const character = code[index]
    if (character === '"' || character === "'" || character === '`') {
      index = skipString(code, index)
      continue
    }
    if (character === '(') {
      depth++
    }
    if (character === ')') {
      depth--
    }
    index++
  }
  if (code[index] === ';') {
    index++
  }
  return index
}

// From an opening quote, returns the position just after the closing one.
function skipString(code: string, start: number): number {
  const quote = code[start]
  let index = start + 1
  while (index < code.length && code[index] !== quote) {
    if (code[index] === '\\') {
      index++ // skip the escaped character
    }
    index++
  }
  return index + 1
}
