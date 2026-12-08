import Link from 'next/link';
import { ArrowUpRight, Zap } from 'lucide-react';
import { getTopbarCampaign, isTopbarLive } from '@/data/topbar-offers';
import { bfcmNow, getActivePhase } from '@/lib/bfcm';
import BfcmTopBar from '@/app/_components/BfcmTopBar';

/* Sitewide announcement bar — sits above Navbar, height driven by --topbar-h (globals.css).
   Copy rotates monthly via getActiveTopbarOffer() (data/topbar-offers.ts) — same discount
   all year, only the occasion name changes. During a themed /special-offers/ window
   (getActiveOccasion) the name and accent colour follow that occasion instead. NOTE: this is a server component rendered inside
   the static root layout, so the active month is resolved at build time unless the route
   opts into ISR (export const revalidate) or dynamic rendering — ask before adding that,
   it changes caching for every page. */
export default function Topbar() {
  // An active BFCM phase takes over the slot; outside the phases the original behaviour is unchanged.
  const phase = getActivePhase(bfcmNow());
  if (phase) return <BfcmTopBar phase={phase} />;

  if (!isTopbarLive()) {
    // Collapse the offsets Navbar and <main> derive from the bar's height.
    return <style>{':root{--topbar-h:0px}'}</style>;
  }

  const { offer, accent, ink } = getTopbarCampaign();

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] flex items-center justify-center gap-2 px-4 text-white"
      style={{ height: 'var(--topbar-h)', backgroundColor: '#0A0A0A' }}
    >
      <Zap
        size={13}
        className="hidden shrink-0 text-brand sm:block"
        style={accent ? { color: accent } : undefined}
        fill="currentColor"
        strokeWidth={0}
      />
      <p className="truncate text-[12.5px] font-medium text-white">
        <span className="hidden sm:inline">{offer.headline}</span>
        <span className="sm:hidden">{offer.headlineShort}</span>
      </p>
      <Link
        href={offer.url}
        className="ml-1 flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold text-black transition-opacity hover:opacity-90"
        style={{ backgroundColor: accent ?? '#1DB894', ...(ink ? { color: ink } : null) }}
      >
        {offer.ctaLabel} <ArrowUpRight size={12} />
      </Link>
    </div>
  );
}
