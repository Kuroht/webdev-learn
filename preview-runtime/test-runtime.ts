// The test tools for the testing lessons, running inside the preview: the same libraries real
// projects use (Vitest's expect and vi.fn, Testing Library, user-event, jest-dom), plus a small
// runner for describe / it, written here.
// `npm run build:react-runtime` bundles this file into preview-runtime/dist/test-runtime.js.
// React itself is NOT inside: it's borrowed from the React runtime (see test-vite.config.ts).
import * as chai from 'chai'
import {
  ASYMMETRIC_MATCHERS_OBJECT,
  GLOBAL_EXPECT,
  JestAsymmetricMatchers,
  JestChaiExpect,
  JestExtend,
  customMatchers,
  getState,
  setState
} from '@vitest/expect'
import { clearAllMocks, fn, isMockFunction, resetAllMocks, restoreAllMocks, spyOn } from '@vitest/spy'
import * as matchers from '@testing-library/jest-dom/matchers'
import * as testingLibraryReact from '@testing-library/react'
import userEvent from '@testing-library/user-event'

// ---------- expect: built the same way Vitest builds it ----------
chai.use(JestExtend)
chai.use(JestChaiExpect)
chai.use(JestAsymmetricMatchers)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFunction = (...args: any[]) => any

function createExpect() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const expect: any = (value: unknown, message?: string) => {
    const state = getState(expect)
    setState({ assertionCalls: state.assertionCalls + 1 }, expect)
    return chai.expect(value, message)
  }
  Object.assign(expect, chai.expect)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Object.assign(expect, (globalThis as any)[ASYMMETRIC_MATCHERS_OBJECT])
  expect.getState = () => getState(expect)
  expect.setState = (state: object) => setState(state, expect)
  setState(
    {
      assertionCalls: 0,
      isExpectingAssertions: false,
      isExpectingAssertionsError: null,
      expectedAssertionsNumber: null,
      expectedAssertionsNumberErrorGen: null,
      testPath: '',
      currentTestName: ''
    },
    expect
  )
  // (JestExtend adds .extend to chai.expect while running; chai's own types don't know it.)
  const chaiExpect = chai.expect as unknown as { extend: (target: unknown, newMatchers: object) => void }
  expect.extend = (newMatchers: object) => chaiExpect.extend(expect, newMatchers)
  expect.extend(customMatchers)
  return expect
}

const expect = createExpect()
Object.defineProperty(globalThis, GLOBAL_EXPECT, { value: expect, writable: true, configurable: true })
// jest-dom: toBeInTheDocument, toHaveTextContent, toBeDisabled, …
expect.extend(matchers)

// ---------- vi ----------
// vi.mock(path, factory) is handled by the preview's module loader (preview.html):
// the loader gives the factory's result instead of the real file.
type MockFactory = () => unknown

const vi = {
  fn: fn,
  spyOn: spyOn,
  isMockFunction: isMockFunction,
  clearAllMocks: clearAllMocks,
  resetAllMocks: resetAllMocks,
  restoreAllMocks: restoreAllMocks,
  // Only for TypeScript: says "this imported function is a mock now". It returns the same thing.
  mocked<T>(item: T): T {
    return item
  },
  mock(path: string, factory: MockFactory): void {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(window as any).__previewMockModule(path, factory)
  }
}

// ---------- the runner: describe / it / beforeEach / afterEach ----------
type TestFunction = () => unknown

type Block = {
  names: string[] // the describe names around it, outside first
  beforeEach: TestFunction[]
  afterEach: TestFunction[]
  parent: Block | null
}

type RegisteredTest = {
  name: string // "useFetchProducts › loads the products"
  run: TestFunction
  block: Block
}

export type TestResult = {
  name: string
  passed: boolean
  error: string // '' when it passed
}

const TEST_TIMEOUT_MS = 2000
const registeredTests: RegisteredTest[] = []
const topBlock: Block = { names: [], beforeEach: [], afterEach: [], parent: null }
let currentBlock = topBlock

