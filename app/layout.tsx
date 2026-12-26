import { WORK_CARDS } from './work-cards';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mohamed Adel — Senior Frontend Engineer',
  description:
    `Senior frontend engineer in Cairo. React, Next.js and TypeScript for UK and Canadian product teams. ${WORK_CARDS.length} products built end to end.`,
  themeColor: '#c2d8e1',
  openGraph: {
    title: 'Mohamed Adel — Senior Frontend Engineer',
    description:
      `React, Next.js and TypeScript for UK and Canadian product teams, from Cairo. ${WORK_CARDS.length} products built end to end.`,
    type: 'website',
    images: ['/assets/img/nexsphere.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/assets/fonts/inter-tight-normal-300_800-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link rel="stylesheet" href="/styles.css" />
        <link rel="stylesheet" href="/assets/work-strip.css" />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
