'use client';

import { useState, useEffect, useRef, memo } from 'react';
import { motion } from 'framer-motion';
import { DialogueLine } from '@/types/game';

const SPEAKER_COLOR: Record<string, string> = {
  '유이치': 'bg-sky-400 text-white',
  '하루카': 'bg-pink-400 text-white',
  '나레이터': 'bg-gray-500 text-white',
};

function getSpeakerColor(speaker: string) {
  return SPEAKER_COLOR[speaker] ?? 'bg-indigo-400 text-white';
}

type Props = {
  line: DialogueLine;
  onAdvance: () => void;
};

function DialogueBox({ line, onAdvance }: Props) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  // 최신 값을 ref로 유지 — 클로저 stale 없이 이벤트 핸들러에서 접근
  const doneRef = useRef(false);
  const lineRef = useRef(line);
  const onAdvanceRef = useRef(onAdvance);

  doneRef.current = done;
  lineRef.current = line;
  onAdvanceRef.current = onAdvance;

  // 타이핑 애니메이션 — line이 바뀔 때만
  useEffect(() => {
    setDisplayed('');
    setDone(false);
    doneRef.current = false;

    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(lineRef.current.text.slice(0, i));
      if (i >= lineRef.current.text.length) {
        clearInterval(timer);
        setDone(true);
        doneRef.current = true;
      }
    }, 15);

    return () => clearInterval(timer);
  }, [line]);

  // 키보드 리스너 — 마운트 시 한 번만 등록, ref로 최신 상태 접근
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' && e.code !== 'Enter') return;
      e.preventDefault();
      if (!doneRef.current) {
        setDisplayed(lineRef.current.text);
        setDone(true);
        doneRef.current = true;
      } else {
        onAdvanceRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []); // 의도적 빈 deps — ref로 최신값 접근

  function handleClick() {
    if (!done) {
      setDisplayed(line.text);
      setDone(true);
    } else {
      onAdvance();
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-5 cursor-pointer select-none"
      onClick={handleClick}
    >
      <div className="mb-3">
        <span className={`text-xs font-bold px-3 py-1 rounded-full ${getSpeakerColor(line.speaker)}`}>
          {line.speaker}
        </span>
      </div>
      <p className="text-white text-base leading-relaxed min-h-[3rem]">
        {displayed}
        {!done && <span className="animate-pulse">▌</span>}
      </p>
      {done && (
        <p className="text-right mt-2 text-white/40 text-xs">클릭 또는 스페이스 ▶</p>
      )}
    </motion.div>
  );
}

export default memo(DialogueBox);
