'use client';

import { memo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Emotion } from '@/types/game';

// ハルカ 실제 이미지 매핑
const HARUKA_IMAGES: Record<Emotion, string> = {
  normal:  '/sprites/haruka_normal.png',
  happy:   '/sprites/haruka_happy.png',
  shy:     '/sprites/haruka_nervous.png',
  nervous: '/sprites/haruka_nervous.png',
  angry:   '/sprites/haruka_angry.png',
  sad:     '/sprites/haruka_normal.png',
  yandere: '/sprites/haruka_angry.png',
};

// アオイ / ユナ 이모지 플레이스홀더
type EmojiStyle = { bg: string; emoji: string };

const EMOJI_CONFIG: Record<string, Record<string, EmojiStyle>> = {
  'アオイ': {
    normal:  { bg: 'bg-orange-100/90', emoji: '😒' },
    happy:   { bg: 'bg-rose-200/90',   emoji: '😳' },
    shy:     { bg: 'bg-red-200/90',    emoji: '😳' },
    nervous: { bg: 'bg-yellow-200/90', emoji: '😰' },
    sad:     { bg: 'bg-slate-200/90',  emoji: '😞' },
    angry:   { bg: 'bg-orange-300/90', emoji: '😤' },
    yandere: { bg: 'bg-red-700/90',    emoji: '😈' },
  },
  'ユナ': {
    normal:  { bg: 'bg-purple-100/90', emoji: '😊' },
    happy:   { bg: 'bg-pink-200/90',   emoji: '😍' },
    shy:     { bg: 'bg-pink-100/90',   emoji: '🙈' },
    nervous: { bg: 'bg-purple-200/90', emoji: '😅' },
    sad:     { bg: 'bg-purple-300/90', emoji: '😢' },
    angry:   { bg: 'bg-red-600/90',    emoji: '😠' },
    yandere: { bg: 'bg-red-900/90',    emoji: '😈' },
  },
};

const FALLBACK: EmojiStyle = { bg: 'bg-gray-300/90', emoji: '😶' };

type Props = { characterName: string; emotion: Emotion };

function CharacterSprite({ characterName, emotion }: Props) {
  const isHaruka = characterName === 'ハルカ';

  const motionAnim =
    emotion === 'yandere'
      ? { x: [0, -5, 5, -5, 5, 0] }
      : emotion === 'nervous' || emotion === 'shy'
      ? { y: [0, -4, 0] }
      : emotion === 'angry'
      ? { rotate: [-1, 1, -1, 1, 0] }
      : {};

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${characterName}-${emotion}`}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 30 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="flex flex-col items-center"
      >
        <motion.div
          animate={motionAnim}
          transition={{
            duration: 0.45,
            repeat: emotion === 'yandere' ? Infinity : 0,
            repeatDelay: 2,
          }}
          className="relative w-48 h-80 sm:w-56 sm:h-96 md:w-64 md:h-[420px] lg:w-72 lg:h-[480px]"
        >
          {isHaruka ? (
            <Image
              src={HARUKA_IMAGES[emotion]}
              alt={`ハルカ`}
              fill
              className="object-contain object-bottom drop-shadow-2xl"
              priority
            />
          ) : (
            <EmojiSprite name={characterName} emotion={emotion} />
          )}
        </motion.div>

        {/* 캐릭터 이름 뱃지 */}
        <span className="mt-1 text-xs font-bold text-white/80 bg-black/40 backdrop-blur-sm px-3 py-0.5 rounded-full shadow">
          {characterName}
        </span>
      </motion.div>
    </AnimatePresence>
  );
}

function EmojiSprite({ name, emotion }: { name: string; emotion: Emotion }) {
  const cfg = EMOJI_CONFIG[name]?.[emotion] ?? FALLBACK;
  return (
    <div className={`w-full h-full ${cfg.bg} rounded-3xl flex items-center justify-center text-8xl shadow-2xl border-2 border-white/20 backdrop-blur-sm`}>
      {cfg.emoji}
    </div>
  );
}

export default memo(CharacterSprite);
