import { contextBridge, ipcRenderer } from 'electron'

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  // Store operations
  store: {
    get: (key: string) => ipcRenderer.invoke('store:get', key),
    set: (key: string, value: any) => ipcRenderer.invoke('store:set', key, value),
    delete: (key: string) => ipcRenderer.invoke('store:delete', key),
    clear: () => ipcRenderer.invoke('store:clear')
  },

  // Dialog operations
  dialog: {
    openFile: (options?: any) => ipcRenderer.invoke('dialog:openFile', options),
    saveFile: (options?: any) => ipcRenderer.invoke('dialog:saveFile', options)
  },

  // File system operations
  fs: {
    readFile: (filePath: string) => ipcRenderer.invoke('fs:readFile', filePath),
    writeFile: (filePath: string, data: string) => ipcRenderer.invoke('fs:writeFile', filePath, data),
    exists: (filePath: string) => ipcRenderer.invoke('fs:exists', filePath)
  },

  // App operations
  app: {
    getVersion: () => ipcRenderer.invoke('app:getVersion'),
    getPath: (name: string) => ipcRenderer.invoke('app:getPath', name),
    installUpdate: () => ipcRenderer.invoke('app:installUpdate')
  },

  // Logging
  log: {
    info: (message: string) => ipcRenderer.invoke('log:info', message),
    error: (message: string) => ipcRenderer.invoke('log:error', message),
    warn: (message: string) => ipcRenderer.invoke('log:warn', message)
  },

  // Event listeners
  on: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.on(channel, (_event, ...args) => callback(...args))
  },

  removeListener: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.removeListener(channel, callback)
  }
})

// Type declarations for TypeScript
declare global {
  interface Window {
    electron: {
      store: {
        get: (key: string) => Promise<any>
        set: (key: string, value: any) => Promise<boolean>
        delete: (key: string) => Promise<boolean>
        clear: () => Promise<boolean>
      }
      dialog: {
        openFile: (options?: any) => Promise<any>
        saveFile: (options?: any) => Promise<any>
      }
      fs: {
        readFile: (filePath: string) => Promise<{ success: boolean; data?: string; error?: string }>
        writeFile: (filePath: string, data: string) => Promise<{ success: boolean; error?: string }>
        exists: (filePath: string) => Promise<boolean>
      }
      app: {
        getVersion: () => Promise<string>
        getPath: (name: string) => Promise<string>
        installUpdate: () => Promise<void>
      }
      log: {
        info: (message: string) => Promise<void>
        error: (message: string) => Promise<void>
        warn: (message: string) => Promise<void>
      }
      on: (channel: string, callback: (...args: any[]) => void) => void
      removeListener: (channel: string, callback: (...args: any[]) => void) => void
    }
  }
}

export {}
