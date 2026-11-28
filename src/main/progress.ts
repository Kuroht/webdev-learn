import { BrowserWindow, dialog, ipcMain } from 'electron'
import { readFile, stat, writeFile } from 'node:fs/promises'
import Store from 'electron-store'
import type { Progress } from '../renderer/src/types'

// electron-store saves a JSON file in the app's data folder:
// on Windows, %APPDATA%\webdev-learn\progress.json
const store = new Store<{ progress: Progress }>({
  name: 'progress',
  defaults: { progress: createEmptyProgress() }
})

function createEmptyProgress(): Progress {
  return { completed: [], code: {}, lastLessonId: '' }
}

// Saved code can't be bigger than this (a safety limit; real progress is far smaller).
const MAX_SIZE = 5_000_000

// The window could send anything, so check the shape before saving it.
function isValidProgress(value: unknown): value is Progress {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const progress = value as Progress
  if (!Array.isArray(progress.completed)) return false
  if (!progress.completed.every((id) => typeof id === 'string')) return false
  if (typeof progress.lastLessonId !== 'string') return false
  if (typeof progress.code !== 'object' || progress.code === null) return false

  for (const lessonId in progress.code) {
    const files = progress.code[lessonId]
    if (typeof files !== 'object' || files === null) return false
    for (const fileName in files) {
      if (typeof files[fileName] !== 'string') return false
    }
  }
  return JSON.stringify(progress).length <= MAX_SIZE
}

// The answer to "restore a backup": the new progress, or why it didn't happen.
export type ImportResult =
  | { status: 'imported'; progress: Progress }
  | { status: 'canceled' }
  | { status: 'invalid' }

const FILE_FILTERS = [{ name: 'Progress backup', extensions: ['json'] }]

// "Back up": save the progress to a file the learner picks.
async function exportProgress(window: BrowserWindow | null): Promise<boolean> {
  const options = { title: 'Save a backup of your progress', defaultPath: 'webdev-learn-progress.json', filters: FILE_FILTERS }
  const result = window ? await dialog.showSaveDialog(window, options) : await dialog.showSaveDialog(options)
  if (result.canceled || !result.filePath) {
    return false
  }
  await writeFile(result.filePath, JSON.stringify(store.get('progress'), null, 2), 'utf8')
  return true
}

// "Restore": read a backup file the learner picks, and use it if it looks right.
async function importProgress(window: BrowserWindow | null): Promise<ImportResult> {
  const options = { title: 'Restore a backup of your progress', filters: FILE_FILTERS, properties: ['openFile' as const] }
  const result = window ? await dialog.showOpenDialog(window, options) : await dialog.showOpenDialog(options)
  if (result.canceled || result.filePaths.length === 0) {
    return { status: 'canceled' }
  }
  const filePath = result.filePaths[0]
  // Don't even read a file that's far too big to be a backup.
  if ((await stat(filePath)).size > MAX_SIZE) {
    return { status: 'invalid' }
  }
  let progress: unknown
  try {
    progress = JSON.parse(await readFile(filePath, 'utf8'))
  } catch {
    return { status: 'invalid' } // not JSON at all
  }
  if (!isValidProgress(progress)) {
    return { status: 'invalid' }
  }
  store.set('progress', progress)
  return { status: 'imported', progress: progress }
}

// The window asks for these through the preload (window.api).
export function setupProgressHandlers(): void {
  ipcMain.handle('progress:get', () => {
    return store.get('progress')
  })

  ipcMain.handle('progress:save', (_event, progress: unknown) => {
    if (!isValidProgress(progress)) {
      return false
    }
    store.set('progress', progress)
    return true
  })

  // The dialogs open on top of the window that asked.
  ipcMain.handle('progress:export', (event) => {
    return exportProgress(BrowserWindow.fromWebContents(event.sender))
  })

  ipcMain.handle('progress:import', (event) => {
    return importProgress(BrowserWindow.fromWebContents(event.sender))
  })

  ipcMain.handle('progress:reset', () => {
    const emptyProgress = createEmptyProgress()
    store.set('progress', emptyProgress)
    return emptyProgress
  })
}
