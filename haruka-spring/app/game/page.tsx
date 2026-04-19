'use client';

import { useReducer, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Choice, Emotion } from '@/types/game';
import { getScene } from '@/lib/storyData';
import { saveGame, loadGame, initialState, gameReducer, getRouteId } from '@/lib/gameEngine';
import SceneBackground from '@/components/game/SceneBackground';
import CharacterSprite from '@/components/game/CharacterSprite';
import DialogueBox from '@/components/game/DialogueBox';
import ChoicePanel from '@/components/game/ChoicePanel';
import AffinityBar from '@/components/game/AffinityBar';
import EndingScreen from '@/components/game/EndingScreen';

const HEROINE_NAMES = new Set(['ハルカ', 'アオイ', 'ユナ']);

export default function GamePage() {
  const router = useRouter();
  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    const saved = loadGame();
    if (saved) dispatch({ type: 'LOAD', state: saved });
  }, []);

  useEffect(() => {
    saveGame(state);
  }, [state]);

  const handleAdvance = useCallback(() => dispatch({ type: 'ADVANCE' }), []);
  const handleChoice  = useCallback((choice: Choice) => dispatch({ type: 'CHOOSE', choice }), []);
  const handleRestart = useCallback(() => router.push('/'), [router]);

  const scene = getScene(state.currentSceneId);
  if (!scene) return null;

  const route = getRouteId(state.currentSceneId);

  if (scene.endingType) {
    return (
      <div className="w-screen h-screen">
        <EndingScreen
          type={scene.endingType}
          title={scene.endingTitle}
          text={scene.endingText}
          onRestart={handleRestart}
        />
      </div>
    );
  }

  const allDialoguesDone = state.dialogueIndex >= scene.dialogues.length;
  const showChoices = allDialoguesDone && !!scene.choices;
  const currentLine = allDialoguesDone ? undefined : scene.dialogues[state.dialogueIndex];

  // 현재 대사까지 중 가장 최근에 말한 히로인
  const sprite = (() => {
    const upTo = Math.min(state.dialogueIndex + 1, scene.dialogues.length);
    for (let i = upTo - 1; i >= 0; i--) {
      if (HEROINE_NAMES.has(scene.dialogues[i].speaker)) {
        return { name: scene.dialogues[i].speaker, emotion: scene.dialogues[i].emotion as Emotion };
      }
    }
    if (route === 'haruka') return { name: 'ハルカ', emotion: 'normal' as Emotion };
    if (route === 'aoi')    return { name: 'アオイ', emotion: 'normal' as Emotion };
    if (route === 'yuna')   return { name: 'ユナ',   emotion: 'normal' as Emotion };
    return null;
  })();

  return (
    <div className="w-screen h-screen overflow-hidden">
      <SceneBackground background={scene.background}>

        {/* ── 호감도 바 (상단 중앙) ── */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30">
          <AffinityBar affinity={state.affinity} route={route} />
        </div>

        {/* ── 캐릭터 스프라이트 (우측 하단 고정, 장소에 서있는 느낌) ── */}
        {sprite && (
          <div className="absolute bottom-0 right-[4%] sm:right-[6%] md:right-[8%] z-20 pointer-events-none">
            <CharacterSprite characterName={sprite.name} emotion={sprite.emotion} />
          </div>
        )}

        {/* ── 대화창 (하단 고정, 캐릭터 앞에 깔림) ── */}
        {currentLine && (
          <div className="absolute bottom-0 left-0 right-0 z-30 px-4 pb-5 md:pr-[42%]">
            <DialogueBox line={currentLine} onAdvance={handleAdvance} />
          </div>
        )}

        {/* ── 선택지 (전체 오버레이) ── */}
        {showChoices && scene.choices && (
          <ChoicePanel choices={scene.choices} onChoose={handleChoice} />
        )}

      </SceneBackground>
    </div>
  );
}
