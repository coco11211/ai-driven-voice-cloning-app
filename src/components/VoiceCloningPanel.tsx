import { useState, useRef } from 'react'
import './VoiceCloningPanel.css'

interface VoiceModel {
  id: string
  name: string
  created: string
  sampleUrl?: string
}

function VoiceCloningPanel() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [voiceName, setVoiceName] = useState('')
  const [isTraining, setIsTraining] = useState(false)
  const [trainingProgress, setTrainingProgress] = useState(0)
  const [voiceModels, setVoiceModels] = useState<VoiceModel[]>([])
  const [textToSpeak, setTextToSpeak] = useState('')
  const [selectedModel, setSelectedModel] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async () => {
    if (!window.electron) {
      fileInputRef.current?.click()
      return
    }

    const result = await window.electron.dialog.openFile({
      filters: [
        { name: 'Audio Files', extensions: ['wav', 'mp3', 'ogg', 'm4a', 'flac'] }
      ]
    })

    if (!result.canceled && result.filePaths.length > 0) {
      const filePath = result.filePaths[0]
      const fileName = filePath.split(/[\\/]/).pop() || 'audio.wav'

      // Create a mock File object for display purposes
      const mockFile = new File([], fileName)
      setSelectedFile(mockFile)
    }
  }

  const handleWebFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const trainVoiceModel = async () => {
    if (!selectedFile || !voiceName.trim()) {
      alert('Please select an audio file and provide a voice name')
      return
    }

    setIsTraining(true)
    setTrainingProgress(0)

    // Simulate training process
    const interval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 500)

    // Simulate training completion
    setTimeout(() => {
      const newModel: VoiceModel = {
        id: `voice-${Date.now()}`,
        name: voiceName,
        created: new Date().toISOString()
      }

      setVoiceModels(prev => [...prev, newModel])
      setIsTraining(false)
      setTrainingProgress(0)
      setSelectedFile(null)
      setVoiceName('')

      if (window.electron) {
        window.electron.log.info(`Voice model created: ${voiceName}`)
        window.electron.store.set('voiceModels', [...voiceModels, newModel])
      }

      alert(`Voice model "${voiceName}" created successfully!`)
    }, 5000)
  }

  const generateSpeech = async () => {
    if (!selectedModel || !textToSpeak.trim()) {
      alert('Please select a voice model and enter text to speak')
      return
    }

    setIsGenerating(true)

    // Simulate speech generation
    setTimeout(() => {
      // In a real implementation, this would call an API
      // For now, we'll just show a success message
      setIsGenerating(false)
      alert('Speech generation completed! (Note: This is a demo - integrate with actual TTS API)')

      if (window.electron) {
        window.electron.log.info(`Generated speech with model: ${selectedModel}`)
      }
    }, 2000)
  }

  const deleteModel = async (modelId: string) => {
    if (confirm('Are you sure you want to delete this voice model?')) {
      const updatedModels = voiceModels.filter(m => m.id !== modelId)
      setVoiceModels(updatedModels)

      if (window.electron) {
        await window.electron.store.set('voiceModels', updatedModels)
      }
    }
  }

  return (
    <div className="voice-cloning-panel">
      <div className="panel-header">
        <h2>Voice Cloning</h2>
        <p className="panel-description">
          Train custom voice models and generate speech with cloned voices
        </p>
      </div>

      <div className="two-column-layout">
        {/* Training Section */}
        <div className="section-card">
          <h3 className="section-title">Train New Voice Model</h3>

          <div className="form-group">
            <label className="form-label">Voice Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g., My Voice, Professional Voice"
              value={voiceName}
              onChange={(e) => setVoiceName(e.target.value)}
              disabled={isTraining}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Audio Sample</label>
            <div className="file-upload-area">
              {selectedFile ? (
                <div className="file-selected">
                  <span className="file-icon">🎵</span>
                  <div className="file-info">
                    <p className="file-name">{selectedFile.name}</p>
                    <button
                      className="btn-text"
                      onClick={() => setSelectedFile(null)}
                      disabled={isTraining}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    className="btn btn-secondary"
                    onClick={handleFileSelect}
                    disabled={isTraining}
                  >
                    <span className="btn-icon">📁</span>
                    Select Audio File
                  </button>
                  <p className="upload-hint">
                    WAV, MP3, or OGG (recommended: 30+ seconds)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={handleWebFileSelect}
                    style={{ display: 'none' }}
                  />
                </>
              )}
            </div>
          </div>

          {isTraining && (
            <div className="progress-container">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${trainingProgress}%` }}
                ></div>
              </div>
              <p className="progress-text">Training model... {trainingProgress}%</p>
            </div>
          )}

          <button
            className="btn btn-primary btn-block"
            onClick={trainVoiceModel}
            disabled={isTraining || !selectedFile || !voiceName.trim()}
          >
            <span className="btn-icon">🎭</span>
            {isTraining ? 'Training...' : 'Train Voice Model'}
          </button>

          <div className="info-box">
            <p className="info-title">💡 Training Tips:</p>
            <ul className="info-list">
              <li>Use clear, high-quality audio samples</li>
              <li>Longer samples (1-5 minutes) produce better results</li>
              <li>Avoid background noise and music</li>
              <li>Multiple recordings help capture voice nuances</li>
            </ul>
          </div>
        </div>

        {/* Generation Section */}
        <div className="section-card">
          <h3 className="section-title">Generate Speech</h3>

          <div className="form-group">
            <label className="form-label">Select Voice Model</label>
            <select
              className="form-select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              disabled={isGenerating}
            >
              <option value="">Choose a voice...</option>
              {voiceModels.map(model => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Text to Speak</label>
            <textarea
              className="form-textarea"
              rows={6}
              placeholder="Enter the text you want to convert to speech..."
              value={textToSpeak}
              onChange={(e) => setTextToSpeak(e.target.value)}
              disabled={isGenerating}
            ></textarea>
            <p className="character-count">{textToSpeak.length} characters</p>
          </div>

          <button
            className="btn btn-primary btn-block"
            onClick={generateSpeech}
            disabled={isGenerating || !selectedModel || !textToSpeak.trim()}
          >
            <span className="btn-icon">🔊</span>
            {isGenerating ? 'Generating...' : 'Generate Speech'}
          </button>

          {generatedAudioUrl && (
            <div className="audio-player">
              <audio controls src={generatedAudioUrl} className="audio-control">
                Your browser does not support the audio element.
              </audio>
            </div>
          )}
        </div>
      </div>

      {/* Voice Models List */}
      <div className="section-card">
        <h3 className="section-title">Your Voice Models</h3>
        {voiceModels.length === 0 ? (
          <div className="empty-state">
            <p className="empty-icon">🎭</p>
            <p className="empty-text">No voice models yet</p>
            <p className="empty-hint">Train your first voice model to get started</p>
          </div>
        ) : (
          <div className="models-grid">
            {voiceModels.map(model => (
              <div key={model.id} className="model-card">
                <div className="model-icon">🎭</div>
                <div className="model-info">
                  <h4 className="model-name">{model.name}</h4>
                  <p className="model-date">
                    Created: {new Date(model.created).toLocaleDateString()}
                  </p>
                </div>
                <button
                  className="btn-icon-only btn-danger-ghost"
                  onClick={() => deleteModel(model.id)}
                  title="Delete model"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default VoiceCloningPanel
