import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '하루카의 봄',
  description: '비주얼 노벨 미연시 게임',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="antialiased overflow-hidden">{children}</body>
    </html>
  );
}
