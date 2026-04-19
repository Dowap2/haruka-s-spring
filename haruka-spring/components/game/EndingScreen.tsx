'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { EndingType } from '@/types/game';

type EndingStyle = {
  bg: string;
  titleColor: string;
  textColor: string;
  btnClass: string;
  noise?: boolean;
};

const ENDING_STYLES: Record<string, EndingStyle> = {
  success: {
    bg: 'from-pink-300 via-rose-200 to-yellow-200',
    titleColor: 'text-rose-600',
    textColor: 'text-gray-700',
    btnClass: 'border-rose-400 text-rose-600 hover:bg-rose-100',
  },
  failure: {
    bg: 'from-gray-400 via-slate-300 to-gray-200',
    titleColor: 'text-gray-600',
    textColor: 'text-gray-700',
    btnClass: 'border-gray-500 text-gray-600 hover:bg-gray-200',
  },
  bad: {
    bg: 'from-gray-900 via-red-900 to-purple-950',
    titleColor: 'text-red-400',
    textColor: 'text-red-200',
    btnClass: 'border-red-500 text-red-400 hover:bg-red-900/50',
    noise: true,
  },
  // 구버전 호환
  kidnap: {
    bg: 'from-gray-900 via-red-900 to-purple-950',
    titleColor: 'text-red-400',
    textColor: 'text-red-200',
    btnClass: 'border-red-500 text-red-400 hover:bg-red-900/50',
    noise: true,
  },
};

const FALLBACK_TITLES: Record<string, string> = {
  success: 'HAPPY END',
  failure: 'NORMAL END',
  bad: 'BAD END',
  kidnap: 'BAD END',
};

type Props = {
  type: EndingType;
  title?: string;
  text?: string;
  onRestart: () => void;
};

function EndingScreen({ type, title, text, onRestart }: Props) {
  const style = ENDING_STYLES[type] ?? ENDING_STYLES.failure;
  const displayTitle = title ?? FALLBACK_TITLES[type] ?? 'END';
  const displayText = text ?? '';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className={`w-full h-full bg-gradient-to-br ${style.bg} flex flex-col items-center justify-center gap-8 relative overflow-hidden`}
    >
      {style.noise && <GlitchNoise />}

      <motion.h1
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 120 }}
        className={`text-5xl md:text-7xl font-black tracking-widest ${style.titleColor} drop-shadow-lg`}
      >
        {displayTitle}
      </motion.h1>

      {displayText && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className={`text-center text-base md:text-lg max-w-sm px-6 leading-relaxed ${style.textColor}`}
        >
          {displayText}
        </motion.p>
      )}

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRestart}
        className={`mt-4 px-8 py-3 rounded-full font-bold text-sm border-2 transition-colors ${style.btnClass}`}
      >
        타이틀로 돌아가기
      </motion.button>
    </motion.div>
  );
}

function GlitchNoise() {
  return (
    <>
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-red-500/10 pointer-events-none"
          style={{ top: `${i * 5}%`, left: 0, right: 0, height: `${1 + (i % 3)}px` }}
          animate={{ opacity: [0, 0.6, 0], x: [0, (i % 2 === 0 ? 6 : -6), 0] }}
          transition={{ duration: 0.15 + (i % 3) * 0.1, repeat: Infinity, repeatDelay: (i % 4) * 0.5 }}
        />
      ))}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: [0, 0.04, 0] }}
        transition={{ duration: 0.08, repeat: Infinity, repeatDelay: 0.8 }}
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,0,0,0.04) 2px, rgba(255,0,0,0.04) 4px)' }}
      />
    </>
  );
}

export default memo(EndingScreen);
