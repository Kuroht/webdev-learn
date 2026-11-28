import { useState } from 'react'
import Markdown from 'react-markdown'
import type { Lesson, QuizQuestion } from '../types'

type LessonViewProps = {
  lesson: Lesson
}

// The top of the middle column: lesson text, then the challenge and its hints.
// Because LessonPage starts fresh for each lesson, the hints are hidden again too.
function LessonView({ lesson }: LessonViewProps) {
  return (
    // A column: the lesson text scrolls (flex-1), the challenge stays pinned below it.
    <div className="flex h-full flex-col">
      {/* min-h-0 lets this part shrink and scroll instead of pushing the challenge away */}
      <div className="min-h-0 flex-1 overflow-y-auto p-6">
        {/* "prose" styles the Markdown. The prose-code classes hide the ` marks
            the plugin adds around inline code, which confuse beginners. */}
        <article className="prose prose-sm max-w-none dark:prose-invert prose-code:before:content-none prose-code:after:content-none">
          <Markdown>{lesson.body}</Markdown>
        </article>
        {lesson.quiz && lesson.quiz.length > 0 && <Quiz questions={lesson.quiz} />}
      </div>

      {/* Always visible, so the learner never has to scroll to find the task.
          With many hints open it can grow to half the pane, then it scrolls too. */}
      {lesson.challenge && (
        <div className="max-h-[50%] shrink-0 overflow-y-auto border-t border-gray-200 px-6 py-3 dark:border-gray-700">
          <ChallengeBox
            instructions={lesson.challenge.instructions}
            hints={lesson.challenge.hints ?? []}
            solution={lesson.challenge.solution ?? {}}
          />
        </div>
      )}
    </div>
  )
}

type ChallengeBoxProps = {
  instructions: string
  hints: string[]
  solution: Record<string, string>
}

function ChallengeBox({ instructions, hints, solution }: ChallengeBoxProps) {
  return (
    <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
      <h3 className="text-sm font-bold text-blue-800 dark:text-blue-300">Your challenge</h3>
      <p className="mt-1 text-sm text-blue-900 dark:text-blue-100">{instructions}</p>
      <Hints hints={hints} solution={solution} />
    </div>
  )
}

type HintsProps = {
  hints: string[]
  solution: Record<string, string>
}

// Shows the hints one at a time, so the learner can try before seeing more help.
// After the last hint, the solution can be shown too.
function Hints({ hints, solution }: HintsProps) {
  const [shownCount, setShownCount] = useState(0)

  const shownHints = hints.slice(0, shownCount)
  const hasMoreHints = shownCount < hints.length
  const hasSolution = Object.keys(solution).length > 0

  if (hints.length === 0 && !hasSolution) {
    return null
  }

  return (
    <div className="mt-3">
      {shownHints.map((hint, index) => (
        <p key={index} className="mt-2 rounded bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">
          💡 {hint}
        </p>
      ))}

      {hasMoreHints && (
        <button
          type="button"
          onClick={() => setShownCount(shownCount + 1)}
          className="mt-2 text-sm font-medium text-blue-700 hover:underline dark:text-blue-300"
        >
          {shownCount === 0 ? 'Show a hint' : 'Show another hint'}
        </button>
      )}

      {!hasMoreHints && hasSolution && <Solution solution={solution} />}
    </div>
  )
}

// A "Show the solution" button. The solution opens in a window over the app,
// because the challenge box is too small for code.
// The learner reads it and types it themselves: their own code is never replaced.
function Solution({ solution }: { solution: Record<string, string> }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mt-2 block text-sm font-medium text-blue-700 hover:underline dark:text-blue-300"
      >
        Still stuck? Show the solution
      </button>
      {isOpen && <SolutionWindow solution={solution} onClose={() => setIsOpen(false)} />}
    </>
  )
}

type SolutionWindowProps = {
  solution: Record<string, string>
  onClose: () => void
}

function SolutionWindow({ solution, onClose }: SolutionWindowProps) {
  return (
    // The dark see-through layer covers the whole app. Clicking it closes the window.
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-8">
      {/* stopPropagation: a click inside the window shouldn't reach the dark layer and close it */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="max-h-full w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl dark:bg-gray-900"
      >
        <h2 className="text-lg font-bold">Solution</h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          Here's one way to solve it. Compare it with your code, then try typing it yourself.
        </p>
        {Object.keys(solution).map((fileName) => (
          <div key={fileName} className="mt-4">
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-300">{fileName}</p>
            <pre className="mt-1 overflow-x-auto rounded bg-gray-900 p-3 text-sm text-gray-100 dark:bg-black">
              {solution[fileName]}
            </pre>
          </div>
        ))}
        <button
          type="button"
          onClick={onClose}
          className="mt-4 rounded bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Close
        </button>
      </div>
    </div>
  )
}

// "Quick check": questions to see if the idea really clicked, before (or after) coding.
// They don't count for finishing the lesson. Wrong answers can be changed.
function Quiz({ questions }: { questions: QuizQuestion[] }) {
  return (
    <section className="mt-8 border-t border-gray-200 pt-4 dark:border-gray-700">
      <h2 className="text-lg font-bold">Quick check</h2>
      {questions.map((question, index) => (
        <QuizCard key={index} question={question} />
      ))}
    </section>
  )
}

function QuizCard({ question }: { question: QuizQuestion }) {
  const [chosenIndex, setChosenIndex] = useState(-1) // -1 = not answered yet

  const hasAnswered = chosenIndex !== -1
  const isRight = chosenIndex === question.answer

  return (
    <div className="mt-4 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
      <p className="text-sm font-medium">{question.question}</p>
      {question.code && (
        <pre className="mt-2 overflow-x-auto rounded bg-gray-900 p-3 text-xs text-gray-100">{question.code}</pre>
      )}
      <div className="mt-3 flex flex-col gap-2">
        {question.options.map((option, index) => (
          <QuizOption
            key={index}
            text={option}
            isChosen={index === chosenIndex}
            isRight={index === question.answer}
            onClick={() => setChosenIndex(index)}
          />
        ))}
      </div>
      {hasAnswered && (
        <p className={'mt-3 text-sm ' + (isRight ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400')}>
          {isRight ? '✅ Right! ' : '❌ Not quite. Try another answer. '}
          {isRight && <span className="text-gray-700 dark:text-gray-300">{question.explanation}</span>}
        </p>
      )}
    </div>
  )
}

type QuizOptionProps = {
  text: string
  isChosen: boolean
  isRight: boolean
  onClick: () => void
}

function QuizOption({ text, isChosen, isRight, onClick }: QuizOptionProps) {
  let colors = 'border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800'
  if (isChosen && isRight) {
    colors = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950'
  }
  if (isChosen && !isRight) {
    colors = 'border-red-400 bg-red-50 dark:bg-red-950'
  }
  return (
    <button type="button" onClick={onClick} className={'rounded border px-3 py-2 text-left text-sm ' + colors}>
      {text}
    </button>
  )
}

export default LessonView
