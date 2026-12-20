'use client';

import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Container } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import { LINKS, NAV, type NavGroup, type NavItem, type NavLink } from '../../_content/home';

function SmartLink({ href, external, className, onNavigate, children }: { href: string; external?: boolean; className?: string; onNavigate?: () => void; children: React.ReactNode }) {
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onNavigate}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className} onClick={onNavigate}>
      {children}
    </Link>
  );
}

/** One mega-menu entry: icon tile, title and a one-line description. */
function MenuItem({ link, onNavigate, compact }: { link: NavLink; onNavigate?: () => void; compact?: boolean }) {
  const Icon = link.icon;
  return (
    <SmartLink
      href={link.href}
      external={link.external}
      onNavigate={onNavigate}
      className={clsx(
        'group/item flex gap-3 rounded-xl px-2 outline-none transition-colors hover:bg-home-bg focus-visible:bg-home-bg focus-visible:ring-2 focus-visible:ring-home-primary/40',
        link.desc && !compact ? 'items-start py-2' : 'items-center py-1.5',
      )}
    >
      {Icon && (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-home-line bg-white text-home-400 transition-colors group-hover/item:border-home-primary/25 group-hover/item:bg-home-primary/10 group-hover/item:text-home-primary">
          <Icon aria-hidden className="size-[18px]" strokeWidth={1.6} />
        </span>
      )}
      <span className="min-w-0">
        <span className="flex items-center gap-1 text-[14px] leading-[1.35] font-medium text-home-900 group-hover/item:text-home-primary">
          {link.label}
          {link.external && <ArrowUpRight aria-hidden className="size-3.5 text-home-muted opacity-0 transition-opacity group-hover/item:opacity-100" strokeWidth={1.75} />}
        </span>
        {link.desc && !compact && <span className="mt-0.5 block max-w-[32ch] text-[13px] leading-[1.4] text-home-muted">{link.desc}</span>}
      </span>
    </SmartLink>
  );
}

function GroupHeading({ children }: { children: React.ReactNode }) {
  return <p className="mb-1 px-2 text-[12px] leading-[1.4] font-semibold tracking-[0.04em] text-home-muted uppercase">{children}</p>;
}

/** Arrange groups into columns: explicit `columns` (headings stacked per column) or one group per column. */
function toColumns(item: NavItem): NavGroup[][] {
  const groups = item.groups ?? [];
  if (!item.columns) return groups.map((g) => [g]);
  const used = new Set<string>();
  const cols = item.columns
    .map((headings) =>
      headings
        .map((h) => groups.find((g) => g.heading === h))
        .filter((g): g is NavGroup => {
          if (g) used.add(g.heading);
          return Boolean(g);
        }),
    )
    .filter((c) => c.length > 0);
  const rest = groups.filter((g) => !used.has(g.heading));
  if (rest.length) cols[cols.length - 1]?.push(...rest);
  return cols;
}

