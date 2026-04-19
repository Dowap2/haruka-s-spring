'use client';

import Image from 'next/image';
import { Background } from '@/types/game';

// 실제 배경 이미지가 있는 배경
const BG_IMAGES: Partial<Record<string, string>> = {
  classroom:         '/bg_classroom.jpg',
  library:           '/bg_library.jpg',
  hallway:           '/bg_hallway.jpg',
  street:            '/bg_street.jpg',
};

// 이미지 없는 배경용 그라디언트 폴백
const BG_GRADIENTS: Record<string, string> = {
  rooftop:           'from-sky-200 to-blue-100',
  dark:              'from-gray-900 to-red-950',
  park:              'from-green-100 to-emerald-50',
  convenience_store: 'from-neutral-100 to-zinc-50',
};

type Props = {
  background: Background;
  children: React.ReactNode;
};

export default function SceneBackground({ background, children }: Props) {
  const imgSrc = BG_IMAGES[background];

  if (imgSrc) {
    return (
      <div className="relative w-full h-full overflow-hidden">
        {/* 배경 이미지 */}
        <Image
          src={imgSrc}
          alt=""
          fill
          className="object-cover object-center"
          priority
        />
        {/* 하단 대화창 가독성용 그라디언트 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {/* 컨텐츠 레이어 */}
        <div className="relative z-10 w-full h-full">{children}</div>
      </div>
    );
  }

  const gradient = BG_GRADIENTS[background] ?? 'from-gray-200 to-gray-100';
  return (
    <div className={`relative w-full h-full bg-gradient-to-br ${gradient} transition-all duration-1000`}>
      {children}
    </div>
  );
}
