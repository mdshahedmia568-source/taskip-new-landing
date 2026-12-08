import type { Metadata } from 'next';
import Topbar from './(homepage)/_components/Topbar';
import './globals.css';

/* The promo bar picks its campaign from the server clock, so the page is
   re-rendered at most once an hour instead of being frozen at build time. */
export const revalidate = 3600;

const TITLE = 'AI-First Client Portal Software for Agencies | Taskip';
const DESCRIPTION =
  'Taskip is the AI-first client portal for agencies. Manage clients, projects, invoicing & support with a built-in AI agent and MCP server. Try free.';

export const metadata: Metadata = {
  metadataBase: new URL('https://taskip.net'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://taskip.net',
    siteName: 'Taskip',
    type: 'website',
    images: [
      {
        url: '/images/taskip-og-meta-image.png',
        width: 2506,
        height: 1294,
        alt: 'Taskip homepage: AI-First Client Portal Software for Agencies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/taskip-og-meta-image.png'],
    site: '@taskipapp',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/inter-tight-v9-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
        {/* Promo bar on top; the homepage renders its own navbar and footer. */}
        <Topbar />
        <main style={{ paddingTop: 'var(--topbar-h)' }}>{children}</main>
      </body>
    </html>
  );
}
