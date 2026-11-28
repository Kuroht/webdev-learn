import { useState } from 'react'
import type { CheckResult, ConsoleLine, Lesson } from '../types'
import LessonView from './LessonView'
import CodeEditor from './CodeEditor'
import Preview from './Preview'
import ResultsPanel from './ResultsPanel'

type LessonPageProps = {
  lesson: Lesson
  savedFiles: Record<string, string> | undefined // the learner's code from last time, if any
  isCompleted: boolean
  onCodeChanged: (files: Record<string, string>) => void // save it
  onCompleted: () => void // every check passed (or "Mark as done" was clicked)
  onNext: (() => void) | undefined // undefined after the very last lesson
}

// Everything to the right of the sidebar for one lesson.
// App draws it with key={lesson.id}, so switching lessons starts it fresh
// with that lesson's saved code (or its starter code).
function LessonPage({ lesson, savedFiles, isCompleted, onCodeChanged, onCompleted, onNext }: LessonPageProps) {
  const challenge = lesson.challenge
  const [files, setFiles] = useState(() => getStartFiles(challenge?.files ?? {}, savedFiles))

  const [consoleLines, setConsoleLines] = useState<ConsoleLine[]>([])
  const [checkResults, setCheckResults] = useState<CheckResult[] | null>(null)

  function handleCodeChange(fileName: string, code: string) {
    // Copy the old files and replace just the one that changed.
    // (Using "oldFiles" makes sure we always start from the newest version.)
    setFiles((oldFiles) => ({ ...oldFiles, [fileName]: code }))
  }

  // A new run starts after the learner stops typing: a good moment to save the code.
  function handleRunStart(runFiles: Record<string, string>) {
    setConsoleLines([])
    setCheckResults(null) // null shows "Checking your code…"
    onCodeChanged(runFiles)
  }

  // Back to the starter code. The preview then runs again and saves it.
  function handleResetCode() {
    const isSure = window.confirm('Go back to the starter code? Your changes in this lesson will be lost.')
    if (isSure && challenge) {
      setFiles(challenge.files)
    }
  }

  function handleCheckResults(results: CheckResult[]) {
    setCheckResults(results)
    const allPassed = results.length > 0 && results.every((result) => result.passed)
    if (allPassed) {
      onCompleted()
    }
  }

  function handleConsoleLine(line: ConsoleLine) {
    // Add the new line at the end of the list.
    setConsoleLines((oldLines) => [...oldLines, line])
  }

  return (
    // <> … </> groups two columns without adding an extra box around them.
    <>
      {/* Middle column: lesson text on top, code editor below */}
      <main className="flex min-w-0 flex-1 flex-col">
        <section className="h-1/2 overflow-hidden border-b border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-900">
          <LessonView lesson={lesson} />
        </section>
        <section className="h-1/2">
          {challenge ? (
            <CodeEditor
              lessonId={lesson.id}
              files={files}
              readonlyFiles={challenge.readonly ?? []}
              onChange={handleCodeChange}
              onReset={handleResetCode}
            />
          ) : (
            <p className="flex h-full items-center justify-center bg-gray-800 text-sm text-gray-400">
              This lesson has no code to write.
            </p>
          )}
        </section>
      </main>

      {/* Right column: live preview on top, console and check results below */}
      <div className="flex w-2/5 shrink-0 flex-col border-l border-gray-300 dark:border-gray-700">
        <section className="h-3/5 bg-white dark:bg-gray-900">
          {challenge ? (
            <Preview
              lessonId={lesson.id}
              files={files}
              checks={challenge.checks}
              useTailwind={challenge.tailwind === true}
              onRunStart={handleRunStart}
              onConsoleLine={handleConsoleLine}
              onCheckResults={handleCheckResults}
            />
          ) : (
            <p className="p-4 text-sm text-gray-400">This lesson has no preview.</p>
          )}
        </section>
        <section className="h-2/5 overflow-auto border-t border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-900">
          <ResultsPanel
            hasChallenge={challenge !== undefined}
            isCompleted={isCompleted}
            checkResults={checkResults}
            consoleLines={consoleLines}
            onMarkDone={onCompleted}
            onNext={onNext}
          />
        </section>
      </div>
    </>
  )
}

// Use the saved code for each starter file, if there is some.
// Only the starter's file names count: if the lesson file changed since last time,
// new files get their starter code and removed files are dropped.
function getStartFiles(
  starterFiles: Record<string, string>,
  savedFiles: Record<string, string> | undefined
): Record<string, string> {
  const startFiles: Record<string, string> = {}
  for (const fileName in starterFiles) {
    const savedCode = savedFiles?.[fileName]
    if (savedCode !== undefined) {
      startFiles[fileName] = savedCode
    } else {
      startFiles[fileName] = starterFiles[fileName]
    }
  }
  return startFiles
}

export default LessonPage
