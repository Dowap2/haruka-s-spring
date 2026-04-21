import { create } from 'zustand'

export type CharacterId = 'haru' | 'sei' | 'rina'
export type Expression = 'smile' | 'sad' | 'blush' | 'neutral'

interface AffinityMap {
  haru: number
  sei: number
  rina: number
}

interface GameState {
  // 스토리 분기 플래그
  flags: Record<string, boolean>
  // 호감도 0~100
  affinity: AffinityMap
  // 집착도 (세이 전용) 0~100
  obsession: number
  // 친밀도 (리나 루트) 0~100
  closeness: number
  // 현재 씬
  currentScene: string
  // 읽은 대화 기록
  history: string[]
}

interface GameActions {
  setFlag: (key: string, value: boolean) => void
  addAffinity: (charId: CharacterId, amount: number) => void
  addObsession: (amount: number) => void
  addCloseness: (amount: number) => void
  setScene: (sceneId: string) => void
  pushHistory: (text: string) => void
  resetGame: () => void
}

const initialState: GameState = {
  flags: {},
  affinity: { haru: 0, sei: 0, rina: 0 },
  obsession: 0,
  closeness: 0,
  currentScene: 'day01_start',
  history: [],
}

const clamp = (val: number, min = 0, max = 100) =>
  Math.min(max, Math.max(min, val))

export const useGameStore = create<GameState & GameActions>((set) => ({
  ...initialState,

  setFlag: (key, value) =>
    set((s) => ({ flags: { ...s.flags, [key]: value } })),

  addAffinity: (charId, amount) =>
    set((s) => ({
      affinity: {
        ...s.affinity,
        [charId]: clamp(s.affinity[charId] + amount),
      },
    })),

  addObsession: (amount) =>
    set((s) => ({ obsession: clamp(s.obsession + amount) })),

  addCloseness: (amount) =>
    set((s) => ({ closeness: clamp(s.closeness + amount) })),

  setScene: (sceneId) => set({ currentScene: sceneId }),

  pushHistory: (text) =>
    set((s) => ({ history: [...s.history, text] })),

  resetGame: () => set(initialState),
}))
