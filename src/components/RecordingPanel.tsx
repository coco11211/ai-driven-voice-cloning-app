import { useState, useRef, useEffect } from 'react'
import WaveformVisualizer from './WaveformVisualizer'
import './RecordingPanel.css'

function RecordingPanel() {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current)
      }
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl)
      }
    }
  }, [audioUrl])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      })

      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        const url = URL.createObjectURL(audioBlob)
        setAudioBlob(audioBlob)
        setAudioUrl(url)

        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.start(100)
      setIsRecording(true)
      setIsPaused(false)

      timerIntervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)

      if (window.electron) {
        await window.electron.log.info('Recording started')
      }
    } catch (error) {
      console.error('Error accessing microphone:', error)
      if (window.electron) {
        await window.electron.log.error(`Microphone access error: ${error}`)
      }
      alert('Failed to access microphone. Please check permissions.')
    }
  }

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume()
        timerIntervalRef.current = setInterval(() => {
          setRecordingTime(prev => prev + 1)
        }, 1000)
      } else {
        mediaRecorderRef.current.pause()
        if (timerIntervalRef.current) {
          clearInterval(timerIntervalRef.current)
        }
      }
      setIsPaused(!isPaused)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      setIsPaused(false)
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current)
      }
    }
  }

  const resetRecording = () => {
    setIsRecording(false)
    setIsPaused(false)
    setRecordingTime(0)
    setAudioBlob(null)
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl)
    }
    setAudioUrl(null)
    setIsPlaying(false)
    audioChunksRef.current = []
  }

  const playAudio = () => {
    if (audioRef.current && audioUrl) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const saveRecording = async () => {
    if (!audioBlob || !window.electron) return

    try {
      const result = await window.electron.dialog.saveFile({
        defaultPath: `recording-${Date.now()}.webm`,
        filters: [
          { name: 'WebM Audio', extensions: ['webm'] },
          { name: 'All Files', extensions: ['*'] }
        ]
      })

      if (!result.canceled && result.filePath) {
        const arrayBuffer = await audioBlob.arrayBuffer()
        const base64 = btoa(
          new Uint8Array(arrayBuffer).reduce(
            (data, byte) => data + String.fromCharCode(byte),
            ''
          )
        )

        const writeResult = await window.electron.fs.writeFile(result.filePath, base64)
        if (writeResult.success) {
          alert('Recording saved successfully!')
          await window.electron.log.info(`Recording saved to: ${result.filePath}`)
        } else {
          throw new Error(writeResult.error)
        }
      }
    } catch (error) {
      console.error('Error saving recording:', error)
      alert('Failed to save recording.')
      if (window.electron) {
        await window.electron.log.error(`Save error: ${error}`)
      }
    }
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="recording-panel">
      <div className="panel-header">
        <h2>Audio Recording</h2>
        <p className="panel-description">
          Record high-quality audio for voice cloning or text-to-speech training
        </p>
      </div>

      <div className="recording-card">
        <div className="visualizer-container">
          {(isRecording || audioUrl) ? (
            <WaveformVisualizer
              audioUrl={audioUrl}
              isRecording={isRecording}
              isPlaying={isPlaying}
            />
          ) : (
            <div className="visualizer-placeholder">
              <div className="placeholder-icon">🎙️</div>
              <p>Click the record button to start</p>
            </div>
          )}
        </div>

        <div className="recording-info">
          <div className="time-display">
            <span className="time-label">Duration</span>
            <span className="time-value">{formatTime(recordingTime)}</span>
          </div>
          {isRecording && (
            <div className="recording-indicator">
              <div className="recording-dot"></div>
              <span>{isPaused ? 'Paused' : 'Recording...'}</span>
            </div>
          )}
        </div>

        <div className="recording-controls">
          {!isRecording && !audioUrl && (
            <button className="btn btn-primary btn-large" onClick={startRecording}>
              <span className="btn-icon">⏺</span>
              Start Recording
            </button>
          )}

          {isRecording && (
            <>
              <button className="btn btn-secondary" onClick={pauseRecording}>
                <span className="btn-icon">{isPaused ? '▶️' : '⏸'}</span>
                {isPaused ? 'Resume' : 'Pause'}
              </button>
              <button className="btn btn-danger" onClick={stopRecording}>
                <span className="btn-icon">⏹</span>
                Stop
              </button>
            </>
          )}

          {audioUrl && !isRecording && (
            <>
              <button className="btn btn-secondary" onClick={playAudio}>
                <span className="btn-icon">{isPlaying ? '⏸' : '▶️'}</span>
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button className="btn btn-primary" onClick={saveRecording}>
                <span className="btn-icon">💾</span>
                Save
              </button>
              <button className="btn btn-secondary" onClick={resetRecording}>
                <span className="btn-icon">🔄</span>
                New Recording
              </button>
            </>
          )}
        </div>
      </div>

      {audioUrl && <audio ref={audioRef} src={audioUrl} onEnded={() => setIsPlaying(false)} />}

      <div className="tips-section">
        <h3>Recording Tips</h3>
        <ul className="tips-list">
          <li>🎧 Use a good quality microphone for best results</li>
          <li>🔇 Record in a quiet environment with minimal background noise</li>
          <li>📏 Keep a consistent distance from the microphone (6-8 inches)</li>
          <li>🗣️ Speak clearly and naturally at a moderate pace</li>
          <li>⏱️ Aim for at least 30 seconds for voice cloning purposes</li>
        </ul>
      </div>
    </div>
  )
}

export default RecordingPanel
