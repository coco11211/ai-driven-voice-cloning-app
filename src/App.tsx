import { useState, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import RecordingPanel from './components/RecordingPanel'
import VoiceCloningPanel from './components/VoiceCloningPanel'
import ProjectsPanel from './components/ProjectsPanel'
import SettingsPanel from './components/SettingsPanel'
import UpdateNotification from './components/UpdateNotification'
import './App.css'

type View = 'record' | 'clone' | 'projects' | 'settings'

function App() {
  const [currentView, setCurrentView] = useState<View>('record')
  const [updateAvailable, setUpdateAvailable] = useState(false)
  const [updateDownloaded, setUpdateDownloaded] = useState(false)

  useEffect(() => {
    // Listen for update events
    if (window.electron) {
      window.electron.on('update-available', () => {
        setUpdateAvailable(true)
      })

      window.electron.on('update-downloaded', () => {
        setUpdateDownloaded(true)
      })
    }

    // Load user preferences
    loadPreferences()
  }, [])

  const loadPreferences = async () => {
    if (window.electron) {
      const lastView = await window.electron.store.get('lastView')
      if (lastView) {
        setCurrentView(lastView as View)
      }
    }
  }

  const handleViewChange = async (view: View) => {
    setCurrentView(view)
    if (window.electron) {
      await window.electron.store.set('lastView', view)
    }
  }

  const renderView = () => {
    switch (currentView) {
      case 'record':
        return <RecordingPanel />
      case 'clone':
        return <VoiceCloningPanel />
      case 'projects':
        return <ProjectsPanel />
      case 'settings':
        return <SettingsPanel />
      default:
        return <RecordingPanel />
    }
  }

  return (
    <div className="app">
      <Header />
      <div className="app-container">
        <Sidebar currentView={currentView} onViewChange={handleViewChange} />
        <main className="main-content">
          {renderView()}
        </main>
      </div>
      {(updateAvailable || updateDownloaded) && (
        <UpdateNotification
          downloaded={updateDownloaded}
          onInstall={() => window.electron?.app.installUpdate()}
        />
      )}
    </div>
  )
}

export default App
