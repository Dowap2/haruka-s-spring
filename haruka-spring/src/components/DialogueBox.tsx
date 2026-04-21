import { useEffect, useState } from 'react'
import { engine } from '../game/engine'
import type { DialogueLine, Choice } from '../game/engine'

const CHAR_NAMES: Record<string, string> = {
  haru: '하루',
  sei: '세이',
  rina: '리나',
}

export function DialogueBox() {
  const [line, setLine] = useState<DialogueLine | null>(null)
  const [choices, setChoices] = useState<Choice[]>([])

  useEffect(() => {
    engine.setDialogueHandler(setLine)
    engine.setChoiceHandler(setChoices)
  }, [])

  if (!line && choices.length === 0) return null

  return (
    <div style={styles.overlay}>
      {choices.length > 0 ? (
        <div style={styles.choiceBox}>
          {choices.map((c, i) => (
            <button
              key={i}
              style={styles.choiceBtn}
              onClick={() => {
                setChoices([])
                c.onSelect()
              }}
            >
              {c.text}
            </button>
          ))}
        </div>
      ) : line ? (
        <div style={styles.dialogueBox}>
          {line.character && (
            <div style={styles.nameTag}>
              {CHAR_NAMES[line.character] ?? line.character}
            </div>
          )}
          <p style={styles.text}>{line.text}</p>
          <span style={styles.arrow}>▼</span>
        </div>
      ) : null}
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    padding: '0 40px 40px',
  },
  dialogueBox: {
    pointerEvents: 'auto',
    width: '100%',
    maxWidth: 900,
    background: 'rgba(10, 10, 20, 0.82)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: 12,
    padding: '20px 28px 16px',
    color: '#f0f0f0',
    fontFamily: '"Noto Serif KR", "Noto Serif JP", serif',
    position: 'relative',
    backdropFilter: 'blur(6px)',
    cursor: 'pointer',
  },
  nameTag: {
    fontSize: 15,
    fontWeight: 700,
    color: '#ffd580',
    marginBottom: 8,
    letterSpacing: '0.05em',
  },
  text: {
    fontSize: 18,
    lineHeight: 1.75,
    letterSpacing: '0.03em',
  },
  arrow: {
    position: 'absolute',
    bottom: 10,
    right: 16,
    fontSize: 12,
    color: 'rgba(255,255,255,0.45)',
    animation: 'blink 1.2s step-start infinite',
  },
  choiceBox: {
    pointerEvents: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    width: '100%',
    maxWidth: 500,
    marginBottom: 60,
  },
  choiceBtn: {
    background: 'rgba(10, 10, 20, 0.85)',
    border: '1px solid rgba(255,255,255,0.25)',
    borderRadius: 8,
    color: '#f0f0f0',
    fontFamily: '"Noto Serif KR", serif',
    fontSize: 16,
    padding: '14px 24px',
    cursor: 'pointer',
    backdropFilter: 'blur(6px)',
    transition: 'background 0.2s, border-color 0.2s',
  },
}
