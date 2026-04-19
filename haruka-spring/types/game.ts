export type Emotion = 'normal' | 'happy' | 'shy' | 'nervous' | 'yandere' | 'angry' | 'sad';

export type Speaker = 'ハルト' | '나레이터' | 'ハルカ' | 'アオイ' | 'ユナ' | (string & {});
export type Background = 'classroom' | 'library' | 'rooftop' | 'street' | 'dark' | 'park' | 'convenience_store' | 'hallway' | (string & {});
export type EndingType = 'success' | 'failure' | 'bad' | (string & {});

export type DialogueLine = {
  speaker: Speaker;
  text: string;
  emotion: Emotion;
};

export type AffinityState = {
  haruka: number;
  aoi: number;
  yuna: number;
  yunaObsession: number;
};

export type AffinityDelta = Partial<AffinityState>;

export type Choice = {
  text: string;
  affinityDelta?: AffinityDelta;
  nextSceneId: string;
  flag?: string;
  setVariables?: Record<string, string | number | boolean>;
};

export type BranchCondition = {
  condition: (state: Omit<GameState, 'dialogueIndex'>) => boolean;
  nextSceneId: string;
};

export type Scene = {
  id: string;
  background: Background;
  dialogues: DialogueLine[];
  choices?: Choice[];
  branches?: BranchCondition[];
  nextSceneId?: string;
  endingType?: EndingType;
  endingTitle?: string;
  endingText?: string;
};

export type GameState = {
  currentSceneId: string;
  affinity: AffinityState;
  flags: string[];
  dialogueIndex: number;
  variables: Record<string, string | number | boolean>;
};

export type GameAction =
  | { type: 'ADVANCE' }
  | { type: 'CHOOSE'; choice: Choice }
  | { type: 'LOAD'; state: GameState };
