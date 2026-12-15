'use client';

import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Container } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import { LINKS, NAV, type NavItem } from '../../_content/home';

function MenuLink({ href, external, children, onNavigate }: { href: string; external?: boolean; children: React.ReactNode; onNavigate?: () => void }) {
  const cls = 'block rounded-md px-2 py-1.5 text-[14px] leading-[1.4] text-home-600 hover:bg-home-shade hover:text-home-900';
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onNavigate}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls} onClick={onNavigate}>
      {children}
    </Link>
  );
}

function DesktopDropdown({ item, open, onOpen, onClose }: { item: NavItem; open: boolean; onOpen: () => void; onClose: () => void }) {
  const groups = item.groups ?? [];
  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => (open ? onClose() : onOpen())}
        className="flex items-center text-[14px] leading-[1.4] text-black hover:text-home-primary"
      >
        {item.label}
        <ChevronDown aria-hidden className={clsx('size-4 transition-transform', open && 'rotate-180')} strokeWidth={1.5} />
      </button>
      <div
        className={clsx(
          'absolute top-full left-1/2 z-50 -translate-x-1/2 pt-4 transition-all duration-150',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0',
        )}
      >
        <div
          className="grid gap-x-6 gap-y-4 rounded-2xl border border-home-line bg-white p-5 shadow-[0_20px_50px_rgba(25,30,37,0.12)]"
          style={{ gridTemplateColumns: `repeat(${Math.min(groups.length, 4)}, minmax(170px, 1fr))` }}
        >
          {groups.map((g) => (
            <div key={g.heading}>
              <p className="mb-1.5 px-2 text-[12px] leading-[1.4] font-medium tracking-wide text-home-muted uppercase">{g.heading}</p>
              {g.links.map((l) => (
                <MenuLink key={l.href} href={l.href} external={l.external} onNavigate={onClose}>
                  {l.label}
                </MenuLink>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileGroup({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  if (!item.groups) {
    return (
      <Link href={item.href!} onClick={onNavigate} className="block py-3 text-[16px] text-home-900">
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
        <div className="grid gap-3 pb-4 sm:grid-cols-2">
          {item.groups.map((g) => (
            <div key={g.heading}>
              <p className="mb-1 px-2 text-[12px] font-medium tracking-wide text-home-muted uppercase">{g.heading}</p>
              {g.links.map((l) => (
                <MenuLink key={l.href} href={l.href} external={l.external} onNavigate={onNavigate}>
                  {l.label}
                </MenuLink>
              ))}
            </div>
          ))}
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

        <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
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
