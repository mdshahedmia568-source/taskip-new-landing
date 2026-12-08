/* One LTD (lifetime deal) topbar campaign per calendar month — same discount all year,
   only the occasion name rotates. Topbar.tsx currently ships evergreen-only copy
   (TC-051, deliberate — no stale dates); this file is for when date-gated campaigns go live. */

import { SPECIAL_OFFERS_URL } from '@/lib/site';

export const TOPBAR_DISCOUNT_PCT = 70;

export type TopbarOffer = {
  id: string;
  name: string;
  month: number; // 1-12
  headline: string; // desktop copy
  headlineShort: string; // mobile copy (sm:hidden)
  ctaLabel: string;
  url: string;
};

function offer(id: string, name: string, month: number): TopbarOffer {
  return {
    id,
    name,
    month,
    headline: `${name}: pay once, use Taskip forever, save up to ${TOPBAR_DISCOUNT_PCT}%.`,
    headlineShort: `${name}: ${TOPBAR_DISCOUNT_PCT}% off LTD.`,
    ctaLabel: 'Claim Offer',
    url: SPECIAL_OFFERS_URL,
  };
}

export const MONTHLY_OFFERS: TopbarOffer[] = [
  offer('new-year', 'New Year Sale', 1),
  offer('valentine', "Valentine's Sale", 2),
  offer('spring', 'Spring Sale', 3),
  offer('easter', 'Easter Sale', 4),
  offer('may', 'May Sale', 5),
  offer('summer', 'Summer Sale', 6),
  offer('mid-year', 'Mid-Year Sale', 7),
  offer('back-to-business', 'Back-to-Business Sale', 8),
  offer('anniversary', 'Anniversary Sale', 9),
  offer('fall', 'Fall Sale', 10),
  offer('black-friday', 'Black Friday Sale', 11),
  offer('christmas', 'Christmas Sale', 12),
];

export function getActiveTopbarOffer(now: Date = new Date()): TopbarOffer {
  const month = now.getMonth() + 1;
  return MONTHLY_OFFERS.find((o) => o.month === month)!;
}

/* Themed /special-offers/ occasions. Each is live inside a UTC date window and restyles the
   offer page through the --o-* CSS variables (components fall back to the default light look
   when a variable is unset, so outside every window the page is unchanged).
   Windows follow the campaign calendar: Halloween Oct 26-Nov 3; Black Friday early access from
   11 days before Black Friday; Black Friday through the Sunday; Cyber Monday Mon-Wed.
   Black Friday/Cyber Monday move yearly with Thanksgiving (4th Thursday of November). */

export const OCCASION_KEYS = ['halloween', 'black-friday-early', 'black-friday', 'cyber-monday'] as const;
export type OccasionKey = (typeof OCCASION_KEYS)[number];

export type OfferOccasion = {
  key: OccasionKey;
  art: 'halloween' | 'black-friday' | 'cyber-monday'; // which hero artwork to render
  name: string;
  eyebrow: string;
  countdownLabel: string;
  endsAt: number; // ms since epoch (UTC), last second of the window
  vars: Record<string, string>;
  marquee: { items: string[]; sep: string; bg: string; fg: string; mono: boolean };
};

const DAY_MS = 86_400_000;

const HALLOWEEN_VARS = { '--o-bg': '#0B0604', '--o-surface': '#150D09', '--o-line': '#2E1C13', '--o-text': '#FFF4EC', '--o-muted': '#C9B3A6', '--o-accent': '#FE7136', '--o-ink': '#0B0604', '--o-soft': 'rgba(254,113,54,.14)', '--o-radius': '14px', '--o-radius-sm': '8px', '--o-hw': '800', '--o-hcase': 'none', '--o-logo-filter': 'brightness(0) invert(1)', '--o-glow': '0 0 40px rgba(254,113,54,.25)' };
const BLACK_FRIDAY_VARS = { '--o-bg': '#000000', '--o-surface': '#0E0E0E', '--o-line': '#262626', '--o-text': '#FFFFFF', '--o-muted': '#A3A3A3', '--o-accent': '#00B289', '--o-ink': '#000000', '--o-soft': 'rgba(0,178,137,.16)', '--o-radius': '4px', '--o-radius-sm': '4px', '--o-hw': '900', '--o-hcase': 'uppercase', '--o-logo-filter': 'brightness(0) invert(1)', '--o-glow': 'none' };
const CYBER_MONDAY_VARS = { '--o-bg': '#03140F', '--o-surface': '#072019', '--o-line': '#14382D', '--o-text': '#EAFBF4', '--o-muted': '#93B5A8', '--o-accent': '#6CDAAA', '--o-ink': '#03140F', '--o-soft': 'rgba(108,218,170,.12)', '--o-radius': '10px', '--o-radius-sm': '6px', '--o-hw': '800', '--o-hcase': 'none', '--o-logo-filter': 'brightness(0) invert(1)', '--o-glow': '0 0 0 1px rgba(108,218,170,.25), 0 0 36px rgba(0,178,137,.3)' };

