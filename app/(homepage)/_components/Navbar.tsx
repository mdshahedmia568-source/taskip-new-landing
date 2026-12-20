'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Megaphone,
  Palette,
  Sparkles,
  Briefcase,
  Code2,
  LineChart,
  Scale,
  Laptop,
  TrendingUp,
  Layers,
  Code,
  Info,
  Newspaper,
  Puzzle,
  BookOpen,
  Map,
  History,
  Wrench,
  LayoutTemplate,
  Search,
  MousePointerClick,
  Share2,
  PenLine,
  Smartphone,
  Calculator,
  BookOpenCheck,
  Download,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/stores/ui.store';
import Button from '@/components/ui/Button';
import { LOGIN_URL, REGISTER_URL } from '@/lib/site';
import { USE_CASES } from '@/data/use-cases';
import { CLIENT_PORTAL_NICHES, NICHE_GROUP_LABELS, type NicheGroupSlug } from '@/data/client-portal';
import { FEATURES, FEATURE_CATEGORIES } from '@/data/features';
import { FEATURE_ICONS, FEATURE_HOOKS } from '@/app/features/_components/feature-meta';

const AI_SLUGS = new Set(['taspi-ai-agent', 'mcp-server']);
const ADDON_SLUGS = new Set(['whatsapp']);
const COMING_SOON_SLUGS = new Set<string>([]);
const NEW_SLUGS = new Set(['mcp-server']);

const CATEGORY_HOOKS: Record<string, string> = {
  'Sales & CRM': 'Win and manage every deal',
  'Client Delivery': 'Deliver work clients love',
  Communication: 'Stay in sync, every channel',
  'Automation & AI': 'Automate the busywork',
};

/** Empty now that every legacy /use-cases/ page has migrated to /client-portal/ — kept as the
 *  documented fallback path in USE_CASE_MENU_ITEMS in case a new /use-cases/ page is ever added
 *  ahead of its /client-portal/ migration. */
const UC_ICONS: Record<string, React.ElementType> = {};
const UC_HOOKS: Record<string, string> = {};
const UC_GROUPS: Record<string, NicheGroupSlug> = {};

const NICHE_ICONS: Record<string, React.ElementType> = {
  'web-development-agencies': Code2,
  'digital-marketing-agencies': TrendingUp,
  'advertising-agencies': Megaphone,
  'design-agencies': Palette,
  'creative-agencies': Sparkles,
  'professional-services-firms': Briefcase,
  'consulting-firms': LineChart,
  'law-firms': Scale,
  freelancers: Laptop,
  'seo-agencies': Search,
  'ppc-agencies': MousePointerClick,
  'social-media-agencies': Share2,
  'content-marketing-agencies': PenLine,
  'app-development-agencies': Smartphone,
  'accounting-firms': Calculator,
  'bookkeeping-firms': BookOpenCheck,
};

const NICHE_HOOKS: Record<string, string> = {
  'web-development-agencies': 'Staging reviews, sign-off & launch',
  'digital-marketing-agencies': 'Proposals, retainers & campaign visibility',
  'advertising-agencies': 'Briefs, approvals & billing without the chaos',
  'design-agencies': 'From concept to sign-off, on time',
  'creative-agencies': 'Big ideas, organized delivery',
  'professional-services-firms': 'Engagements, billing & trust in one system',
  'consulting-firms': 'Scale your practice without the admin chaos',
  'law-firms': 'Cases, deadlines & secure client portals',
  freelancers: 'Your whole freelance business in one hub',
  'seo-agencies': 'Onboarding, deliverables & retainer billing',
  'ppc-agencies': 'Ad account access, approvals & fee billing',
  'social-media-agencies': 'Batch content approvals & retainer billing',
  'content-marketing-agencies': 'Outline approvals & multi-reviewer sign-off',
  'app-development-agencies': 'Build sign-off, releases & milestone billing',
  'accounting-firms': 'Document collection, engagements & billing',
  'bookkeeping-firms': 'Month-end questions, chasing & recurring billing',
};

const USE_CASE_CATEGORY_ORDER: NicheGroupSlug[] = [
  'agencies',
  'creative',
  'professional-services',
  'independent-professionals',
  'construction',
  'real-estate',
];

const USE_CASE_CATEGORY_HOOKS: Record<NicheGroupSlug, string> = {
  agencies: 'Client work, organized and billed',
  creative: 'Big ideas, organized delivery',
  'professional-services': 'Engagements, trust & billing',
  'independent-professionals': 'Solo work, fully in control',
  construction: 'Projects, punch lists & sign-off',
  'real-estate': 'Listings, deals & closings',
};

