import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AKAI STREAM',
  description: 'Cyberpunk Anime streaming platform with premium immersive UX.',
  icons: '/favicon.ico'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
