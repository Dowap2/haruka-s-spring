'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { hasSave, clearSave, saveGame, initialState } from '@/lib/gameEngine';

export default function TitlePage() {
  const router = useRouter();
  const [saveExists, setSaveExists] = useState(false);

  useEffect(() => {
    setSaveExists(hasSave());
  }, []);

  function startNew() {
    clearSave();
    saveGame(initialState);
    router.push('/game');
  }

  function continueGame() {
    router.push('/game');
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 flex flex-col items-center justify-center gap-8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl"
            style={{ left: `${8 + i * 8}%`, top: '-2rem' }}
            animate={{ y: ['0vh', '110vh'], rotate: [0, 360], opacity: [0, 0.7, 0] }}
            transition={{ duration: 6 + i * 0.5, repeat: Infinity, delay: i * 0.4, ease: 'linear' }}
          >
            🌸
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10"
      >
        <h1 className="text-5xl md:text-7xl font-black text-rose-500 drop-shadow-md tracking-wide">
          하루카의 봄
        </h1>
        <p className="mt-2 text-rose-300 text-sm tracking-widest">はるかの春 · Haruka&apos;s Spring</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="flex flex-col gap-4 z-10 w-full max-w-xs"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={startNew}
          className="w-full py-4 bg-rose-400 hover:bg-rose-500 text-white font-bold rounded-2xl shadow-lg text-lg transition-colors"
        >
          처음부터 시작
        </motion.button>

        {saveExists && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={continueGame}
            className="w-full py-4 bg-white/70 hover:bg-white text-rose-500 font-bold rounded-2xl shadow border border-rose-200 text-lg transition-colors backdrop-blur-sm"
          >
            이어하기
          </motion.button>
        )}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 text-rose-300/60 text-xs z-10"
      >
        © 2024 하루카의 봄 · Visual Novel
      </motion.p>
    </div>
  );
}