/** Niches already migrated to /client-portal/ lead the menu, the rest of the legacy
 *  /use-cases/ pages follow, so the menu stays correct mid-migration. Grouped by
 *  NicheGroupSlug so the mega menu can use the same category-sidebar pattern as
 *  Features/Resources instead of one flat grid. */
const USE_CASE_MENU_ITEMS: {
  key: string;
  href: string;
  label: string;
  hook?: string;
  icon: React.ElementType;
  group: NicheGroupSlug;
}[] = [
  {
    key: 'agencies-hub',
    href: '/client-portal/agencies/',
    label: 'Client portal for agencies',
    hook: 'Projects, approvals, files and invoices',
    icon: Briefcase,
    group: 'agencies',
  },
  ...CLIENT_PORTAL_NICHES.map((n) => ({
    key: n.slug,
    href: `/client-portal/${n.group}/${n.slug}/`,
    label: n.industry,
    hook: NICHE_HOOKS[n.slug],
    icon: NICHE_ICONS[n.slug] ?? Briefcase,
    group: n.group,
  })),
  ...USE_CASES.map((uc) => ({
    key: uc.slug,
    href: `/use-cases/${uc.slug}/`,
    label: uc.industry,
    hook: UC_HOOKS[uc.slug],
    icon: UC_ICONS[uc.slug] ?? Briefcase,
    group: UC_GROUPS[uc.slug] ?? 'agencies',
  })),
];

const RESOURCE_GROUPS: {
  title: string;
  items: { label: string; href: string; hook: string; icon: React.ElementType; ext?: boolean }[];
}[] = [
  {
    title: 'Company',
    items: [
      { label: 'About Us', href: '/about-us/', hook: 'Our story, values & team', icon: Info },
      { label: 'Blogs', href: 'https://taskip.net/blog/', ext: true, hook: 'Tips & insights to boost productivity', icon: Newspaper },
    ],
  },
  {
    title: 'Product',
    items: [
      { label: 'Integrations', href: '/integrations/', hook: 'Connect your favorite apps', icon: Puzzle },
      { label: 'Documentation', href: 'https://docs.taskip.net/', ext: true, hook: 'Guides for every feature', icon: BookOpen },
      { label: 'API Docs', href: 'https://public-api-doc.taskip.net/', ext: true, hook: 'Build on the Taskip API', icon: Code },
      { label: 'Download Apps', href: '/download/', hook: 'Mac, Windows, Linux, iOS & Android', icon: Download },
    ],
  },
  {
    title: 'Roadmap',
    items: [
      { label: 'Roadmap', href: 'https://roadmap.taskip.net/', ext: true, hook: "What we're building next", icon: Map },
      { label: 'Changelog', href: 'https://roadmap.taskip.net/t/changelog', ext: true, hook: 'Every update, tracked', icon: History },
    ],
  },
  {
    title: 'Tools',
    items: [
      { label: 'Free Tools', href: '/tools/', hook: 'Handy generators, no signup', icon: Wrench },
      { label: 'Templates', href: '/templates/', hook: 'Pre-built templates to start fast', icon: LayoutTemplate },
    ],
  },
];

const RESOURCE_CATEGORY_HOOKS: Record<string, string> = {
  Company: 'Who we are',
  Product: 'Connect & build',
  Roadmap: 'Track our progress',
  Tools: 'Free stuff to speed you up',
};

const NAV = [
  { label: 'Features',    href: '/features/', dropdown: true },
  { label: 'Use Cases',   href: '/use-cases/', dropdown: true },
  { label: 'Pricing',     href: '/price-plan/', dropdown: false },
  { label: 'Resources',   href: '#resources', dropdown: true },
  { label: 'Contact',     href: '/contact/',  dropdown: false },
];

