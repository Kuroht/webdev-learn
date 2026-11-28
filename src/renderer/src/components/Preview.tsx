import { useEffect, useRef, useState } from 'react'
import type { Check, CheckResult, ConsoleLine } from '../types'
import { buildPageParts } from '../runners/buildPage'
import { explainError } from '../runners/friendlyErrors'
import { findOriginalLine, type LineMap } from '../runners/sourceMap'

type PreviewProps = {
  lessonId: string
  files: Record<string, string>
  checks: Check[]
  useTailwind: boolean
  onRunStart: (runFiles: Record<string, string>) => void // a new run begins with these files
  onConsoleLine: (line: ConsoleLine) => void
  onCheckResults: (results: CheckResult[]) => void
}

// How long to wait after the last key press before updating the preview.
const TYPING_DELAY_MS = 400
// If the checks haven't answered by then, the code is probably stuck (an endless loop).
// (Generous, because the checks wait for timers and fetches to finish first.)
const TIMEOUT_MS = 8000

// Widths the learner can view their page at, to try out media queries and md: classes.
// (Written out in full, so Tailwind finds the class names.)
const PREVIEW_SIZES = [
  { name: 'Full', widthClass: 'w-full' },
  { name: 'Tablet', widthClass: 'w-[768px]' },
  { name: 'Phone', widthClass: 'w-[375px]' }
]

