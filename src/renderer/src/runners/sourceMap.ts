// Finds the learner's line from a line of COMPILED code (TypeScript and JSX files).
//
// When TypeScript compiles a file, it can also make a "source map": a table that says,
// for each piece of the compiled code, which line of the original file it came from.
// The table is packed into short text like "AAAA;AACA,SAAS" (see readMappings below).

// One piece of a compiled line: from `column` on, the code came from `originalLine`.
type Piece = {
  column: number
  originalLine: number
}

// pieces[compiledLine] = the pieces of that line (lines start at 1, so pieces[0] is empty).
export type LineMap = Piece[][]

const BASE64_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

// Turns the map's "mappings" text into a LineMap.
// Lines of compiled code are separated by ";", pieces of one line by ",".
export function readMappings(mappings: string): LineMap {
  const lineMap: LineMap = [[]]
  // In the packed text, each number is "how much it changed since the last piece".
  // The original line keeps counting across all lines; the column starts again on each line.
  let originalLine = 0
  for (const lineText of mappings.split(';')) {
    const pieces: Piece[] = []
    let column = 0
    for (const pieceText of lineText.split(',')) {
      if (pieceText === '') {
        continue
      }
      // The numbers are: column, source file, original line, original column (, name).
      const numbers = readNumbers(pieceText)
      column += numbers[0]
      if (numbers.length >= 4) {
        originalLine += numbers[2]
        pieces.push({ column: column, originalLine: originalLine + 1 }) // +1: the map counts from 0
      }
    }
    lineMap.push(pieces)
  }
  return lineMap
}

// Returns the learner's line for a compiled line and column, or 0 if we don't know.
export function findOriginalLine(lineMap: LineMap, compiledLine: number, compiledColumn: number): number {
  const pieces = lineMap[compiledLine]
  if (!pieces || pieces.length === 0) {
    return 0
  }
  // The last piece that starts at or before the column is the one with the error.
  let found = pieces[0]
  for (const piece of pieces) {
    if (piece.column <= compiledColumn) {
      found = piece
    }
  }
  return found.originalLine
}

// Reads the numbers in one piece, like "AAgBC" → [0, 0, 16, 1].
// Each letter holds 5 bits of a number, plus one bit that says "the number goes on".
// The lowest bit of the finished number says whether it's negative.
function readNumbers(pieceText: string): number[] {
  const numbers: number[] = []
  let value = 0
  let shift = 0
  for (const letter of pieceText) {
    const digit = BASE64_LETTERS.indexOf(letter)
    value += (digit & 31) << shift
    if (digit & 32) {
      shift += 5 // the number goes on in the next letter
      continue
    }
    const isNegative = (value & 1) === 1
    value = value >> 1
    numbers.push(isNegative ? -value : value)
    value = 0
    shift = 0
  }
  return numbers
}