function DesktopDropdown({ item, open, onOpen, onClose }: { item: NavItem; open: boolean; onOpen: () => void; onClose: () => void }) {
  const columns = toColumns(item);
  const panelId = `mega-${item.label.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <div className="flex h-full items-center" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? onClose() : onOpen())}
        className={clsx('flex items-center gap-0.5 text-[14px] leading-[1.4] hover:text-home-primary', open ? 'text-home-primary' : 'text-black')}
      >
        {item.label}
        <ChevronDown aria-hidden className={clsx('size-4 transition-transform', open && 'rotate-180')} strokeWidth={1.5} />
      </button>

      {/* Positioned against the sticky header; the card itself sizes to its columns and is centred.
          The transparent layer ignores the pointer so only the card (and its top gap) keeps the menu open. */}
      <div
        id={panelId}
        className={clsx(
          'pointer-events-none absolute inset-x-0 top-full z-50 transition-all duration-150',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0',
        )}
      >
        <Container className="flex justify-center">
          <div className="pointer-events-auto w-max max-w-full pt-2">
            <div className="overflow-hidden rounded-2xl border border-home-line bg-white shadow-[0_24px_60px_-12px_rgba(25,30,37,0.18)]">
              <div
                className="grid gap-x-4 gap-y-5 p-4"
                style={{ gridTemplateColumns: `repeat(${Math.max(columns.length, 1)}, auto)` }}
              >
                {columns.map((col, i) => (
                  <div key={i} className="flex flex-col gap-4">
                    {col.map((g) => (
                      <div key={g.heading}>
                        <GroupHeading>{g.heading}</GroupHeading>
                        <div className="flex flex-col gap-0.5">
                          {g.links.map((l) => (
                            <MenuItem key={l.href} link={l} onNavigate={onClose} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              {item.footer && (
                <div className="flex items-center justify-between gap-4 border-t border-home-line bg-home-bg px-6 py-3">
                  <p className="text-[14px] leading-[1.4] text-home-600">{item.footer.text}</p>
                  <Link
                    href={item.footer.cta.href}
                    onClick={onClose}
                    className="group/cta flex shrink-0 items-center gap-1.5 text-[14px] leading-[1.4] font-medium text-home-primary"
                  >
                    {item.footer.cta.label}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover/cta:translate-x-0.5" strokeWidth={1.75} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

function MobileGroup({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  if (!item.groups) {
    return (
      <Link href={item.href!} onClick={onNavigate} className="block border-b border-home-line py-3 text-[16px] text-home-900">
        {item.label}
      </Link>
    );
  }
  return (
    <div className="border-b border-home-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-3 text-[16px] text-home-900">
        {item.label}
        <ChevronDown aria-hidden className={clsx('size-5 transition-transform', open && 'rotate-180')} strokeWidth={1.5} />
      </button>
      {open && (
        <div className="grid gap-x-4 gap-y-5 pb-5 sm:grid-cols-2">
          {item.groups.map((g) => (
            <div key={g.heading}>
              <GroupHeading>{g.heading}</GroupHeading>
              <div className="flex flex-col gap-0.5">
                {g.links.map((l) => (
                  <MenuItem key={l.href} link={l} onNavigate={onNavigate} />
                ))}
              </div>
            </div>
          ))}
          {item.footer && (
            <Link href={item.footer.cta.href} onClick={onNavigate} className="flex items-center gap-1.5 px-2.5 text-[14px] font-medium text-home-primary sm:col-span-2">
              {item.footer.cta.label}
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

/** Homepage-only navigation bar (Figma "top header"): sticky under the sitewide promo bar. */
export default function HomeNavbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header ref={navRef} className="sticky z-50 border-b border-home-line bg-white" style={{ top: 'var(--topbar-h)' }}>
      <Container className="flex h-16 items-center justify-between xl:h-[72px]">
        <Link href="/" aria-label="Taskip home" className="shrink-0">
          <Image src="/logo.svg" alt="Taskip" width={131} height={40} preload className="h-8 w-auto xl:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden h-full items-center gap-8 xl:flex">
          {NAV.map((item) =>
            item.groups ? (
              <DesktopDropdown
                key={item.label}
                item={item}
                open={openMenu === item.label}
                onOpen={() => setOpenMenu(item.label)}
                onClose={() => setOpenMenu((cur) => (cur === item.label ? null : cur))}
              />
            ) : (
              <Link key={item.label} href={item.href!} className="text-[14px] leading-[1.4] text-black hover:text-home-primary">
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <PillButton href={LINKS.login} variant="outline" size="sm" external>
            Login
          </PillButton>
          <PillButton href={LINKS.register} size="sm" arrow external>
            Sign up free
          </PillButton>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="home-mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex size-10 items-center justify-center rounded-full border border-home-line xl:hidden"
        >
          {mobileOpen ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
        </button>
      </Container>

      {mobileOpen && (
        <div
          id="home-mobile-menu"
          className="fixed inset-x-0 bottom-0 overflow-y-auto border-t border-home-line bg-white xl:hidden"
          style={{ top: 'calc(var(--topbar-h) + 64px)' }}
        >
          <Container className="py-4">
            {NAV.map((item) => (
              <MobileGroup key={item.label} item={item} onNavigate={closeMobile} />
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <PillButton href={LINKS.register} arrow external className="w-full">
                Sign up free
              </PillButton>
              <PillButton href={LINKS.login} variant="outline" external className="w-full">
                Login
              </PillButton>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
