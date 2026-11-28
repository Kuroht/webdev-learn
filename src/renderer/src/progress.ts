import { useEffect, useRef, useState } from 'react'
import type { Progress } from './types'

// A "hook" is a function that gives a component some state and actions.
// useProgress loads the saved progress once, and saves every change to disk.
export function useProgress() {
  const [progress, setProgress] = useState<Progress | null>(null) // null = still loading

  // The ref always holds the newest progress, even between redraws.
  // So two changes in a row (e.g. save code + mark completed) don't overwrite each other.
  const progressRef = useRef<Progress | null>(null)

  useEffect(() => {
    window.api.getProgress().then((savedProgress) => {
      progressRef.current = savedProgress
      setProgress(savedProgress)
    })
  }, [])

  // Every change goes through here: update the screen and save to disk.
  function changeProgress(makeNewProgress: (oldProgress: Progress) => Progress) {
    const oldProgress = progressRef.current
    if (oldProgress === null) {
      return
    }
    const newProgress = makeNewProgress(oldProgress)
    progressRef.current = newProgress
    setProgress(newProgress)
    window.api.saveProgress(newProgress)
  }

  function markCompleted(lessonId: string) {
    changeProgress((old) => {
      if (old.completed.includes(lessonId)) {
        return old
      }
      return { ...old, completed: [...old.completed, lessonId] }
    })
  }

  function saveCode(lessonId: string, files: Record<string, string>) {
    changeProgress((old) => ({ ...old, code: { ...old.code, [lessonId]: files } }))
  }

  function setLastLesson(lessonId: string) {
    changeProgress((old) => ({ ...old, lastLessonId: lessonId }))
  }

  async function resetProgress() {
    const emptyProgress = await window.api.resetProgress()
    progressRef.current = emptyProgress
    setProgress(emptyProgress)
  }

  // Returns true when a backup was restored.
  async function importProgress(): Promise<boolean> {
    const result = await window.api.importProgress()
    if (result.status === 'invalid') {
      window.alert('That file is not a progress backup from this app, so nothing was changed.')
    }
    if (result.status !== 'imported') {
      return false
    }
    progressRef.current = result.progress
    setProgress(result.progress)
    return true
  }

  return { progress, markCompleted, saveCode, setLastLesson, resetProgress, importProgress }
}
