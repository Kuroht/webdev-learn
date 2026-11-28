import { useState } from 'react'
import { findLesson, getFirstLessonId, getNextLessonId, isLessonUnlocked, tracks } from './content'
import { useProgress } from './progress'
import Sidebar from './components/Sidebar'
import LessonPage from './components/LessonPage'
import Playground, { TEMPLATES } from './components/Playground'

// The app layout: the sidebar on the left, the open lesson on the right.
function App() {
  const { progress, markCompleted, saveCode, setLastLesson, resetProgress, importProgress } = useProgress()
  // State: the lesson the learner clicked ('' = none yet, use the saved one).
  const [selectedLessonId, setSelectedLessonId] = useState('')
  // Goes up after "Reset progress", so the open lesson starts fresh (see key below).
  const [resetCount, setResetCount] = useState(0)
  // The playground's template ('' = the playground is closed, a lesson is shown).
  const [playgroundId, setPlaygroundId] = useState('')
  const [lastPlaygroundId, setLastPlaygroundId] = useState(TEMPLATES[0].id) // reopen the same one

  if (progress === null) {
    return <p className="p-6 text-sm text-gray-500">Loading…</p>
  }

  const lessonId = pickLessonToShow(selectedLessonId, progress.lastLessonId, progress.completed)
  const lesson = findLesson(lessonId)
  const nextLessonId = getNextLessonId(lessonId)

  function openLesson(newLessonId: string) {
    setPlaygroundId('')
    setSelectedLessonId(newLessonId)
    setLastLesson(newLessonId)
  }

  function openPlayground(templateId: string) {
    setPlaygroundId(templateId)
    setLastPlaygroundId(templateId)
  }

  async function handleRestore() {
    const isSure = window.confirm('Restore a backup? It replaces your current progress and saved code.')
    if (!isSure) {
      return
    }
    const isRestored = await importProgress()
    if (isRestored) {
      // Show the restored lesson, with its restored code.
      setPlaygroundId('')
      setSelectedLessonId('')
      setResetCount(resetCount + 1)
    }
  }

  async function handleResetProgress() {
    const isSure = window.confirm('Delete all your progress and saved code? This cannot be undone.')
    if (!isSure) {
      return
    }
    await resetProgress()
    setPlaygroundId('')
    setSelectedLessonId(getFirstLessonId())
    setResetCount(resetCount + 1)
  }

  // What goes right of the sidebar: the playground, the lesson, or a message.
  // key: a different lesson or template (or a reset) gets a fresh page.
  const playgroundTemplate = TEMPLATES.find((template) => template.id === playgroundId)
  let page = <p className="p-6 text-sm text-gray-500">No lessons found.</p>
  if (playgroundTemplate) {
    page = (
      <Playground
        key={playgroundTemplate.id + '-' + resetCount}
        template={playgroundTemplate}
        savedFiles={progress.code[playgroundTemplate.id]}
        onCodeChanged={(files) => saveCode(playgroundTemplate.id, files)}
        onChangeTemplate={openPlayground}
      />
    )
  } else if (lesson) {
    page = (
      <LessonPage
        key={lesson.id + '-' + resetCount}
        lesson={lesson}
        savedFiles={progress.code[lesson.id]}
        isCompleted={progress.completed.includes(lesson.id)}
        onCodeChanged={(files) => saveCode(lesson.id, files)}
        onCompleted={() => markCompleted(lesson.id)}
        onNext={nextLessonId ? () => openLesson(nextLessonId) : undefined}
      />
    )
  }

  return (
    <div className="flex h-screen bg-gray-100 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <aside className="w-64 shrink-0 border-r border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-900">
        <Sidebar
          tracks={tracks}
          completed={progress.completed}
          selectedLessonId={playgroundTemplate ? '' : lessonId}
          isPlaygroundOpen={playgroundTemplate !== undefined}
          onSelect={openLesson}
          onOpenPlayground={() => openPlayground(lastPlaygroundId)}
          onBackup={() => window.api.exportProgress()}
          onRestore={handleRestore}
          onResetProgress={handleResetProgress}
        />
      </aside>

      {page}
    </div>
  )
}

// Which lesson to show: the one clicked, else the one open last time, else the very first.
function pickLessonToShow(selectedLessonId: string, lastLessonId: string, completed: string[]): string {
  if (selectedLessonId !== '') {
    return selectedLessonId
  }
  // The saved lesson might have been deleted from content/, or be locked again.
  if (lastLessonId !== '' && findLesson(lastLessonId) && isLessonUnlocked(lastLessonId, completed)) {
    return lastLessonId
  }
  return getFirstLessonId()
}

export default App
