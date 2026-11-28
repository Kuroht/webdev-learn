import frontMatter from 'front-matter'
import type { Challenge, Lesson, QuizQuestion, Track } from './types'

// Vite finds these files when the app is built and puts their text inside the app.
// So adding a lesson = adding a file, and everything works offline.
// Result: { "../../../content/html/_track.md": "---\nid: html\n…", … }
const trackFiles = import.meta.glob<string>('../../../content/*/_track.md', {
  query: '?raw',
  import: 'default',
  eager: true
})

const lessonFiles = import.meta.glob<string>(
  ['../../../content/*/*.md', '!../../../content/*/_track.md'],
  { query: '?raw', import: 'default', eager: true }
)

// The header (frontmatter) of a _track.md file.
type TrackHeader = {
  id: string
  title: string
  order: number
  description: string
}

// The header (frontmatter) of a lesson file.
type LessonHeader = {
  id: string
  title: string
  track: string
  order: number
  challenge?: Challenge
  quiz?: QuizQuestion[]
}

// "../../../content/html/02-headings.md" → "html"
function getFolderName(path: string): string {
  const parts = path.split('/')
  return parts[parts.length - 2]
}

function readTracks(): Track[] {
  const tracks: Track[] = []
  for (const path in trackFiles) {
    const header = frontMatter<TrackHeader>(trackFiles[path]).attributes
    if (header.id !== getFolderName(path)) {
      console.warn(`${path}: id "${header.id}" should match the folder name.`)
    }
    tracks.push({ ...header, lessons: [] })
  }
  return tracks
}

function readLesson(path: string): Lesson | null {
  const parsed = frontMatter<LessonHeader>(lessonFiles[path])
  const header = parsed.attributes

  if (!header.id || !header.title || header.order === undefined) {
    console.warn(`${path}: needs an id, a title and an order. Skipped.`)
    return null
  }
  if (header.track !== getFolderName(path)) {
    console.warn(`${path}: track "${header.track}" should match the folder name.`)
  }

  warnAboutQuiz(path, header.quiz)
  return { ...header, track: getFolderName(path), body: parsed.body }
}

// A mistake in a quiz shouldn't break the app, but the lesson writer should hear about it.
function warnAboutQuiz(path: string, quiz: QuizQuestion[] | undefined): void {
  if (quiz === undefined) {
    return
  }
  for (const question of quiz) {
    const hasOptions = Array.isArray(question.options) && question.options.length >= 2
    if (!hasOptions || !(question.answer >= 0 && question.answer < question.options.length)) {
      console.warn(`${path}: quiz question "${question.question}" needs 2+ options and a valid answer number.`)
    }
  }
}

function loadTracks(): Track[] {
  const tracks = readTracks()
  const seenIds = new Set<string>()

  for (const path in lessonFiles) {
    const lesson = readLesson(path)
    if (lesson === null) {
      continue
    }
    if (seenIds.has(lesson.id)) {
      console.warn(`${path}: the id "${lesson.id}" is used by another lesson too.`)
    }
    seenIds.add(lesson.id)

    const track = tracks.find((t) => t.id === lesson.track)
    if (track === undefined) {
      console.warn(`${path}: the folder has no _track.md. Skipped.`)
      continue
    }
    track.lessons.push(lesson)
  }

  // Put tracks and lessons in the order written in their files.
  tracks.sort((a, b) => a.order - b.order)
  for (const track of tracks) {
    track.lessons.sort((a, b) => a.order - b.order)
  }
  return tracks
}

// Loaded once when the app starts.
export const tracks: Track[] = loadTracks()

// Finds a lesson by its id in any track. Returns undefined if there is none.
export function findLesson(lessonId: string): Lesson | undefined {
  for (const track of tracks) {
    for (const lesson of track.lessons) {
      if (lesson.id === lessonId) {
        return lesson
      }
    }
  }
  return undefined
}

// A lesson can be opened if it's the first of its track, or the one before it is completed.
// (All tracks are open from the start.)
export function isLessonUnlocked(lessonId: string, completed: string[]): boolean {
  for (const track of tracks) {
    const index = track.lessons.findIndex((lesson) => lesson.id === lessonId)
    if (index === 0) {
      return true
    }
    if (index > 0) {
      const previousLesson = track.lessons[index - 1]
      return completed.includes(previousLesson.id)
    }
  }
  return false
}

// The lesson after this one: the next in its track, or the first of the next track.
// Returns '' after the very last lesson.
export function getNextLessonId(lessonId: string): string {
  const allLessons = tracks.flatMap((track) => track.lessons)
  const index = allLessons.findIndex((lesson) => lesson.id === lessonId)
  if (index === -1 || index === allLessons.length - 1) {
    return ''
  }
  return allLessons[index + 1].id
}

// The very first lesson of the first track, shown when the app opens.
export function getFirstLessonId(): string {
  for (const track of tracks) {
    if (track.lessons.length > 0) {
      return track.lessons[0].id
    }
  }
  return ''
}