// Shows the learner's page in a sandboxed iframe and passes its console output
// and check results up to the parent.
function Preview(props: PreviewProps) {
  const { lessonId, files, checks, useTailwind, onRunStart, onConsoleLine, onCheckResults } = props
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [runFiles, setRunFiles] = useState(files) // the files the iframe is showing
  const [runNumber, setRunNumber] = useState(0)
  const [isStopped, setIsStopped] = useState(false) // true after a timeout
  const [sizeName, setSizeName] = useState('Full') // one of PREVIEW_SIZES
  // React lessons: how many times each component drew in this run, e.g. { App: 3 }
  const [drawCounts, setDrawCounts] = useState<Record<string, number>>({})

  // Refs keep values between renders without redrawing the screen.
  const timeoutRef = useRef<number | undefined>(undefined)
  const sentRunNumberRef = useRef(-1) // the last run we sent code for
  const compileErrorCountRef = useRef(0) // type/syntax errors found while compiling this run
  const lineMapsRef = useRef<Record<string, LineMap>>({}) // this run's line maps (TS/JSX files)

  // Wait until typing stops, then start a new run.
  // If another key is pressed first, React cancels the timer (the "return" below).
  useEffect(() => {
    if (files === runFiles) {
      return
    }
    const timer = setTimeout(() => {
      onRunStart(files)
      setIsStopped(false)
      setDrawCounts({}) // a new run counts from zero
      setRunFiles(files)
      setRunNumber((number) => number + 1)
    }, TYPING_DELAY_MS)
    return () => clearTimeout(timer)
  }, [files])

  // Stop the timeout timer when this component goes away (e.g. another lesson is opened).
  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  // Listen for messages, but only from OUR iframe.
  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.source !== iframeRef.current?.contentWindow) {
        return
      }
      const data = event.data
      if (data?.type === 'draws' && typeof data.counts === 'object' && data.counts !== null) {
        setDrawCounts({ ...data.counts })
      }
      if (data?.type === 'console') {
        const text = String(data.text)
        // React reports many mistakes with console.error, so explain those too.
        const explanation = data.level === 'error' ? explainError(text) : ''
        onConsoleLine({ level: data.level, text: text, explanation: explanation })
      }
      if (data?.type === 'error') {
        const message = String(data.message)
        onConsoleLine({
          level: 'error',
          text: message,
          location: addLearnerLine(String(data.location ?? ''), data.file, data.compiledLine, data.compiledColumn),
          explanation: explainError(message)
        })
      }
      if (data?.type === 'checks' && Array.isArray(data.results)) {
        clearTimeout(timeoutRef.current) // the code finished in time
        onCheckResults(addAppCheckResults(checks, data.results, compileErrorCountRef.current, runFiles))
      }
    }
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [checks, runFiles, onConsoleLine, onCheckResults])

  // Errors come with the file and the line of the code that ran. For compiled files
  // (TypeScript, JSX, React modules) that isn't the learner's line, so we look it up:
  // "App.jsx" becomes "App.jsx, line 5". Other files keep the location the preview gave.
  function addLearnerLine(location: string, file: unknown, compiledLine: unknown, compiledColumn: unknown): string {
    const lineMap = lineMapsRef.current[String(file)]
    if (!lineMap || typeof compiledLine !== 'number' || typeof compiledColumn !== 'number') {
      return location
    }
    const line = findOriginalLine(lineMap, compiledLine, compiledColumn)
    if (line === 0) {
      return String(file)
    }
    return file + ', line ' + line
  }

  function handleTimeout() {
    setIsStopped(true) // removes the iframe, which stops the stuck code
    onConsoleLine({
      level: 'error',
      text: 'Your code took too long to finish, so it was stopped.',
      explanation: 'Is there a loop that never ends? Check that the loop\'s condition becomes false at some point.'
    })
    onCheckResults([
      {
        passed: false,
        description: 'Your code finishes running',
        detail: 'It was still running after ' + TIMEOUT_MS / 1000 + ' seconds.',
        message: ''
      }
    ])
  }

  function showBuildProblem(errorText: string) {
    onConsoleLine({
      level: 'error',
      text: errorText,
      explanation: 'Something went wrong while preparing your code. Change it a little to try again.'
    })
    onCheckResults([{ passed: false, description: 'Your code could be prepared', detail: '', message: '' }])
  }

  // preview.html has loaded: build the page and send it, with the checks to run.
  async function handleLoad() {
    // The load event can fire again after the page replaces itself. Send each run only once.
    const thisRun = runNumber
    if (sentRunNumberRef.current === thisRun) {
      return
    }
    sentRunNumberRef.current = thisRun

    let parts
    try {
      parts = await buildPageParts(lessonId, runFiles, useTailwind)
    } catch (error) {
      // Never leave the learner stuck on "Checking your code…".
      showBuildProblem(String(error))
      return
    }
    // While TypeScript was compiling, the learner may have typed again: a newer run took over.
    if (sentRunNumberRef.current !== thisRun) {
      return
    }

    compileErrorCountRef.current = parts.compileErrors.length
    lineMapsRef.current = parts.lineMaps
    for (const error of parts.compileErrors) {
      onConsoleLine({
        level: 'error',
        text: error.message,
        location: error.file + ', line ' + error.line,
        explanation: error.explanation
      })
    }

    // Some checks are decided here in the app, not in the iframe (see APP_CHECK_TYPES).
    const iframeChecks = checks.filter((check) => !APP_CHECK_TYPES.includes(check.type))
    const message = {
      type: 'run',
      html: parts.html,
      css: parts.css,
      js: parts.js,
      jsFile: parts.jsFile,
      setupCode: parts.setupCode,
      tailwindScript: parts.tailwindScript,
      reactRuntime: parts.reactRuntime,
      modules: parts.modules,
      testRuntime: parts.testRuntime,
      testFiles: parts.testFiles,
      checks: iframeChecks
    }
    // "*" is needed because a sandboxed page has no normal address to send to.
    iframeRef.current?.contentWindow?.postMessage(message, '*')

    clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(handleTimeout, TIMEOUT_MS)
  }

  if (isStopped) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center text-sm text-gray-500">
        The preview was stopped because your code took too long.
        <br />
        Change your code to try again.
      </div>
    )
  }

  // Changing the size only changes the iframe's width: the page doesn't run again.
  const size = PREVIEW_SIZES.find((item) => item.name === sizeName) ?? PREVIEW_SIZES[0]

  return (
    <div className="flex h-full flex-col">
      <PreviewSizeBar selectedName={sizeName} onSelect={setSizeName} drawCounts={drawCounts} />
      {/* overflow-auto: the tablet width can be wider than this column, so it scrolls sideways */}
      <div className="min-h-0 flex-1 overflow-auto bg-gray-200 dark:bg-gray-800">
        {/*
          key={runNumber}: every run gets a brand new iframe, so old code can't leave anything behind.
          sandbox="allow-scripts" (without allow-same-origin): scripts run, but can't reach the app.
          allow-forms: without it, the browser blocks forms before the "submit" event even fires,
          so form lessons couldn't work. It's still safe: preview.html cancels unhandled submits,
          and the main process stops the preview from loading any other page.
        */}
        <iframe
          key={runNumber}
          ref={iframeRef}
          src="./preview.html"
          sandbox="allow-scripts allow-forms"
          onLoad={handleLoad}
          title="Preview of your page"
          className={'mx-auto block h-full bg-white ' + size.widthClass}
        />
      </div>
    </div>
  )
}

