import { engine } from '../game/engine'
import { useGameStore } from '../game/flagManager'

type StepFn = () => Promise<void>

// 한 줄씩 대기하는 헬퍼 (클릭 이벤트를 Promise로 감쌈)
function waitForClick(): Promise<void> {
  return new Promise((resolve) => {
    const handler = () => {
      window.removeEventListener('click', handler)
      window.removeEventListener('keydown', handler as EventListener)
      resolve()
    }
    window.addEventListener('click', handler, { once: true })
    window.addEventListener('keydown', handler as EventListener, { once: true })
  })
}

async function say(
  character: 'haru' | 'sei' | 'rina' | null,
  text: string,
  expression?: 'smile' | 'sad' | 'blush' | 'neutral'
) {
  if (character && expression) {
    await engine.getCharacter(character).setExpression(expression)
  }
  engine.showDialogue({ character, text, expression })
  useGameStore.getState().pushHistory(text)
  await waitForClick()
}

// ─────────────────────────────────────────────
// 1일차 스토리
// ─────────────────────────────────────────────

export const day01Steps: StepFn[] = [
  async () => {
    await engine.background.show('classroom_day')
    await say(null, '봄. 새 학기가 시작되었다.')
  },
  async () => {
    await engine.getCharacter('haru').load()
    await engine.getCharacter('haru').slideIn('center')
    await say('haru', '야, 늦잠 잤지? 또.',  'smile')
  },
  async () => {
    await say('haru', '…지각하면 내가 대신 혼나는 거 알지?', 'sad')
  },
  async () => {
    // 선택지
    await new Promise<void>((resolve) => {
      engine.showChoices([
        {
          text: '미안, 하루.',
          onSelect: () => {
            useGameStore.getState().addAffinity('haru', 5)
            resolve()
          },
        },
        {
          text: '네가 왜 혼나?',
          onSelect: () => {
            useGameStore.getState().addAffinity('haru', 2)
            resolve()
          },
        },
      ])
    })
  },
  async () => {
    await say('haru', '됐어. 빨리 자리 가.',  'smile')
    await engine.background.crossFade('hallway_day')
  },
  async () => {
    await engine.getCharacter('haru').fadeOut()
    await say(null, '복도를 걷다가 누군가와 부딪혔다.')
  },
  async () => {
    await engine.getCharacter('sei').load()
    await engine.getCharacter('sei').slideIn('right')
    await say('sei', '…앞을 보고 다니지 않나요.',  'sad')
  },
  async () => {
    await say('sei', '다음엔 없어요.',  'neutral')
    await engine.getCharacter('sei').fadeOut()
  },
  async () => {
    await engine.background.crossFade('rooftop_day')
    await say(null, '점심시간, 옥상.')
  },
  async () => {
    await engine.getCharacter('rina').load()
    await engine.getCharacter('rina').slideIn('left')
    await say('rina', '선배~!! 여기 있었어요?', 'smile')
  },
  async () => {
    await say('rina', '오늘 방과 후에 같이 귀가해요!', 'smile')
    useGameStore.getState().addCloseness(3)
  },
  async () => {
    engine.clearDialogue()
    useGameStore.getState().setScene('day01_end')
    await engine.background.crossFade('classroom_evening')
    await say(null, '— 1일차 끝 —')
  },
]

export async function runDay01() {
  for (const step of day01Steps) {
    await step()
  }
}
