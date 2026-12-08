/* Site-wide marketing constants — single source of truth */

export const SITE_STATS = {
  trustedByCount: '2,100+',
  countries: '40+',
  g2Rating: '4.6/5',
  g2ReviewsCount: '9',
  yearlySavingsPerUser: '$2,256',
} as const;

/** Same wording as /price-plan/: workspaces, not "trusted by N agencies". */
export const TRUSTED_BY_LINE = `${SITE_STATS.trustedByCount} workspaces created by agencies and freelancers in ${SITE_STATS.countries} countries`;

/** Linked G2 line. Text only. Do not put this pair in aggregateRating schema. */
export const G2_RATING_TEXT = `${SITE_STATS.g2Rating} from ${SITE_STATS.g2ReviewsCount} reviews on G2`;

/* Auth URLs — always use these for login/register CTAs */
export const LOGIN_URL = 'https://app.taskip.net/login?rel=website';
export const REGISTER_URL = 'https://app.taskip.net/register?rel=website';

export const G2_REVIEWS_URL = 'https://www.g2.com/products/taskip/reviews';

/* Mobile app store URLs */
export const APP_STORE_URL = 'https://apps.apple.com/us/app/client-portal-by-taskip/id6755669555';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.taskip&hl=en';

/* Desktop app downloads: Cloudflare R2 bucket filled by taskip-desktop's `npm run release:upload`.
   latest-mac.yml is what the installed app polls; Taskip-latest.dmg is the stable link for new installs. */
export const DESKTOP_DOWNLOAD_BASE = 'https://downloads.taskip.net';
export const MAC_DOWNLOAD_URL = `${DESKTOP_DOWNLOAD_BASE}/mac/Taskip-latest.dmg`;
export const DESKTOP_RELEASE_FEED = `${DESKTOP_DOWNLOAD_BASE}/mac/latest-mac.yml`;
/* Windows installer (unsigned for now): SmartScreen shows a warning on first run. */
export const WINDOWS_DOWNLOAD_URL: string | null = `${DESKTOP_DOWNLOAD_BASE}/win/Taskip-latest.exe`;
/* Linux AppImage, 64-bit. */
export const LINUX_DOWNLOAD_URL: string | null = `${DESKTOP_DOWNLOAD_BASE}/linux/Taskip-latest.AppImage`;

/* Demo booking — set NEXT_PUBLIC_DEMO_CAL_URL in .env.local to enable calendar iframe embed */
export const DEMO_CAL_URL: string | null = process.env.NEXT_PUBLIC_DEMO_CAL_URL ?? null;

export const SPECIAL_OFFERS_URL = '/special-offers/';
