import { app, BrowserWindow, net, protocol, session } from 'electron'
import { join, normalize, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { setupProgressHandlers } from './progress'

// The built app is served from our own address, app://bundle/…, instead of file://.
// Why: the sandboxed preview isn't allowed to load file:// pictures (like cat.jpg),
// but it may load them from a normal address. It's also what Electron recommends.
// This must be said before the app is ready.
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }
])

const rendererFolder = join(__dirname, '../renderer')

// Answers app://bundle/<path> with the file <rendererFolder>/<path>.
function serveAppFiles(): void {
  protocol.handle('app', async (request) => {
    const path = decodeURIComponent(new URL(request.url).pathname)
    const filePath = normalize(join(rendererFolder, path))
    // Security: never serve files outside the app's folder (like "../../secret.txt").
    if (!filePath.startsWith(rendererFolder + sep)) {
      return new Response('Not found', { status: 404 })
    }
    try {
      return await net.fetch(pathToFileURL(filePath).toString())
    } catch {
      return new Response('Not found', { status: 404 })
    }
  })
}

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1000, // smaller than this, the 3 columns get too squashed
    minHeight: 600,
    title: 'Learn Web Dev',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      // Security: the window can't use Node directly.
      // It only gets what the preload script exposes.
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      // Keep timers at full speed when the window is behind another one. Otherwise the
      // browser slows them to about once a second, and the checks (which wait a little
      // after each click) take so long that the preview wrongly says "took too long".
      backgroundThrottling: false
    }
  })

  // While developing, show our icon in the taskbar.
  // (The installed app gets it from the .exe, which electron-builder makes from build/icon.png.)
  if (!app.isPackaged) {
    mainWindow.setIcon(join(__dirname, '../../build/icon.png'))
  }

  // Security: never open new windows (for example from a link).
  mainWindow.webContents.setWindowOpenHandler(() => {
    return { action: 'deny' }
  })

  // Security: the window may only show our own app, never another website.
  mainWindow.webContents.on('will-navigate', (event) => {
    event.preventDefault()
  })

  // In dev, electron-vite gives us a local dev server URL (with live reload).
  // In the built app, we load it from our app:// address (see serveAppFiles).
  const devServerUrl = process.env['ELECTRON_RENDERER_URL']
  if (devServerUrl) {
    mainWindow.loadURL(devServerUrl)
  } else {
    mainWindow.loadURL('app://bundle/index.html')
  }
}

app.whenReady().then(() => {
  // Security: say no to every permission request (camera, microphone, location, …).
  // The app never needs them, and learner code shouldn't get them.
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => {
    callback(false)
  })

  // Security: frames inside the window (the preview) may only load preview.html.
  // So the learner's code can't send the preview to another page or website
  // (for example with location.href = "…"). Every request passes through here.
  session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
    const isFrame = details.resourceType === 'subFrame'
    if (isFrame && !details.url.endsWith('/preview.html')) {
      callback({ cancel: true })
      return
    }
    callback({})
  })

  serveAppFiles()
  setupProgressHandlers()
  createWindow()

  // macOS: clicking the dock icon reopens a window if none is open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// Quit when all windows are closed (except on macOS, where apps stay open).
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
