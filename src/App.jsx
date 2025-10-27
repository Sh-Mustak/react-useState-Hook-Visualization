
import React from 'react'
import Visualizer from './components/Visualizer'

export default function App(){
  const [theme, setTheme] = React.useState('tech') // 'tech' or 'play'
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'tech' ? 'tech' : 'play')
  }, [theme])

  return (
    <div className="min-h-screen p-6" >
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold small-mono">useState Visualizer</h1>
            <p className="text-sm opacity-80">Techy & Futuristic ✦ Playful & Soft — toggle both styles</p>
          </div>

          <div className="flex items-center gap-3">
            <label className="small-mono text-sm">Theme</label>
            <select value={theme} onChange={e => setTheme(e.target.value)} className="px-3 py-2 rounded bg-transparent border">
              <option value="tech">Techy & Futuristic</option>
              <option value="play">Playful & Soft</option>
            </select>
          </div>
        </header>

        <main className="panel rounded-2xl shadow-lg p-6">
          <Visualizer theme={theme} />
        </main>
      </div>
    </div>
  )
}
