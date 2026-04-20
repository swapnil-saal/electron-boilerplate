import { useState, useEffect } from 'react'

interface ElectronAPI {
  platform: string
  versions: {
    node: string
    chrome: string
    electron: string
  }
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI
  }
}

function App() {
  const [versions, setVersions] = useState<ElectronAPI['versions'] | null>(null)
  const [platform, setPlatform] = useState<string>('')

  useEffect(() => {
    if (window.electronAPI) {
      setVersions(window.electronAPI.versions)
      setPlatform(window.electronAPI.platform)
    }
  }, [])

  return (
    <div className="app">
      <div className="titlebar-drag" />
      <main className="content">
        <div className="hero">
          <div className="logo">⚡</div>
          <h1>Electron Boilerplate</h1>
          <p className="subtitle">Vite + React + TypeScript</p>
        </div>

        {versions && (
          <div className="info-grid">
            <div className="info-card">
              <span className="label">Platform</span>
              <span className="value">{platform}</span>
            </div>
            <div className="info-card">
              <span className="label">Electron</span>
              <span className="value">{versions.electron}</span>
            </div>
            <div className="info-card">
              <span className="label">Chrome</span>
              <span className="value">{versions.chrome}</span>
            </div>
            <div className="info-card">
              <span className="label">Node.js</span>
              <span className="value">{versions.node}</span>
            </div>
          </div>
        )}

        <p className="hint">
          Edit <code>src/App.tsx</code> and save to hot-reload.
        </p>
      </main>
    </div>
  )
}

export default App
