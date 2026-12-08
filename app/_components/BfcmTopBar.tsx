import { Zap } from 'lucide-react';
import { BFCM_LINK, bfcmBadgeStyle, type BfcmPhase } from '@/lib/bfcm';
import BfcmTopBarControls from './BfcmTopBarControls';

/* Sitewide offer bar for the active BFCM phase. Server-rendered into the fixed --topbar-h slot (globals.css),
   so it never shifts layout. Not dismissible. */
export default function BfcmTopBar({ phase }: { phase: BfcmPhase }) {
  const { bg, accent, ink, icon } = phase.theme;
  const hot = phase.id === 'bf';
  // "Black Friday: 40% off..." -> the occasion name gets the accent colour.
  const split = phase.bar.indexOf(': ');
  const label = phase.bar.slice(0, split + 1);
  const rest = phase.bar.slice(split + 1);
  const restShort = phase.barShort.slice(phase.barShort.indexOf(': ') + 1);
  return (
    <div
      id="bfcm-bar"
      role="region"
      aria-label={`${phase.occasion} offer`}
      className="fixed inset-x-0 top-0 z-[60] flex items-center justify-center gap-2 overflow-hidden px-3 text-white sm:gap-3"
      style={{
        height: 'var(--topbar-h)',
        backgroundColor: bg,
        backgroundImage: `radial-gradient(60% 140% at 50% 0%, ${accent}33, transparent 70%)`,
      }}
    >
      <span aria-hidden className="bfcm-shimmer pointer-events-none absolute inset-y-0 w-1/4" style={{ background: `linear-gradient(90deg, transparent, ${accent}22, transparent)` }} />
      {icon && <span aria-hidden className="hidden shrink-0 text-[14px] sm:inline">{icon}</span>}
      <a
        href={BFCM_LINK}
        className="bfcm-badge relative inline-flex shrink-0 -rotate-3 items-center gap-1 rounded-md px-2.5 py-[3px] text-[11px] font-black uppercase tracking-wider sm:text-[12px]"
        style={bfcmBadgeStyle(phase)}
      >
        <Zap size={12} fill="currentColor" strokeWidth={0} aria-hidden />
        {label.replace(/:$/, '')}
      </a>
      <a href={BFCM_LINK} className="relative line-clamp-2 min-w-0 text-[11.5px] font-medium leading-[1.15] text-white hover:underline sm:line-clamp-1 sm:text-[12.5px] sm:leading-normal">
        <span className="hidden sm:inline">{rest}</span>
        <span className="sm:hidden">{restShort}</span>
      </a>
      <BfcmTopBarControls code={phase.code} endsAt={phase.end} accent={accent} hot={hot} />
    </div>
  );
}
