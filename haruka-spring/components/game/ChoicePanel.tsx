'use client';

import { motion } from 'framer-motion';
import { Choice } from '@/types/game';

type Props = {
  choices: Choice[];
  onChoose: (choice: Choice) => void;
};

export default function ChoicePanel({ choices, onChoose }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm px-6"
    >
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-white/70 text-sm mb-6 tracking-widest"
      >
        — 어떻게 할까? —
      </motion.p>
      <div className="flex flex-col gap-4 w-full max-w-md">
        {choices.map((choice, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChoose(choice)}
            className="w-full text-center px-6 py-4 bg-white text-gray-800 font-bold text-base rounded-2xl shadow-xl border-2 border-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-600 transition-colors"
          >
            {choice.text}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
