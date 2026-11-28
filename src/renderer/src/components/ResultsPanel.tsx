import type { CheckResult, ConsoleLine } from '../types'

type ResultsPanelProps = {
  hasChallenge: boolean
  isCompleted: boolean
  checkResults: CheckResult[] | null // null = still checking
  consoleLines: ConsoleLine[]
  onMarkDone: () => void
  onNext: (() => void) | undefined // undefined after the very last lesson
}

// The bottom-right box: check results first, then the console.
function ResultsPanel(props: ResultsPanelProps) {
  const { hasChallenge, isCompleted, checkResults, consoleLines, onMarkDone, onNext } = props

  return (
    <div className="p-4">
      {hasChallenge ? (
        <CheckList checkResults={checkResults} onNext={onNext} />
      ) : (
        <ReadingDone isCompleted={isCompleted} onMarkDone={onMarkDone} onNext={onNext} />
      )}

      <div className="mt-4">
        <ConsoleList consoleLines={consoleLines} />
      </div>
    </div>
  )
}

// The console: what console.log printed, and errors. Also used by the Playground.
export function ConsoleList({ consoleLines }: { consoleLines: ConsoleLine[] }) {
  return (
    <>
      <h2 className="text-xs font-bold uppercase tracking-wide text-gray-500">Console</h2>
      {consoleLines.length === 0 ? (
        <p className="mt-2 text-sm text-gray-400">
          Nothing here yet. Use console.log("hello") in JavaScript to print something.
        </p>
      ) : (
        <ul className="mt-2 font-mono text-sm">
          {consoleLines.map((line, index) => (
            <ConsoleRow key={index} line={line} />
          ))}
        </ul>
      )}
    </>
  )
}

type CheckListProps = {
  checkResults: CheckResult[] | null
  onNext: (() => void) | undefined
}

function CheckList({ checkResults, onNext }: CheckListProps) {
  if (checkResults === null) {
    return <p className="text-sm text-gray-400">Checking your code…</p>
  }

  const passedCount = checkResults.filter((result) => result.passed).length
  const allPassed = passedCount === checkResults.length

  return (
    <div>
      {allPassed ? (
        <div className="mb-3 flex items-center rounded-lg bg-emerald-100 px-3 py-2 font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          🎉 Well done! Every check passed.
          {onNext && <NextButton onNext={onNext} />}
        </div>
      ) : (
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">
          Checks: {passedCount} of {checkResults.length} passed
        </h2>
      )}

      <ul className="space-y-1">
        {checkResults.map((result, index) => (
          <CheckRow key={index} result={result} />
        ))}
      </ul>
    </div>
  )
}

type ReadingDoneProps = {
  isCompleted: boolean
  onMarkDone: () => void
  onNext: (() => void) | undefined
}

// Lessons without a challenge: the learner says when they're done reading.
function ReadingDone({ isCompleted, onMarkDone, onNext }: ReadingDoneProps) {
  if (!isCompleted) {
    return (
      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
        Finished reading?
        <button
          type="button"
          onClick={onMarkDone}
          className="ml-3 rounded bg-blue-600 px-3 py-1 font-medium text-white hover:bg-blue-700"
        >
          Mark as done
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center rounded-lg bg-emerald-100 px-3 py-2 font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
      ✔ Done!
      {onNext && <NextButton onNext={onNext} />}
    </div>
  )
}

function NextButton({ onNext }: { onNext: () => void }) {
  return (
    <button
      type="button"
      onClick={onNext}
      className="ml-auto rounded bg-emerald-600 px-3 py-1 text-sm text-white hover:bg-emerald-700"
    >
      Next lesson →
    </button>
  )
}

function CheckRow({ result }: { result: CheckResult }) {
  if (result.passed) {
    return (
      <li className="text-sm text-emerald-700 dark:text-emerald-400">
        ✅ {result.description}
      </li>
    )
  }

  return (
    <li className="text-sm text-gray-800 dark:text-gray-200">
      ❌ {result.description}
      {result.detail && <p className="ml-6 text-red-700 dark:text-red-400">{result.detail}</p>}
      {result.message && <p className="ml-6 text-gray-500">{result.message}</p>}
    </li>
  )
}

// An error: where it happened, the plain-English explanation, then the original message.
function ErrorRow({ line }: { line: ConsoleLine }) {
  return (
    <li className="border-b border-gray-200 bg-red-50 px-2 py-1 text-red-700 dark:border-gray-700 dark:bg-red-950 dark:text-red-300">
      {line.location && <span className="font-bold">{line.location}: </span>}
      {line.explanation ? (
        <>
          <span className="font-sans">{line.explanation}</span>
          <div className="text-xs text-red-500 dark:text-red-400">{line.text}</div>
        </>
      ) : (
        <span>{line.text}</span>
      )}
    </li>
  )
}

function ConsoleRow({ line }: { line: ConsoleLine }) {
  if (line.level === 'error') {
    return <ErrorRow line={line} />
  }

  let colors = 'text-gray-800 dark:text-gray-200'
  if (line.level === 'info') {
    colors = 'text-blue-700 dark:text-blue-300'
  }
  if (line.level === 'warn') {
    colors = 'bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
  }

  return (
    <li className={`whitespace-pre-wrap border-b border-gray-200 px-2 py-1 dark:border-gray-700 ${colors}`}>
      {line.text}
    </li>
  )
}

export default ResultsPanel