function describe(name: string, body: () => void): void {
  const block: Block = { names: [...currentBlock.names, name], beforeEach: [], afterEach: [], parent: currentBlock }
  currentBlock = block
  try {
    body()
  } finally {
    currentBlock = block.parent ?? topBlock
  }
}

function it(name: string, run: TestFunction): void {
  registeredTests.push({ name: [...currentBlock.names, name].join(' › '), run: run, block: currentBlock })
}

function beforeEach(run: TestFunction): void {
  currentBlock.beforeEach.push(run)
}

function afterEach(run: TestFunction): void {
  currentBlock.afterEach.push(run)
}

// The beforeEach functions from the outside in (afterEach: from the inside out).
function collectHooks(block: Block, kind: 'beforeEach' | 'afterEach'): TestFunction[] {
  const blocks: Block[] = []
  let current: Block | null = block
  while (current !== null) {
    blocks.unshift(current)
    current = current.parent
  }
  const hooks: TestFunction[] = []
  for (const item of blocks) {
    hooks.push(...item[kind])
  }
  if (kind === 'afterEach') {
    hooks.reverse()
  }
  return hooks
}

// A test that never finishes (an await that never resolves) fails after 2 seconds.
function withTimeout(promise: Promise<unknown>): Promise<unknown> {
  return new Promise((resolve, reject) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const realSetTimeout = (window as any).__previewRealSetTimeout ?? setTimeout
    realSetTimeout(() => reject(new Error('The test took longer than 2 seconds. Is something never finishing?')), TEST_TIMEOUT_MS)
    promise.then(resolve, reject)
  })
}

// The error's message, as plain text. Some messages contain colour codes meant for a
// terminal (like "\u001b[31m"); the app shows plain text, so we remove them.
function describeError(error: unknown): string {
  let message = String(error)
  if (error instanceof Error) {
    message = error.message
  }
  // eslint-disable-next-line no-control-regex
  return message.replace(/\u001b\[[0-9;]*m/g, '')
}

async function runOneTest(test: RegisteredTest): Promise<TestResult> {
  setState({ assertionCalls: 0, currentTestName: test.name }, expect)
  let error = ''
  try {
    for (const hook of collectHooks(test.block, 'beforeEach')) {
      await withTimeout(Promise.resolve().then(hook))
    }
    await withTimeout(Promise.resolve().then(test.run))
  } catch (caught) {
    error = describeError(caught)
  }
  try {
    for (const hook of collectHooks(test.block, 'afterEach')) {
      await hook()
    }
  } catch (caught) {
    error = error || describeError(caught)
  }
  // Remove what render() drew, so the next test starts with an empty page.
  testingLibraryReact.cleanup()
  return { name: test.name, passed: error === '', error: error }
}

// Runs the tests registered so far (those of ONE test file), one after another, then
// forgets them - so the next test file starts with no tests and no beforeEach.
export async function runAllTests(): Promise<TestResult[]> {
  const results: TestResult[] = []
  for (const test of registeredTests) {
    results.push(await runOneTest(test))
  }
  registeredTests.length = 0
  topBlock.beforeEach.length = 0
  topBlock.afterEach.length = 0
  return results
}

// What the lesson's test files can import.
const vitest = { describe, it, test: it, expect, vi, beforeEach, afterEach }

Object.defineProperty(window, '__previewTestModules', {
  value: {
    vitest: vitest,
    '@testing-library/react': testingLibraryReact,
    // __esModule: "a real module already", so `import userEvent from …` gets .default as it is.
    '@testing-library/user-event': { __esModule: true, default: userEvent, userEvent: userEvent },
    '@testing-library/jest-dom': {},
    '@testing-library/jest-dom/vitest': {}
  }
})
Object.defineProperty(window, '__previewRunAllTests', { value: runAllTests })
// For vi.mock(...) lines that the app moved to the top of a test file (see testFiles.ts).
Object.defineProperty(window, '__previewVi', { value: vi })
