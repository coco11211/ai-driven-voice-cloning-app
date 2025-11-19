import { app, BrowserWindow, ipcMain, dialog, shell } from 'electron'
import { autoUpdater } from 'electron-updater'
import log from 'electron-log'
import Store from 'electron-store'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Configure logging
log.transports.file.level = 'info'
autoUpdater.logger = log

// Initialize persistent storage
const store = new Store()

let mainWindow: BrowserWindow | null = null
const isDev = process.env.NODE_ENV === 'development'

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 768,
    title: 'AI Voice Cloning Studio',
    backgroundColor: '#1a1a2e',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      sandbox: false
    },
    icon: path.join(__dirname, '../build/icon.ico'),
    show: false,
    frame: true,
    titleBarStyle: 'default'
  })

  // Load the app
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow?.show()
  })

  // Handle external links
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

// App ready
app.whenReady().then(() => {
  createWindow()

  // Check for updates in production
  if (!isDev) {
    autoUpdater.checkForUpdatesAndNotify()
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// Quit when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// IPC Handlers

// Store operations
ipcMain.handle('store:get', (_event, key: string) => {
  return store.get(key)
})

ipcMain.handle('store:set', (_event, key: string, value: any) => {
  store.set(key, value)
  return true
})

ipcMain.handle('store:delete', (_event, key: string) => {
  store.delete(key)
  return true
})

ipcMain.handle('store:clear', () => {
  store.clear()
  return true
})

// File operations
ipcMain.handle('dialog:openFile', async (_event, options?: any) => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openFile'],
    filters: [
      { name: 'Audio Files', extensions: ['wav', 'mp3', 'ogg', 'm4a', 'flac'] },
      { name: 'All Files', extensions: ['*'] }
    ],
    ...options
  })
  return result
})

ipcMain.handle('dialog:saveFile', async (_event, options?: any) => {
  const result = await dialog.showSaveDialog(mainWindow!, {
    filters: [
      { name: 'WAV Audio', extensions: ['wav'] },
      { name: 'MP3 Audio', extensions: ['mp3'] },
      { name: 'All Files', extensions: ['*'] }
    ],
    ...options
  })
  return result
})

// File system operations
ipcMain.handle('fs:readFile', async (_event, filePath: string) => {
  try {
    const data = await fs.promises.readFile(filePath)
    return { success: true, data: data.toString('base64') }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
})

ipcMain.handle('fs:writeFile', async (_event, filePath: string, data: string) => {
  try {
    const buffer = Buffer.from(data, 'base64')
    await fs.promises.writeFile(filePath, buffer)
    return { success: true }
  } catch (error: any) {
    return { success: false, error: error.message }
  }
})

ipcMain.handle('fs:exists', async (_event, filePath: string) => {
  try {
    await fs.promises.access(filePath)
    return true
  } catch {
    return false
  }
})

// App info
ipcMain.handle('app:getVersion', () => {
  return app.getVersion()
})

ipcMain.handle('app:getPath', (_event, name: string) => {
  return app.getPath(name as any)
})

// Logging
ipcMain.handle('log:info', (_event, message: string) => {
  log.info(message)
})

ipcMain.handle('log:error', (_event, message: string) => {
  log.error(message)
})

ipcMain.handle('log:warn', (_event, message: string) => {
  log.warn(message)
})

// Auto-updater events
autoUpdater.on('update-available', () => {
  log.info('Update available')
  mainWindow?.webContents.send('update-available')
})

autoUpdater.on('update-downloaded', () => {
  log.info('Update downloaded')
  mainWindow?.webContents.send('update-downloaded')
})

autoUpdater.on('error', (error) => {
  log.error('Auto-updater error:', error)
})

// Install update
ipcMain.handle('app:installUpdate', () => {
  autoUpdater.quitAndInstall()
})

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  log.error('Uncaught exception:', error)
})

process.on('unhandledRejection', (error) => {
  log.error('Unhandled rejection:', error)
})
