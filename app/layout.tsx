import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'iQOO SOUL India | Premium Esports Homepage',
  description: "A luxury esports homepage mockup for iQOO SOUL India's BGMI legacy."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
