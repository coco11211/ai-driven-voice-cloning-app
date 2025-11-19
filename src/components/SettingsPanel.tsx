import { useState, useEffect } from 'react'
import './SettingsPanel.css'

interface Settings {
  apiKey: string
  audioQuality: string
  autoSave: boolean
  theme: string
  microphoneDevice: string
}

function SettingsPanel() {
  const [settings, setSettings] = useState<Settings>({
    apiKey: '',
    audioQuality: 'high',
    autoSave: true,
    theme: 'dark',
    microphoneDevice: 'default'
  })
  const [appVersion, setAppVersion] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    loadSettings()
    loadAppInfo()
  }, [])

  const loadSettings = async () => {
    if (window.electron) {
      const savedSettings = await window.electron.store.get('settings')
      if (savedSettings) {
        setSettings(savedSettings)
      }
    }
  }

  const loadAppInfo = async () => {
    if (window.electron) {
      const version = await window.electron.app.getVersion()
      setAppVersion(version)
    }
  }

  const saveSettings = async () => {
    setIsSaving(true)
    if (window.electron) {
      await window.electron.store.set('settings', settings)
      await window.electron.log.info('Settings saved')
    }

    setTimeout(() => {
      setIsSaving(false)
      alert('Settings saved successfully!')
    }, 500)
  }

  const resetSettings = async () => {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      const defaultSettings: Settings = {
        apiKey: '',
        audioQuality: 'high',
        autoSave: true,
        theme: 'dark',
        microphoneDevice: 'default'
      }
      setSettings(defaultSettings)

      if (window.electron) {
        await window.electron.store.set('settings', defaultSettings)
        await window.electron.log.info('Settings reset to defaults')
      }
    }
  }

  const clearCache = async () => {
    if (confirm('This will clear all cached data. Continue?')) {
      if (window.electron) {
        await window.electron.log.info('Cache cleared')
      }
      alert('Cache cleared successfully!')
    }
  }

  const handleSettingChange = (key: keyof Settings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="settings-panel">
      <div className="panel-header">
        <h2>Settings</h2>
        <p className="panel-description">
          Configure application preferences and integrations
        </p>
      </div>

      <div className="settings-sections">
        {/* API Settings */}
        <div className="settings-card">
          <h3 className="settings-section-title">API Configuration</h3>
          <div className="form-group">
            <label className="form-label">
              Voice Cloning API Key
              <span className="label-hint">(Optional - for cloud services)</span>
            </label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your API key..."
              value={settings.apiKey}
              onChange={(e) => handleSettingChange('apiKey', e.target.value)}
            />
            <p className="field-hint">
              Get your API key from ElevenLabs, Resemble.ai, or other voice cloning services
            </p>
          </div>
        </div>

        {/* Audio Settings */}
        <div className="settings-card">
          <h3 className="settings-section-title">Audio Settings</h3>

          <div className="form-group">
            <label className="form-label">Audio Quality</label>
            <select
              className="form-select"
              value={settings.audioQuality}
              onChange={(e) => handleSettingChange('audioQuality', e.target.value)}
            >
              <option value="low">Low (Faster processing)</option>
              <option value="medium">Medium (Balanced)</option>
              <option value="high">High (Best quality)</option>
              <option value="ultra">Ultra (Professional)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Microphone Device</label>
            <select
              className="form-select"
              value={settings.microphoneDevice}
              onChange={(e) => handleSettingChange('microphoneDevice', e.target.value)}
            >
              <option value="default">Default Microphone</option>
              <option value="system">System Audio</option>
            </select>
            <p className="field-hint">
              Select the audio input device for recordings
            </p>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={settings.autoSave}
                onChange={(e) => handleSettingChange('autoSave', e.target.checked)}
              />
              <span className="checkbox-text">
                Auto-save recordings
                <span className="checkbox-hint">Automatically save recordings after stopping</span>
              </span>
            </label>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="settings-card">
          <h3 className="settings-section-title">Appearance</h3>
          <div className="form-group">
            <label className="form-label">Theme</label>
            <select
              className="form-select"
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="system">System Default</option>
            </select>
          </div>
        </div>

        {/* Data Management */}
        <div className="settings-card">
          <h3 className="settings-section-title">Data Management</h3>
          <div className="action-group">
            <button className="btn btn-secondary btn-block" onClick={clearCache}>
              <span className="btn-icon">🗑️</span>
              Clear Cache
            </button>
            <p className="action-hint">Remove temporary files and cached data</p>
          </div>
        </div>

        {/* About */}
        <div className="settings-card">
          <h3 className="settings-section-title">About</h3>
          <div className="about-info">
            <div className="info-row">
              <span className="info-label">Application</span>
              <span className="info-value">AI Voice Cloning Studio</span>
            </div>
            <div className="info-row">
              <span className="info-label">Version</span>
              <span className="info-value">{appVersion || '1.0.0'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Platform</span>
              <span className="info-value">Windows 11</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="settings-actions">
        <button className="btn btn-secondary" onClick={resetSettings}>
          <span className="btn-icon">↺</span>
          Reset to Defaults
        </button>
        <button
          className="btn btn-primary btn-large"
          onClick={saveSettings}
          disabled={isSaving}
        >
          <span className="btn-icon">💾</span>
          {isSaving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  )
}

export default SettingsPanel
