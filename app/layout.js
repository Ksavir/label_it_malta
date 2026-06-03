import { fontVariables } from '@/lib/fonts';
import GrainLayer from '@/components/layout/GrainLayer';
import Masthead from '@/components/layout/Masthead';
import ColophonFooter from '@/components/layout/ColophonFooter';
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://label-it-malta.netlify.app'),
  title: {
    default: 'Label it — Personalised name labels for every little adventure',
    template: '%s · Label it · Malta',
  },
  description:
    'Durable, waterproof and kid-friendly personalised name labels for school, nursery, daycare and summer camps across Malta.',
  keywords: ['labels', 'name labels', 'malta', 'kids', 'school', 'personalised', 'iron-on'],
  authors: [{ name: 'Label it · Malta' }],
  creator: 'Label it · Malta',
  openGraph: {
    type: 'website',
    locale: 'en_MT',
    url: 'https://label-it-malta.netlify.app',
    siteName: 'Label it · Malta',
    title: 'Label it — Personalised name labels for every little adventure',
    description: 'Durable, waterproof and kid-friendly personalised name labels for school, nursery, daycare and summer camps across Malta.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Label it — Personalised name labels',
    description: 'Durable, waterproof name labels for the school year. Made in Malta.',
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAF5E8',
};

/**
 * Root layout. The fontVariables string from lib/fonts applies the
 * --font-* CSS variables via next/font. The skip-link is the first
 * focusable element in the tab order (a11y best practice).
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <GrainLayer />
        <Masthead />
        <main id="main">{children}</main>
        <ColophonFooter />
      </body>
    </html>
  );
}