const BLACK_FRIDAY: Omit<OfferOccasion, 'endsAt'> = {
  key: 'black-friday',
  art: 'black-friday',
  name: 'Black Friday Sale',
  eyebrow: 'Black Friday · Limited Slots',
  countdownLabel: 'Black Friday deal ends in',
  vars: BLACK_FRIDAY_VARS,
  marquee: { items: ['Black Friday', 'Up to 70% off', 'Lifetime access', 'Pay once', 'No coupon needed'], sep: '✕', bg: '#00B289', fg: '#000000', mono: false },
};

const OCCASIONS: Record<OccasionKey, Omit<OfferOccasion, 'endsAt'>> = {
  halloween: {
    key: 'halloween',
    art: 'halloween',
    name: 'Halloween Sale',
    eyebrow: 'Halloween Sale · Spooky Deals',
    countdownLabel: 'Halloween deal ends in',
    vars: HALLOWEEN_VARS,
    marquee: { items: ['Halloween Sale', 'Spooky deals', 'No tricks, just treats', 'Lifetime access', 'No coupon needed'], sep: '✦', bg: '#FE7136', fg: '#0B0604', mono: false },
  },
  'black-friday-early': {
    ...BLACK_FRIDAY,
    key: 'black-friday-early',
    name: 'Black Friday Early Access',
    eyebrow: 'Black Friday Early Access · Limited Slots',
    countdownLabel: 'Early access ends in',
    marquee: { items: ['Early access', 'Black Friday', 'Up to 70% off', 'Lifetime access', 'No coupon needed'], sep: '✕', bg: '#00B289', fg: '#000000', mono: false },
  },
  'black-friday': BLACK_FRIDAY,
  'cyber-monday': {
    key: 'cyber-monday',
    art: 'cyber-monday',
    name: 'Cyber Monday Sale',
    eyebrow: 'Cyber Monday · Last Chance',
    countdownLabel: 'Cyber Monday deal ends in',
    vars: CYBER_MONDAY_VARS,
    marquee: { items: ['Cyber Monday', '−70% lifetime', 'Last chance', 'Pay once, use forever', '30-day refund'], sep: '//', bg: '#072019', fg: '#6CDAAA', mono: true },
  },
};

// Thanksgiving = 4th Thursday of November; Black Friday = +1 day; Cyber Monday = +4 days.
function blackFridayMs(y: number): number {
  const firstThu = 1 + ((4 - new Date(Date.UTC(y, 10, 1)).getUTCDay() + 7) % 7);
  return Date.UTC(y, 10, firstThu + 21) + DAY_MS;
}

export function getActiveOccasion(now: Date = new Date()): OfferOccasion | null {
  const y = now.getUTCFullYear();
  const t = now.getTime();
  const blackFriday = blackFridayMs(y);
  const cyber = blackFriday + 3 * DAY_MS;
  const windows: [OccasionKey, number, number][] = [
    ['halloween', Date.UTC(y, 9, 26), Date.UTC(y, 10, 4)],
    ['black-friday-early', blackFriday - 11 * DAY_MS, blackFriday],
    ['black-friday', blackFriday, cyber],
    ['cyber-monday', cyber, cyber + 3 * DAY_MS],
  ];
  const hit = windows.find(([, start, end]) => t >= start && t < end);
  return hit ? { ...OCCASIONS[hit[0]], endsAt: hit[2] - 1000 } : null;
}

/* The sitewide Topbar is switched off for now (the /special-offers/ page still works by URL).
   To bring it back, restore the date window: t >= Date.UTC(y, 9, 26) || t < Date.UTC(y, 1, 1)
   (live from the Halloween sale, Oct 26 UTC, through the end of January). */
export function isTopbarLive(_now: Date = new Date()): boolean {
  return false;
}

/* Sitewide Topbar copy + colours: the active themed occasion if there is one, else the monthly
   offer (accent/ink null = keep the Topbar's default brand green). */
export function getTopbarCampaign(now: Date = new Date()): { offer: TopbarOffer; accent: string | null; ink: string | null } {
  const occasion = getActiveOccasion(now);
  if (!occasion) {
    const y = now.getUTCFullYear();
    const t = now.getTime();
    const month = now.getMonth() + 1;
    // Halloween Sale carries on (orange) from its end until Black Friday early access opens.
    if (t >= Date.UTC(y, 10, 4) && t < blackFridayMs(y) - 11 * DAY_MS) {
      return {
        offer: offer('halloween-extended', 'Halloween Extended Sale', month),
        accent: HALLOWEEN_VARS['--o-accent'],
        ink: HALLOWEEN_VARS['--o-ink'],
      };
    }
    if (month === 1) {
      const extended = t >= Date.UTC(y, 0, 15);
      return { offer: offer(extended ? 'new-year-extended' : 'new-year', extended ? 'Happy New Year Extended Sale' : 'Happy New Year Sale', 1), accent: null, ink: null };
    }
    return { offer: getActiveTopbarOffer(now), accent: null, ink: null };
  }
  return {
    offer: offer(occasion.key, occasion.name, now.getMonth() + 1),
    accent: occasion.vars['--o-accent'],
    ink: occasion.vars['--o-ink'],
  };
}

/* Dev preview only (/special-offers/preview/[occasion]): the occasion regardless of the date,
   with a countdown that has time left on it. */
export function getOccasionPreview(key: OccasionKey): OfferOccasion {
  return { ...OCCASIONS[key], endsAt: Date.now() + 3 * DAY_MS };
}
