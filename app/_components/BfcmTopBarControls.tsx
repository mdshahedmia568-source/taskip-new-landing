'use client';

import { useEffect, useState } from 'react';
import { BFCM_LINK } from '@/lib/bfcm';

const pad = (n: number) => String(n).padStart(2, '0');

export function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function Tile({ value, label, flip, hot }: { value: number; label: string; flip?: boolean; hot?: boolean }) {
  return (
    <span className="flex flex-col items-center leading-none">
      <span
        className="min-w-[26px] overflow-hidden rounded-md px-1 py-[3px] text-center text-[14px] font-black tabular-nums"
        style={
          hot
            ? { backgroundImage: 'linear-gradient(180deg, #E11D1D, #B91212)', color: '#ffffff', boxShadow: 'inset 0 0 0 1px #FFD60A99' }
            : { backgroundColor: 'rgba(255,255,255,0.14)', color: '#ffffff', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35)' }
        }
      >
        <span key={flip ? value : undefined} className={`inline-block ${flip ? 'bfcm-flip' : ''}`}>
          {pad(value)}
        </span>
      </span>
      <span className="mt-[2px] text-[7px] font-bold uppercase tracking-wider text-white/85">{label}</span>
    </span>
  );
}

/** Countdown tiles, code chip and claim button. Not dismissible: it stays until the offer ends. The countdown renders only after hydration (no SSR clock). */
export default function BfcmTopBarControls({
  code,
  endsAt,
  accent,
  hot,
}: {
  code: string;
  endsAt: string;
  accent: string;
  hot?: boolean;
}) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const end = new Date(endsAt).getTime();
    const tick = () => {
      const ms = end - Date.now();
      setLeft(ms > 0 ? ms : null);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  const t = left !== null ? split(left) : null;

  return (
    <>
      {t && (
        <>
          <span className="hidden shrink-0 items-start gap-1 md:flex" role="timer" aria-label="Time left">
            {t.d > 0 && <Tile value={t.d} label="Days" hot={hot} />}
            <Tile value={t.h} label="Hrs" hot={hot} />
            <Tile value={t.m} label="Min" hot={hot} />
            <Tile value={t.s} label="Sec" flip hot={hot} />
          </span>
          <span className="shrink-0 text-[11px] font-bold tabular-nums text-white md:hidden" role="timer" aria-label="Time left">
            {t.d > 0 ? `${t.d}d ` : ''}
            {pad(t.h)}:{pad(t.m)}:{pad(t.s)}
          </span>
        </>
      )}
      <span
        className="hidden shrink-0 rounded-md border border-dashed px-2 py-[3px] text-[11px] font-bold tracking-wider text-white lg:inline"
        style={{ borderColor: accent }}
      >
        {code}
      </span>
      <a
        href={BFCM_LINK}
        className="shrink-0 rounded-full px-4 py-1.5 text-[12px] font-extrabold transition-transform hover:scale-105"
        style={{ backgroundColor: '#ffffff', color: '#0A0A0A', boxShadow: `0 0 16px ${accent}99` }}
      >
        Claim offer
      </a>
    </>
  );
}
