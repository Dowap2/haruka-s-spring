import { GameState, GameAction, AffinityState, Scene } from '@/types/game';
import { getScene } from './storyData';

const SAVE_KEY = 'haruto_story_save';

export const initialAffinity: AffinityState = {
  haruka: 10,
  aoi: 10,
  yuna: 10,
  yunaObsession: 0,
};

export const initialState: GameState = {
  currentSceneId: 'scene_01',
  affinity: initialAffinity,
  flags: [],
  dialogueIndex: 0,
  variables: {},
};

// ─── 저장/불러오기 ───────────────────────────────────────

let saveTimer: ReturnType<typeof setTimeout> | null = null;

export function saveGame(state: GameState): void {
  if (typeof window === 'undefined') return;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  }, 400);
}

export function loadGame(): GameState | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as GameState;
    if (!parsed.affinity || typeof parsed.affinity !== 'object') parsed.affinity = initialAffinity;
    if (!parsed.variables) parsed.variables = {};
    if (!parsed.flags) parsed.flags = [];
    return parsed;
  } catch {
    return null;
  }
}

export function hasSave(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(SAVE_KEY) !== null;
}

export function clearSave(): void {
  if (typeof window === 'undefined') return;
  if (saveTimer) clearTimeout(saveTimer);
  localStorage.removeItem(SAVE_KEY);
}

// ─── 분기 해석 ───────────────────────────────────────────

function clamp(v: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, v));
}

function applyAffinityDelta(current: AffinityState, delta: Partial<AffinityState> = {}): AffinityState {
  return {
    haruka: clamp(current.haruka + (delta.haruka ?? 0)),
    aoi:    clamp(current.aoi    + (delta.aoi    ?? 0)),
    yuna:   clamp(current.yuna   + (delta.yuna   ?? 0)),
    yunaObsession: current.yunaObsession + (delta.yunaObsession ?? 0),
  };
}

export function resolveNextScene(scene: Scene, state: GameState): string | undefined {
  if (scene.branches) {
    const match = scene.branches.find((b) => b.condition(state));
    if (match) return match.nextSceneId;
  }
  return scene.nextSceneId;
}

function transitionTo(sceneId: string, state: GameState): GameState {
  const scene = getScene(sceneId);
  if (!scene) return state;
  const next: GameState = { ...state, currentSceneId: sceneId, dialogueIndex: 0 };
  if (scene.dialogues.length === 0 && !scene.choices && !scene.endingType) {
    const nextId = resolveNextScene(scene, next);
    if (nextId) return transitionTo(nextId, next);
  }
  return next;
}

// ─── 리듀서 ──────────────────────────────────────────────

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'LOAD':
      return action.state;

    case 'ADVANCE': {
      const scene = getScene(state.currentSceneId);
      if (!scene) return state;
      const nextIndex = state.dialogueIndex + 1;
      if (nextIndex < scene.dialogues.length) {
        return { ...state, dialogueIndex: nextIndex };
      }
      if (scene.choices) {
        return { ...state, dialogueIndex: nextIndex };
      }
      const nextId = resolveNextScene(scene, state);
      if (!nextId) return state;
      return transitionTo(nextId, state);
    }

    case 'CHOOSE': {
      const { choice } = action;
      const newAffinity = applyAffinityDelta(state.affinity, choice.affinityDelta);
      const newFlags = choice.flag ? [...state.flags, choice.flag] : state.flags;
      const newVariables = choice.setVariables
        ? { ...state.variables, ...choice.setVariables }
        : state.variables;
      return transitionTo(choice.nextSceneId, {
        ...state,
        affinity: newAffinity,
        flags: newFlags,
        variables: newVariables,
      });
    }

    default:
      return state;
  }
}

// ─── 유틸 ────────────────────────────────────────────────

export type RouteId = 'common' | 'haruka' | 'aoi' | 'yuna';

export function getRouteId(sceneId: string): RouteId {
  if (sceneId.startsWith('scene_S') || sceneId.startsWith('ending_haruka')) return 'haruka';
  if (sceneId.startsWith('scene_J') || sceneId.startsWith('ending_aoi'))    return 'aoi';
  if (sceneId.startsWith('scene_Y') || sceneId.startsWith('ending_yuna'))   return 'yuna';
  return 'common';
}
