
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function useRenderCount(){
  const ref = React.useRef(0)
  ref.current += 1
  return ref.current
}

export default function Visualizer({theme = 'tech'}){
  const [count, setCount] = React.useState(0)
  const [timeline, setTimeline] = React.useState([])
  const [useFunctional, setUseFunctional] = React.useState(false)
  const [history, setHistory] = React.useState([{ ts: Date.now(), count: 0, note: 'initial' }])
  const renderCount = useRenderCount()

  const push = (prev, next, type, note) => {
    const item = { id: Date.now() + Math.random(), ts: new Date().toLocaleTimeString(), prev, next, type, note }
    setTimeline(t => [item, ...t].slice(0, 100))
    setHistory(h => [{ ts: Date.now(), count: next, note: note ?? type }, ...h].slice(0, 200))
  }

  const increment = () => {
    const prev = count
    if(useFunctional){
      setCount(p => { const next = p + 1; push(p, next, 'functional', 'increment'); return next })
    } else {
      setCount(count + 1)
      push(prev, prev + 1, 'direct', 'increment')
    }
  }

  const batchThree = () => {
    const prev = count
    if(useFunctional){
      setCount(p => { push(p, p + 1, 'functional', 'batch step 1'); return p + 1 })
      setCount(p => { push(p, p + 1, 'functional', 'batch step 2'); return p + 1 })
      setCount(p => { push(p, p + 1, 'functional', 'batch step 3'); return p + 1 })
    } else {
      setCount(count + 1)
      setCount(count + 1)
      setCount(count + 1)
      push(prev, prev + 1, 'direct(batched)', '3 direct calls collapsed')
    }
  }

  const asyncSeq = async () => {
    const prev = count
    setCount(count + 1)
    push(prev, prev + 1, 'direct(async)', 'async step 1')
    await Promise.resolve()
    setCount(c => { push(c, c + 1, 'functional(async)', 'async step 2'); return c + 1 })
  }

  const reset = () => {
    setCount(0)
    push(null, 0, 'reset', 'reset to 0')
    setHistory([{ ts: Date.now(), count: 0, note: 'reset' }])
  }

  // Time travel
  const travelTo = (entry) => {
    setCount(entry.count)
    push(null, entry.count, 'time-travel', `travel to ${new Date(entry.ts).toLocaleTimeString()}`)
  }

  // Visual helpers: two styles
  const techStyles = {
    bg: 'bg-[linear-gradient(180deg,#071026,#0b1020)]',
    card: 'border border-[rgba(0,246,255,0.08)] shadow-neon',
    accent: 'text-[color:var(--accent)]'
  }
  const playStyles = {
    bg: 'bg-gradient-to-br from-white to-slate-50',
    card: 'border border-slate-200',
    accent: 'text-slate-900'
  }

  const s = theme === 'tech' ? techStyles : playStyles

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section className={"lg:col-span-2 p-4 rounded-xl " + s.card}>
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-semibold small-mono">Visualizer</h2>
            <div className="text-xs text-slate-400">Render count: <span className="small-mono">{renderCount}</span></div>
          </div>

          <div className="text-right">
            <div className="text-xs text-slate-400">Current count</div>
            <motion.div
              key={count}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              className={"inline-flex items-center justify-center w-20 h-12 rounded " + (theme === 'tech' ? 'bg-[rgba(0,246,255,0.06)] text-white' : 'bg-slate-100 text-slate-900')}
            >
              <span className="text-lg font-bold small-mono">{count}</span>
            </motion.div>
          </div>
        </div>

        <div className="flex gap-3 flex-wrap mb-4">
          <button onClick={increment} className={"px-3 py-2 rounded " + (theme === 'tech' ? 'btn-accent text-white' : 'bg-sky-200 text-sky-900')}>+1</button>
          <button onClick={batchThree} className={"px-3 py-2 rounded " + (theme === 'tech' ? 'btn-accent text-white' : 'bg-orange-100 text-orange-800')}>3x setCount()</button>
          <button onClick={asyncSeq} className={"px-3 py-2 rounded " + (theme === 'tech' ? 'btn-accent text-white' : 'bg-emerald-100 text-emerald-800')}>Async seq</button>
          <button onClick={reset} className={"px-3 py-2 rounded " + (theme === 'tech' ? 'border border-red-500 text-red-300' : 'border border-red-200 text-red-700')}>Reset</button>
        </div>

        {/* State flow animation area */}
        <div className={"p-4 rounded-lg mb-4 " + (theme === 'tech' ? 'bg-[rgba(0,246,255,0.02)]' : 'bg-white')}>
          <h4 className="font-medium small-mono mb-2">State Flow</h4>
          <div className="flex items-center gap-4">
            {/* User action bubble */}
            <div className="flex flex-col items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={"w-20 h-12 flex items-center justify-center rounded " + (theme === 'tech' ? 'border border-[rgba(0,246,255,0.08)]' : 'bg-slate-100')}
              >
                <div className="small-mono">Click</div>
              </motion.div>
              <div className="text-xs text-slate-400 mt-2">Event</div>
            </div>

            {/* Arrow / flow */}
            <div className="flex-1">
              <div className="w-full h-12 relative">
                {/* Animated dot traveling to state */}
                <AnimatePresence>
                  <motion.div
                    key={count + '-' + timeline.length}
                    initial={{ x: 0, opacity: 0 }}
                    animate={{ x: '100%', opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: 'easeInOut' }}
                    className={"absolute top-0 left-0 w-6 h-6 rounded-full " + (theme === 'tech' ? 'bg-[var(--accent)] shadow-neon' : 'bg-[var(--accent)]')}
                    style={{ translateX: '0%' }}
                  />
                </AnimatePresence>
              </div>
              <div className="text-xs text-slate-400 mt-1">Event → Update Queue → Render</div>
            </div>

            {/* State box */}
            <div className="flex flex-col items-center">
              <div className={"w-24 h-12 flex items-center justify-center rounded " + (theme === 'tech' ? 'bg-[rgba(0,246,255,0.06)] border border-[rgba(0,246,255,0.08)]' : 'bg-slate-100')}>
                <div className="small-mono">State: {count}</div>
              </div>
              <div className="text-xs text-slate-400 mt-2">Committed</div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="p-4 rounded-lg">
          <h4 className="font-medium small-mono mb-2">Timeline</h4>
          <div className="max-h-48 overflow-auto space-y-2">
            {timeline.length === 0 ? <div className="text-sm text-slate-400">No events yet — press the buttons.</div> : (
              timeline.map(it => (
                <div key={it.id} className={"p-2 rounded " + (theme === 'tech' ? 'bg-[rgba(255,255,255,0.02)]' : 'bg-white')}>
                  <div className="text-xs small-mono">{it.ts}</div>
                  <div className="text-sm">Type: <strong>{it.type}</strong> — {it.note}</div>
                  <div className="text-xs text-slate-400">Prev: {it.prev ?? '-'} → Next: {it.next ?? '-'}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <aside className={"p-4 rounded-xl " + s.card}>
        <h3 className="font-semibold small-mono mb-2">Options</h3>
        <label className="flex items-center gap-2 mb-2">
          <input type="checkbox" checked={useFunctional} onChange={() => setUseFunctional(u => !u)} />
          <span className="text-sm">Use functional updates</span>
        </label>

        <div className="mt-4">
          <h4 className="font-semibold small-mono mb-2">History / Time Travel</h4>
          <div className="max-h-48 overflow-auto space-y-2">
            {history.map((h, idx) => (
              <div key={h.ts + idx} className={"p-2 rounded flex justify-between items-center " + (theme === 'tech' ? 'bg-[rgba(255,255,255,0.02)]' : 'bg-white')}>
                <div>
                  <div className="small-mono text-xs">{new Date(h.ts).toLocaleTimeString()}</div>
                  <div className="text-sm">count: <strong>{h.count}</strong></div>
                </div>
                <div>
                  <button onClick={() => travelTo(h)} className={"px-2 py-1 rounded " + (theme === 'tech' ? 'text-[var(--accent)] border border-[rgba(0,246,255,0.06)]' : 'text-slate-700 border border-slate-200')}>Travel</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 text-xs text-slate-400 small-mono">
          <p><strong>Tip:</strong> Functional updates are safe for sequential updates. Try toggling the checkbox then pressing <code>3x setCount()</code>.</p>
        </div>
      </aside>
    </div>
  )
}

// helper travelTo defined after to avoid hoisting confusion
function travelTo(entry){
  // this will be replaced at runtime by the Visualizer component's travelTo via closure binding
  console.warn('travelTo placeholder — should be replaced by component instance')
}
