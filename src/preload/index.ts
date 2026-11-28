import { contextBridge, ipcRenderer } from 'electron'
import type { Progress } from '../renderer/src/types'
import type { ImportResult } from '../main/progress'

// The preload is the only bridge between the window and Node.
// Whatever we put in `api` becomes `window.api` in the React app.
// Each function just asks the main process (main/progress.ts) and returns its answer.
const api = {
  getProgress: (): Promise<Progress> => ipcRenderer.invoke('progress:get'),
  saveProgress: (progress: Progress): Promise<boolean> => ipcRenderer.invoke('progress:save', progress),
  resetProgress: (): Promise<Progress> => ipcRenderer.invoke('progress:reset'),
  exportProgress: (): Promise<boolean> => ipcRenderer.invoke('progress:export'),
  importProgress: (): Promise<ImportResult> => ipcRenderer.invoke('progress:import')
}

export type Api = typeof api

contextBridge.exposeInMainWorld('api', api)
