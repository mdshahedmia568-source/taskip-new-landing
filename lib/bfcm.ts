/* Black Friday / Cyber Monday 2026: the single place for phase dates, codes, copy and discount math.
   Times are America/New_York. Every phase falls after DST ends (Nov 1), so the offset is a fixed -05:00.
   Offers are yearly plans only. `pct` is the only discount percent: bar copy, the pricing toggle and
   the first-year price all read it. Never hard-code a discounted amount elsewhere: derive it with discountedYearly(). */

export type BfcmPhaseId = 'halloween' | 'bf' | 'cm' | 'ye';

/** Bar colours, matching the themed /special-offers/ occasions. `ink` is the text colour on an accent-filled button. */
export type BfcmTheme = { bg: string; accent: string; ink: string; icon?: string };

export type BfcmPhase = {
  id: BfcmPhaseId;
  start: string;
  end: string;
  code: string;
  /** Human name of the sale, used in page titles and badges. */
  occasion: string;
  pct: number;
  /** Extra perk for the phase; omit when it has none. */
  bonus?: string;
  theme: BfcmTheme;
  /** Top bar copy. Built from `pct` and `code`. Never write the percent in here by hand. */
  bar: string;
  /** Shorter copy for phones; the end date has to survive truncation. */
  barShort: string;
};

/** Bar templates use `{pct}` and `{code}` so the announcement cannot drift from `phase.pct`. */
function withCopy(phase: Omit<BfcmPhase, 'bar' | 'barShort'>, bar: string, barShort: string): BfcmPhase {
  const fill = (template: string) => template.replace(/\{pct\}/g, String(phase.pct)).replace(/\{code\}/g, phase.code);
  return { ...phase, bar: fill(bar), barShort: fill(barShort) };
}

/** Badge fill for a phase. Black Friday is orange to red with white text; other phases keep their theme accent. */
export function bfcmBadgeStyle(phase: BfcmPhase): Record<string, string> {
  const hot = phase.id === 'bf';
  return {
    backgroundImage: hot ? 'linear-gradient(135deg, #FF8A00, #E11D1D)' : `linear-gradient(135deg, ${phase.theme.accent}, #ffffff 160%)`,
    color: hot ? '#ffffff' : phase.theme.ink,
    '--badge-glow': hot ? '#FF5A1F' : phase.theme.accent,
  };
}

export const BFCM_PHASES: readonly BfcmPhase[] = [
  withCopy(
    {
      id: 'halloween',
      occasion: 'Halloween',
      start: '2026-11-01T00:00:00-05:00',
      end: '2026-11-15T23:59:59-05:00',
      code: 'HALLOWEEN30',
      pct: 30,
      theme: { bg: '#0B0604', accent: '#FE7136', ink: '#0B0604', icon: '🎃' },
    },
    'Halloween sale: {pct}% off your first year on yearly plans. Code {code} →',
    'Halloween sale: {pct}% off yearly. Code {code} →',
  ),
  withCopy(
    {
      id: 'bf',
      occasion: 'Black Friday',
      start: '2026-11-16T00:00:00-05:00',
      end: '2026-11-29T23:59:59-05:00',
      code: 'BF40',
      pct: 40,
      theme: { bg: '#000000', accent: '#00B289', ink: '#000000' },
      bonus: 'Free onboarding call + migration',
    },
    'Black Friday: {pct}% off your first year. Code {code} →',
    'Black Friday: {pct}% off. Code {code} →',
  ),
  withCopy(
    {
      id: 'cm',
      occasion: 'Cyber Monday',
      start: '2026-11-30T00:00:00-05:00',
      end: '2026-12-04T23:59:59-05:00',
      code: 'CM40',
      pct: 40,
      theme: { bg: '#03140F', accent: '#6CDAAA', ink: '#03140F' },
      bonus: '2x Taspi credits for 3 months',
    },
    'Cyber Monday: {pct}% off + 2× Taspi credits. Code {code} →',
    'Cyber Monday: {pct}% off. Code {code} →',
  ),
  withCopy(
    {
      id: 'ye',
      occasion: 'Year-End Sale',
      start: '2026-12-05T00:00:00-05:00',
      end: '2026-12-31T23:59:59-05:00',
      code: 'YEAREND40',
      pct: 40,
      theme: { bg: '#03140F', accent: '#6CDAAA', ink: '#03140F', icon: '🎉' },
      bonus: '2x Taspi credits for 3 months',
    },
    'Year-End Sale: {pct}% off + 2× Taspi credits. Code {code} →',
    'Year-End Sale: {pct}% off. Code {code} →',
  ),
];

/** The offer lives on the pricing page; #plans scrolls to the cards. */
export const BFCM_LINK = '/price-plan/?utm_source=topbar&utm_medium=site&utm_campaign=bfcm26#plans';

/** The clock for every BFCM decision. BFCM_NOW (ISO string) overrides it outside production, for testing phases. */
export function bfcmNow(): Date {
  const override = process.env.BFCM_NOW;
  if (override && process.env.VERCEL_ENV !== 'production') {
    const d = new Date(override);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return new Date();
}

export function getActivePhase(now: Date): BfcmPhase | null {
  return BFCM_PHASES.find((p) => now >= new Date(p.start) && now <= new Date(p.end)) ?? null;
}

/** First-year price, rounded to cents so it matches the amount Stripe charges. */
export function discountedYearly(yearly: number, pct: number): number {
  return Math.round(yearly * (1 - pct / 100) * 100) / 100;
}

/** Offer codes are valid on yearly prices only; checkout uses this to refuse them elsewhere. */
export function isBfcmCode(code: string | undefined | null): boolean {
  const c = code?.trim().toUpperCase();
  return Boolean(c) && BFCM_PHASES.some((p) => p.code === c);
}
