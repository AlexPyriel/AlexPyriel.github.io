import type { Metadata } from 'next';
import { de, LANGUAGE_ALTERNATES } from '../content';
import '../globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://alexpyriel.github.io'),
  icons: { icon: '/favicon.svg' },
  title: de.meta.title,
  description: de.meta.description,
  alternates: { canonical: '/de/', languages: LANGUAGE_ALTERNATES },
  openGraph: {
    title: de.meta.title,
    description: de.meta.ogDescription,
    type: 'website',
    locale: 'de',
    images: [],
  },
  twitter: {
    card: 'summary',
    title: de.meta.title,
    description: de.meta.ogDescription,
    images: [],
  },
};

export default function DeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
