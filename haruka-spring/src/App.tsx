import { useEffect, useRef, useState } from 'react'
import { engine } from './game/engine'
import { runDay01 } from './story/day01'
import { DialogueBox } from './components/DialogueBox'

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  const [started, setStarted] = useState(false)
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current || !canvasRef.current) return
    initialized.current = true

    engine.init(canvasRef.current)
      .then(() => setReady(true))
      .catch((err) => console.error('[Engine] init failed:', err))

    return () => {
      engine.destroy()
    }
  }, [])

  const handleStart = () => {
    setStarted(true)
    runDay01().catch(console.error)
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#000' }}>
      {/* Pixi.js 캔버스 */}
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
      />

      {/* React UI 오버레이 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      >
        <DialogueBox />
      </div>

      {/* 타이틀 화면 */}
      {ready && !started && (
        <div style={titleStyles.overlay}>
          <h1 style={titleStyles.title}>하루카의 봄</h1>
          <p style={titleStyles.subtitle}>春に落ちる</p>
          <button style={titleStyles.startBtn} onClick={handleStart}>
            START
          </button>
        </div>
      )}
    </div>
  )
}

const titleStyles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(0,0,0,0.65)',
    backdropFilter: 'blur(4px)',
    gap: 16,
  },
  title: {
    color: '#fff',
    fontSize: 52,
    fontFamily: '"Noto Serif KR", serif',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textShadow: '0 2px 20px rgba(255,200,100,0.4)',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 18,
    fontFamily: '"Noto Serif JP", serif',
    letterSpacing: '0.2em',
  },
  startBtn: {
    marginTop: 32,
    padding: '14px 48px',
    fontSize: 18,
    fontFamily: '"Noto Serif KR", serif',
    letterSpacing: '0.3em',
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.5)',
    color: '#fff',
    borderRadius: 6,
    cursor: 'pointer',
    transition: 'all 0.25s',
  },
}
