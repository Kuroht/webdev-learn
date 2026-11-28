// The shapes of our data. These match the frontmatter in the content/ files.

export type Track = {
  id: string // same as the folder name, e.g. "html"
  title: string
  order: number
  description: string
  lessons: Lesson[] // sorted by order
}

export type Lesson = {
  id: string // e.g. "html-02-headings"
  title: string
  track: string // id of the track it belongs to
  order: number
  body: string // the Markdown text under the frontmatter
  challenge?: Challenge // reading-only lessons have no challenge
  quiz?: QuizQuestion[] // optional "Quick check" questions, shown after the text
}

// A multiple-choice question to check understanding ("What does the screen show?").
export type QuizQuestion = {
  question: string
  code?: string // optional code to read before answering
  options: string[]
  answer: number // which option is right: 0 = the first one
  explanation: string // why, shown after answering
}

export type Challenge = {
  instructions: string
  files: Record<string, string> // file name → starter code, e.g. { "index.html": "<body>…" }
  readonly?: string[] // file names the learner can't edit
  tailwind?: boolean // true = Tailwind classes work in the preview
  checks: Check[]
  hints?: string[]
  solution?: Record<string, string> // file name → solved code (only the files the learner changes)
}

// What we save on disk (main/progress.ts). Also used by the preload and the React app.
export type Progress = {
  completed: string[] // ids of finished lessons
  code: Record<string, Record<string, string>> // lesson id → { file name → the learner's code }
  lastLessonId: string // the lesson to reopen when the app starts ('' = none yet)
}

// One line in the console panel (from console.log, console.warn, … or an error).
export type ConsoleLine = {
  level: 'log' | 'info' | 'warn' | 'error'
  text: string
  location?: string // errors only: e.g. "script.js, line 3"
  explanation?: string // errors only: the plain-English version (from friendlyErrors.ts)
}

// The result of one check, sent back by the preview.
export type CheckResult = {
  passed: boolean
  description: string // what was checked, e.g. '<h1> says "Hello world"'
  detail: string // what actually happened, e.g. "It returned 6." ('' if nothing to add)
  message: string // the lesson's friendly help text, shown when it fails ('' if none)
}

// Every check has a type, an optional friendly message (shown when it fails)
// and an optional label (shown instead of the automatic description, e.g. "<h1> is red").
// The other fields depend on the type (selector, text, property, …).
// The checks run inside the preview (see the checker code in public/preview.html).
export type Check = {
  type: string
  message?: string
  label?: string
  [field: string]: unknown
}
