import { useState } from 'react'
import type { Lesson, Track } from '../types'
import { isLessonUnlocked } from '../content'

// Props = the inputs this component gets from its parent (App).
type SidebarProps = {
  tracks: Track[]
  completed: string[] // ids of finished lessons
  selectedLessonId: string // '' while the playground is open
  isPlaygroundOpen: boolean
  onSelect: (lessonId: string) => void
  onOpenPlayground: () => void
  onBackup: () => void
  onRestore: () => void
  onResetProgress: () => void
}

type LessonStatus = 'completed' | 'unlocked' | 'locked'

// The left column: every track, with its lessons listed underneath.
function Sidebar(props: SidebarProps) {
  const { tracks, completed, selectedLessonId, onSelect } = props
  const [searchText, setSearchText] = useState('')

  let lessonCount = 0
  for (const track of tracks) {
    lessonCount += track.lessons.length
  }

  // While searching, only show the lessons whose title matches (and their tracks).
  const shownTracks: Track[] = []
  for (const track of tracks) {
    const lessons = findMatchingLessons(track, searchText)
    if (lessons.length > 0) {
      shownTracks.push({ ...track, lessons: lessons })
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-gray-200 p-3 dark:border-gray-700">
        <PlaygroundButton isOpen={props.isPlaygroundOpen} onClick={props.onOpenPlayground} />
        <input
          type="search"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search lessons…"
          className="mt-2 w-full rounded border border-gray-300 bg-white px-2 py-1 text-sm dark:border-gray-600 dark:bg-gray-800"
        />
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        {shownTracks.length === 0 && <p className="px-2 text-sm text-gray-500">No lessons match "{searchText}".</p>}
        {shownTracks.map((track) => (
          <div key={track.id} className="mb-4">
            <h2
              title={track.description}
              className="px-2 text-xs font-bold uppercase tracking-wide text-gray-500"
            >
              {track.title}
            </h2>

            <ul className="mt-1">
              {track.lessons.map((lesson) => (
                <li key={lesson.id}>
                  <LessonButton
                    title={lesson.title}
                    status={getStatus(lesson.id, completed)}
                    isSelected={lesson.id === selectedLessonId}
                    onClick={() => onSelect(lesson.id)}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-gray-200 p-3 text-xs text-gray-500 dark:border-gray-700">
        <p>{completed.length} of {lessonCount} lessons done</p>
        <div className="mt-1 flex gap-3">
          <button type="button" onClick={props.onBackup} title="Save your progress and code to a file" className="underline hover:text-blue-600">
            Back up
          </button>
          <button type="button" onClick={props.onRestore} title="Load progress from a backup file" className="underline hover:text-blue-600">
            Restore
          </button>
          <button type="button" onClick={props.onResetProgress} className="underline hover:text-red-600">
            Reset progress
          </button>
        </div>
      </div>
    </div>
  )
}

// Lessons whose title (or track name) contains the search text. Everything when it's empty.
function findMatchingLessons(track: Track, searchText: string): Lesson[] {
  const search = searchText.trim().toLowerCase()
  if (search === '' || track.title.toLowerCase().includes(search)) {
    return track.lessons
  }
  return track.lessons.filter((lesson) => lesson.title.toLowerCase().includes(search))
}

function PlaygroundButton({ isOpen, onClick }: { isOpen: boolean; onClick: () => void }) {
  let colors = 'border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800'
  if (isOpen) {
    colors = 'border-blue-300 bg-blue-100 text-blue-800 dark:border-blue-700 dark:bg-blue-900 dark:text-blue-100'
  }
  return (
    <button type="button" onClick={onClick} className={'w-full rounded border px-2 py-1.5 text-left text-sm font-medium ' + colors}>
      🧪 Playground
    </button>
  )
}

function getStatus(lessonId: string, completed: string[]): LessonStatus {
  if (completed.includes(lessonId)) {
    return 'completed'
  }
  if (isLessonUnlocked(lessonId, completed)) {
    return 'unlocked'
  }
  return 'locked'
}

type LessonButtonProps = {
  title: string
  status: LessonStatus
  isSelected: boolean
  onClick: () => void
}

// One lesson row: an icon for its status, then its title.
function LessonButton({ title, status, isSelected, onClick }: LessonButtonProps) {
  let colors = 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
  if (isSelected) {
    colors = 'bg-blue-100 font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-100'
  }
  if (status === 'locked') {
    colors = 'cursor-not-allowed text-gray-400 dark:text-gray-600'
  }

  let icon = '○'
  if (status === 'completed') {
    icon = '✔'
  }
  if (status === 'locked') {
    icon = '🔒'
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={status === 'locked'}
      title={status === 'locked' ? 'Finish the lesson before this one first' : undefined}
      className={`flex w-full items-center rounded px-2 py-1.5 text-left text-sm ${colors}`}
    >
      <span className={`mr-2 w-4 text-center ${status === 'completed' ? 'text-emerald-600' : ''}`}>
        {icon}
      </span>
      {title}
    </button>
  )
}

export default Sidebar
