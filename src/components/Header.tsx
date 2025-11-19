import { useEffect, useState } from 'react'
import './Header.css'

function Header() {
  const [version, setVersion] = useState('')

  useEffect(() => {
    if (window.electron) {
      window.electron.app.getVersion().then(setVersion)
    }
  }, [])

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="app-logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="url(#gradient)" />
              <path
                d="M16 8L12 12H10V20H12L16 24V8Z"
                fill="white"
                opacity="0.9"
              />
              <path
                d="M20 12C20.8 13.2 21.2 14.6 21.2 16C21.2 17.4 20.8 18.8 20 20"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M22 10C23.6 11.8 24.4 14 24.4 16C24.4 18 23.6 20.2 22 22"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.9"
              />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                  <stop stopColor="#6366f1" />
                  <stop offset="1" stopColor="#4f46e5" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="header-title">
            <h1>AI Voice Cloning Studio</h1>
            {version && <span className="version">v{version}</span>}
          </div>
        </div>
        <div className="header-right">
          <div className="status-indicator">
            <div className="status-dot"></div>
            <span>Ready</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