type PreviewSizeBarProps = {
  selectedName: string
  onSelect: (name: string) => void
  drawCounts: Record<string, number>
}

// The "Full / Tablet / Phone" buttons above the preview.
function PreviewSizeBar(props: PreviewSizeBarProps) {
  return (
    <div className="flex items-center gap-1 border-b border-gray-300 px-2 py-1 text-xs dark:border-gray-700">
      <span className="mr-1 text-gray-500 dark:text-gray-400">View as:</span>
      {PREVIEW_SIZES.map((size) => {
        let colors = 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
        if (size.name === props.selectedName) {
          colors = 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100'
        }
        return (
          <button
            key={size.name}
            onClick={() => props.onSelect(size.name)}
            className={'rounded px-2 py-0.5 ' + colors}
          >
            {size.name}
          </button>
        )
      })}
      <DrawCounter drawCounts={props.drawCounts} />
    </div>
  )
}

// React lessons: "Draws: App ×3 · LikeButton ×1" - how many times each component drew.
// It makes the invisible visible: you can SEE that a click draws App again, or that
// memo / useCallback stopped a component from drawing again.
function DrawCounter({ drawCounts }: { drawCounts: Record<string, number> }) {
  const names = Object.keys(drawCounts)
  if (names.length === 0) {
    return null
  }
  const parts: string[] = []
  for (const name of names) {
    parts.push(name + ' ×' + drawCounts[name])
  }
  return (
    <span
      title="How many times each component has drawn (rendered) since the code last changed"
      className="ml-auto truncate pl-2 text-gray-500 dark:text-gray-400"
    >
      🖌 Draws: <span className="font-mono text-gray-700 dark:text-gray-200">{parts.join(' · ')}</span>
    </span>
  )
}

// Checks the app decides itself, because the iframe can't:
// - no-type-errors: the type errors come from the compiler, here in the app.
// - code-includes: looks at the learner's own code, as they wrote it.
const APP_CHECK_TYPES = ['no-type-errors', 'code-includes']

// Puts the app's check results back in the lesson's order, between the iframe's results.
function addAppCheckResults(
  checks: Check[],
  iframeResults: CheckResult[],
  typeErrorCount: number,
  files: Record<string, string>
): CheckResult[] {
  const allResults: CheckResult[] = []
  let iframeIndex = 0
  for (const check of checks) {
    if (check.type === 'no-type-errors') {
      allResults.push(checkNoTypeErrors(check, typeErrorCount))
    } else if (check.type === 'code-includes') {
      allResults.push(checkCodeIncludes(check, files))
    } else {
      allResults.push(iframeResults[iframeIndex])
      iframeIndex++
    }
  }
  return allResults
}

// (typeErrorCount counts every compile error; only TypeScript lessons use this check.)
function checkNoTypeErrors(check: Check, typeErrorCount: number): CheckResult {
  return {
    passed: typeErrorCount === 0,
    description: typeof check.label === 'string' ? check.label : 'No type errors',
    detail: typeErrorCount === 0 ? '' : 'Found ' + typeErrorCount + ' - see the console and the red lines in the editor.',
    message: check.message ?? ''
  }
}

// { type: code-includes, text: "setTimeout", file: "script.js" (optional: any file) }
// For things the page can't show, like "you used setTimeout".
function checkCodeIncludes(check: Check, files: Record<string, string>): CheckResult {
  const text = String(check.text ?? '')
  let passed = false
  for (const fileName in files) {
    const isRightFile = check.file === undefined || check.file === fileName
    if (isRightFile && files[fileName].includes(text)) {
      passed = true
    }
  }
  const where = typeof check.file === 'string' ? check.file : 'Your code'
  return {
    passed: passed,
    description: typeof check.label === 'string' ? check.label : where + ' uses ' + text,
    detail: '',
    message: check.message ?? ''
  }
}

export default Preview
