'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { AffinityState } from '@/types/game';
import { RouteId } from '@/lib/gameEngine';

type HeroineConfig = {
  label: string;
  key: keyof Omit<AffinityState, 'yunaObsession'>;
  color: string;
  heartColor: string;
};

const HEROINES: HeroineConfig[] = [
  { label: 'ハルカ', key: 'haruka', color: 'bg-sky-400',    heartColor: 'text-sky-300' },
  { label: 'アオイ', key: 'aoi',    color: 'bg-orange-400', heartColor: 'text-orange-300' },
  { label: 'ユナ',   key: 'yuna',   color: 'bg-purple-400', heartColor: 'text-purple-300' },
];

const SINGLE_ROUTE: Record<Exclude<RouteId, 'common'>, HeroineConfig> = {
  haruka: HEROINES[0],
  aoi:    HEROINES[1],
  yuna:   HEROINES[2],
};

type Props = {
  affinity: AffinityState;
  route: RouteId;
};

function AffinityBar({ affinity, route }: Props) {
  if (route === 'common') {
    return (
      <div className="flex gap-3 px-3 py-2 bg-black/40 backdrop-blur-sm rounded-full">
        {HEROINES.map((h) => (
          <MiniBar key={h.key} config={h} value={affinity[h.key]} />
        ))}
      </div>
    );
  }

  const cfg = SINGLE_ROUTE[route];
  const value = affinity[cfg.key];
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full">
      <motion.span
        key={clamped}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 0.3 }}
        className={`text-lg ${cfg.heartColor}`}
      >
        ❤
      </motion.span>
      <span className="text-white/70 text-xs font-bold">{cfg.label}</span>
      <div className="w-28 h-2 bg-white/20 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${cfg.color} rounded-full`}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      <span className="text-white text-xs font-bold w-7">{clamped}</span>
    </div>
  );
}

function MiniBar({ config, value }: { config: HeroineConfig; value: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="flex flex-col items-center gap-1">
      <span className={`text-xs font-bold ${config.heartColor}`}>{config.label}</span>
      <div className="w-16 h-1.5 bg-white/20 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${config.color} rounded-full`}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      <span className="text-white/60 text-xs">{clamped}</span>
    </div>
  );
}

export default memo(AffinityBar);