export default function Navbar() {
  const { mobileOpen, toggle, close } = useUIStore();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeFeatureCat, setActiveFeatureCat] = useState(FEATURE_CATEGORIES[0]);
  const [activeResourceCat, setActiveResourceCat] = useState(RESOURCE_GROUPS[0].title);
  const visibleUseCaseCats = USE_CASE_CATEGORY_ORDER.filter((cat) => USE_CASE_MENU_ITEMS.some((item) => item.group === cat));
  const [activeUseCaseCat, setActiveUseCaseCat] = useState<NicheGroupSlug>(visibleUseCaseCats[0]);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMegaMenu = (name: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(name);
  };
  const scheduleCloseMegaMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  useEffect(() => {
    return () => { if (closeTimer.current) clearTimeout(closeTimer.current); };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onResize = () => { if (window.innerWidth >= 1024) close(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [close]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 z-50 bg-white transition-shadow duration-200',
        'border-b border-[#E5E5E5]',
        scrolled && 'shadow-sm',
      )}
      style={{ top: 'var(--topbar-h)' }}
    >
      <div className="container mx-auto flex h-[68px] items-center justify-between gap-8 px-6">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image src="/logo.svg" alt="Taskip" width={131} height={40} priority />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden flex-1 items-center justify-center gap-8 lg:flex">
          {NAV.map(({ label, href, dropdown }) =>
            label === 'Use Cases' ? (
              <div
                key={href}
                className="relative"
                onMouseEnter={() => openMegaMenu('Use Cases')}
                onMouseLeave={scheduleCloseMegaMenu}
              >
                <Link
                  href={href}
                  className={cn(
                    'inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium transition-colors',
                    openMenu === 'Use Cases' ? 'bg-gray-50 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                  )}
                >
                  {label}
                  <ChevronDown
                    size={13}
                    className={cn('mt-px shrink-0 text-gray-400 transition-transform duration-200', openMenu === 'Use Cases' && 'rotate-180')}
                  />
                </Link>

                {/* Mega menu — category sidebar + item panel, same pattern as Features.
                    Fixed + centered on viewport width, not the trigger's own position.
                    Own mouseenter/leave since it's visually detached from the trigger (fixed positioning)
                    with a real dead-zone gap above it — a plain nested-hover check would close too early. */}
                <div
                  className={cn(
                    'fixed left-1/2 z-50 w-[780px] -translate-x-1/2 pt-3 transition-all duration-200',
                    openMenu === 'Use Cases' ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1.5 opacity-0',
                  )}
                  style={{ top: 'calc(var(--topbar-h) + 68px)' }}
                  onMouseEnter={() => openMegaMenu('Use Cases')}
                  onMouseLeave={scheduleCloseMegaMenu}
                >
                  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
                    <div className="flex">
                      {/* Category sidebar */}
                      <div className="w-[184px] shrink-0 border-r border-gray-100 bg-gray-50/60 p-2">
                        {visibleUseCaseCats.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onMouseEnter={() => setActiveUseCaseCat(cat)}
                            className={cn(
                              'block w-full rounded-lg px-3 py-2.5 text-left transition-colors',
                              activeUseCaseCat === cat ? 'bg-white shadow-sm' : 'hover:bg-white/60',
                            )}
                          >
                            <span className={cn('block text-[13px] font-semibold', activeUseCaseCat === cat ? 'text-brand' : 'text-gray-900')}>
                              {NICHE_GROUP_LABELS[cat]}
                            </span>
                            <span className="mt-0.5 block text-[11px] leading-snug text-gray-400">{USE_CASE_CATEGORY_HOOKS[cat]}</span>
                          </button>
                        ))}
                      </div>

                      {/* Active category items */}
                      <div className="grid flex-1 grid-cols-2 content-start gap-0.5 p-3">
                        {USE_CASE_MENU_ITEMS.filter((item) => item.group === activeUseCaseCat).map(({ key, href, label, hook, icon: Icon }) => (
                          <Link
                            key={key}
                            href={href}
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-start gap-2.5 rounded-lg p-2.5 transition-colors hover:bg-gray-50"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-light transition-colors group-hover:bg-brand">
                              <Icon size={13} className="text-brand transition-colors group-hover:text-white" />
                            </span>
                            <span>
                              <span className="block text-[11.5px] font-semibold leading-tight text-gray-900">{label}</span>
                              <span className="mt-0.5 block text-[10px] leading-snug text-gray-400">{hook}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/use-cases/"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-center justify-between border-t border-gray-100 bg-gray-50/70 px-6 py-3.5"
                    >
                      <span className="text-[13px] font-semibold text-gray-700">View all use cases</span>
                      <span className="flex items-center gap-1 text-[13px] font-semibold text-brand">
                        Explore
                        <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : label === 'Features' ? (
              <div
                key={href}
                className="relative"
                onMouseEnter={() => openMegaMenu('Features')}
                onMouseLeave={scheduleCloseMegaMenu}
              >
                <Link
                  href={href}
                  className={cn(
                    'inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium transition-colors',
                    openMenu === 'Features' ? 'bg-gray-50 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                  )}
                >
                  {label}
                  <ChevronDown
                    size={13}
                    className={cn('mt-px shrink-0 text-gray-400 transition-transform duration-200', openMenu === 'Features' && 'rotate-180')}
                  />
                </Link>

                {/* Mega menu — category sidebar + item panel */}
                <div
                  className={cn(
                    'absolute left-0 top-full z-50 w-[680px] pt-3 transition-all duration-200',
                    openMenu === 'Features' ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1.5 opacity-0',
                  )}
                >
                  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
                    <div className="flex">
                      {/* Category sidebar */}
                      <div className="w-[184px] shrink-0 border-r border-gray-100 bg-gray-50/60 p-2">
                        {FEATURE_CATEGORIES.filter((cat) => FEATURES.some((f) => f.category === cat)).map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onMouseEnter={() => setActiveFeatureCat(cat)}
                            className={cn(
                              'block w-full rounded-lg px-3 py-2.5 text-left transition-colors',
                              activeFeatureCat === cat ? 'bg-white shadow-sm' : 'hover:bg-white/60',
                            )}
                          >
                            <span className={cn('block text-[13px] font-semibold', activeFeatureCat === cat ? 'text-brand' : 'text-gray-900')}>
                              {cat}
                            </span>
                            <span className="mt-0.5 block text-[11px] leading-snug text-gray-400">{CATEGORY_HOOKS[cat]}</span>
                          </button>
                        ))}
                      </div>

                      {/* Active category items */}
                      <div className="grid flex-1 grid-cols-3 content-start gap-1 p-3">
                        {FEATURES.filter((f) => f.category === activeFeatureCat).map((f) => {
                          const Icon = FEATURE_ICONS[f.slug] ?? Layers;
                          const isAi = AI_SLUGS.has(f.slug);
                          return (
                            <Link
                              key={f.slug}
                              href={`/features/${f.slug}/`}
                              onClick={() => setOpenMenu(null)}
                              className={cn(
                                'group flex flex-col items-start gap-1.5 rounded-lg p-2.5 text-left transition-colors',
                                isAi
                                  ? 'border border-violet-200 bg-gradient-to-r from-violet-50 to-teal-50 hover:from-violet-100 hover:to-teal-100'
                                  : 'hover:bg-gray-50',
                              )}
                            >
                              <span className={cn(
                                'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors',
                                isAi ? 'bg-white/70' : 'bg-brand-light group-hover:bg-brand',
                              )}>
                                <Icon size={13} className={isAi ? 'text-violet-600' : 'text-brand transition-colors group-hover:text-white'} />
                              </span>
                              <span>
                                <span className="flex flex-wrap items-center gap-1">
                                  <span className="block text-[11.5px] font-semibold leading-tight text-gray-900">{f.name}</span>
                                  {ADDON_SLUGS.has(f.slug) && (
                                    <span className="inline-flex items-center rounded-full bg-amber-100 px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-wide text-amber-700">
                                      Add-on
                                    </span>
                                  )}
                                  {COMING_SOON_SLUGS.has(f.slug) && (
                                    <span className="inline-flex items-center rounded-full bg-gray-200 px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-wide text-gray-600">
                                      Coming Soon
                                    </span>
                                  )}
                                  {NEW_SLUGS.has(f.slug) && (
                                    <span className="inline-flex items-center rounded-full bg-red-100 px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-wide text-red-600">
                                      New
                                    </span>
                                  )}
                                </span>
                                <span className={cn('mt-0.5 block text-[10px] leading-snug', isAi ? 'text-violet-500' : 'text-gray-400')}>
                                  {FEATURE_HOOKS[f.slug] ?? f.category}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <Link
                      href="/features/"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-center justify-between border-t border-gray-100 bg-gray-50/70 px-6 py-3.5"
                    >
                      <span className="text-[13px] font-semibold text-gray-700">View all features</span>
                      <span className="flex items-center gap-1 text-[13px] font-semibold text-brand">
                        Explore
                        <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : label === 'Resources' ? (
              <div
                key={href}
                className="relative"
                onMouseEnter={() => openMegaMenu('Resources')}
                onMouseLeave={scheduleCloseMegaMenu}
              >
                <button
                  type="button"
                  className={cn(
                    'inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium transition-colors',
                    openMenu === 'Resources' ? 'bg-gray-50 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                  )}
                >
                  {label}
                  <ChevronDown
                    size={13}
                    className={cn('mt-px shrink-0 text-gray-400 transition-transform duration-200', openMenu === 'Resources' && 'rotate-180')}
                  />
                </button>

                {/* Mega menu — category sidebar + item panel, same pattern as Features */}
                <div
                  className={cn(
                    'fixed left-1/2 z-50 w-[520px] -translate-x-1/2 pt-3 transition-all duration-200',
                    openMenu === 'Resources' ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1.5 opacity-0',
                  )}
                  style={{ top: 'calc(var(--topbar-h) + 68px)' }}
                  onMouseEnter={() => openMegaMenu('Resources')}
                  onMouseLeave={scheduleCloseMegaMenu}
                >
                  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
                    <div className="flex">
                      {/* Category sidebar */}
                      <div className="w-[184px] shrink-0 border-r border-gray-100 bg-gray-50/60 p-2">
                        {RESOURCE_GROUPS.map((group) => (
                          <button
                            key={group.title}
                            type="button"
                            onMouseEnter={() => setActiveResourceCat(group.title)}
                            className={cn(
                              'block w-full rounded-lg px-3 py-2.5 text-left transition-colors',
                              activeResourceCat === group.title ? 'bg-white shadow-sm' : 'hover:bg-white/60',
                            )}
                          >
                            <span className={cn('block text-[13px] font-semibold', activeResourceCat === group.title ? 'text-brand' : 'text-gray-900')}>
                              {group.title}
                            </span>
                            <span className="mt-0.5 block text-[11px] leading-snug text-gray-400">{RESOURCE_CATEGORY_HOOKS[group.title]}</span>
                          </button>
                        ))}
                      </div>

                      {/* Active category items */}
                      <div className="flex flex-1 flex-col gap-0.5 p-3">
                        {RESOURCE_GROUPS.find((g) => g.title === activeResourceCat)?.items.map(({ label: itemLabel, href: itemHref, hook, icon: Icon, ext }) => (
                          <Link
                            key={itemLabel}
                            href={itemHref}
                            target={ext ? '_blank' : undefined}
                            rel={ext ? 'noopener noreferrer' : undefined}
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-start gap-2.5 rounded-lg p-2.5 transition-colors hover:bg-gray-50"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-light transition-colors group-hover:bg-brand">
                              <Icon size={13} className="text-brand transition-colors group-hover:text-white" />
                            </span>
                            <span>
                              <span className="flex items-center gap-1">
                                <span className="block text-[11.5px] font-semibold leading-tight text-gray-900">{itemLabel}</span>
                                {ext && <ArrowUpRight size={9} className="shrink-0 text-gray-300" />}
                              </span>
                              <span className="mt-0.5 block text-[10px] leading-snug text-gray-400">{hook}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={href}
                href={href}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[14px] font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                {label}
                {dropdown && <ChevronDown size={13} className="mt-px shrink-0 text-gray-400" />}
              </Link>
            ),
          )}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Button variant="outline" size="md" href={LOGIN_URL}>
            Login
          </Button>
          <Button variant="primary" size="md" href={REGISTER_URL}>
            Sign up free <ArrowUpRight size={15} />
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={toggle}
          aria-label="Toggle menu"
          className="flex items-center justify-center rounded-lg border border-gray-200 p-2 text-gray-600 transition-colors hover:text-gray-900 lg:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'bg-white transition-all duration-300 lg:hidden',
          mobileOpen ? 'overflow-y-auto border-t border-gray-100' : 'max-h-0 overflow-hidden',
        )}
        style={mobileOpen ? { maxHeight: 'calc(100dvh - var(--topbar-h) - 68px)' } : undefined}
      >
        <div className="container mx-auto flex flex-col gap-0.5 px-6 pb-5 pt-3">
          {NAV.map(({ label, href }) =>
            label === 'Resources' ? (
              <div key={href} className="border-b border-gray-100 py-3">
                <span className="block px-1 pb-2 text-[15px] font-medium text-gray-900">{label}</span>
                <div className="flex flex-col gap-0.5">
                  {RESOURCE_GROUPS.flatMap((g) => g.items).map(({ label: itemLabel, href: itemHref, ext }) => (
                    <Link
                      key={itemLabel}
                      href={itemHref}
                      target={ext ? '_blank' : undefined}
                      rel={ext ? 'noopener noreferrer' : undefined}
                      onClick={close}
                      className="block px-3 py-1.5 text-[13.5px] text-gray-600 hover:text-gray-900"
                    >
                      {itemLabel}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={href}
                href={href}
                onClick={close}
                className="block border-b border-gray-100 px-1 py-3 text-[15px] font-medium text-gray-600 hover:text-gray-900"
              >
                {label}
              </Link>
            ),
          )}
          <div className="mt-4 flex flex-col gap-2">
            <Button variant="outline" size="md" href={LOGIN_URL} className="w-full font-normal">
              Login
            </Button>
            <Button variant="primary" size="md" href={REGISTER_URL} className="w-full font-normal">
              Sign up free <ArrowUpRight size={15} />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
