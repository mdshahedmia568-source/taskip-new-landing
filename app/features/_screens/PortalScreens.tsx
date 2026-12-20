'use client';

import { useRef, useState, type ReactNode } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  ExternalLink,
  FileText,
  FolderKanban,
  Globe,
  GripVertical,
  Info,
  LayoutGrid,
  LifeBuoy,
  Receipt,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  User,
  Users,
  Wallet,
} from 'lucide-react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { AppShell, Btn, Chip, Input, T, Toast, UTabs, card } from '../../(homepage)/_mockups/app/ui';
import { ProjectHeader, ProjectTabs, TaskBoard, TASK_START } from '../../(homepage)/_mockups/app/Project';

/*
 * Client portal screens of the new app, for the client-portal page's "in action" gallery:
 * the client's dashboard, a shared project board, custom domain settings and the client menu
 * settings (the invoice payment reuses the homepage's PaymentScreen).
 */

export const PORTAL_W = 1440;
export const PORTAL_H = 860;

/* ── Client dashboard ───────────────────────────────────────────── */

const STATS = [
  { title: 'Outstanding Balance', value: '$2,450', sub: 'This Year', I: Wallet, color: '#8B5CF6', bars: [5, 7, 4, 8, 6, 9, 7, 10, 8, 11] },
  { title: 'Total Project', value: '3 / 8', sub: 'This Year', I: FolderKanban, color: '#10B981', bars: [3, 5, 4, 6, 7, 5, 8, 7, 9, 8] },
  { title: 'Total File', value: '12', sub: 'This Year', I: FileText, color: '#3B82F6', bars: [4, 6, 5, 7, 6, 8, 7, 9, 8, 10] },
  { title: 'Total Ticket', value: '3', sub: 'This Year', I: LifeBuoy, color: '#F59E0B', bars: [6, 4, 7, 5, 8, 6, 5, 7, 6, 8] },
  { title: 'Invoice', value: '5', sub: 'This Year', I: Receipt, color: '#EF4444', bars: [5, 6, 4, 7, 5, 8, 6, 7, 9, 8] },
];
const PROGRESS = [
  { name: 'Website Redesign', pct: 72, color: '#10B981' },
  { name: 'Mobile App Development', pct: 45, color: '#3B82F6' },
  { name: 'Social Media Campaign', pct: 88, color: '#8B5CF6' },
  { name: 'Brand Refresh', pct: 20, color: '#F59E0B' },
];
const TICKETS: { title: string; status: 'Open' | 'In progress' | 'Resolved' }[] = [
  { title: 'Update homepage banner', status: 'Open' },
  { title: 'Logo files request', status: 'In progress' },
  { title: 'Invoice question', status: 'Resolved' },
];
const STATUS_STYLE = {
  Open: { bg: T.amberSoft, fg: '#B45309' },
  'In progress': { bg: '#E3ECFD', fg: '#1D4ED8' },
  Resolved: { bg: T.greenSoft, fg: '#15803D' },
};
const CURRENT = [
  { name: 'Website Redesign', due: 'Due: 18 Dec, 2026', status: 'Working' },
  { name: 'Mobile App Development', due: 'Due: 29 Dec, 2026', status: 'Working' },
  { name: 'Social Media Campaign', due: 'Due: 08 Jan, 2027', status: 'In review' },
];

function Bars({ bars, color, drawn, delay }: { bars: number[]; color: string; drawn: boolean; delay: number }) {
  return (
    <div className="flex h-[34px] items-end gap-[3px]">
      {bars.map((b, i) => (
        <span
          key={i}
          className="w-[4px] rounded-[1px]"
          style={{ height: drawn ? b * 3 : 2, background: color, opacity: 0.35 + (i / bars.length) * 0.65, transition: `height 600ms cubic-bezier(.3,.9,.4,1) ${delay + i * 35}ms` }}
        />
      ))}
    </div>
  );
}

function Card({ title, right, children, className }: { title: string; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col px-[18px] pt-[16px] pb-[14px] ${className ?? ''}`} style={card}>
      <div className="flex items-center justify-between">
        <span className="text-[16px] font-semibold">{title}</span>
        {right}
      </div>
      <div className="mt-[14px] flex-1">{children}</div>
    </div>
  );
}

type DashState = { drawn: boolean; ticket: 'Open' | 'In progress' | 'Resolved'; flash: boolean; toast: boolean };
const DASH_START: DashState = { drawn: false, ticket: 'Open', flash: false, toast: false };
const DASH_DONE: DashState = { drawn: true, ticket: 'In progress', flash: false, toast: false };

/** The client's portal dashboard: cards and progress bars draw in, then a ticket moves on. */
export function PortalDashboardScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<DashState>(DASH_DONE);
  const set = (p: Partial<DashState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      await k.wait(300);
      set({ drawn: true });
      await k.wait(2600);
      set({ ticket: 'In progress', flash: true, toast: true });
      await k.wait(2400);
      set({ flash: false, toast: false });
      await k.wait(1200);
    },
    { reset: () => setS(DASH_START), finish: () => setS(DASH_DONE), loopDelay: 400 },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={PORTAL_W} h={PORTAL_H}>
        <AppShell w={PORTAL_W} h={PORTAL_H} active="dashboard" crumbs={[]}>
          <div className="px-[24px] pt-[20px]">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[22px] font-semibold">Welcome back, Maya 👋</p>
                <p className="mt-[4px] text-[13.5px]" style={{ color: T.muted }}>Here’s what’s happening with your projects</p>
              </div>
              <Btn h={34}>This Year</Btn>
            </div>

            <div className="mt-[18px] flex gap-[12px]">
              {STATS.map((st, i) => (
                <div key={st.title} className="flex min-w-0 flex-1 flex-col px-[16px] pt-[14px] pb-[12px]" style={card}>
                  <div className="flex items-center justify-between">
                    <span className="truncate text-[14px] font-medium" style={{ color: T.text }}>{st.title}</span>
                    <ArrowUpRight className="size-[14px] shrink-0" style={{ color: T.text }} strokeWidth={1.8} />
                  </div>
                  <div className="mt-[6px] flex items-end justify-between gap-[8px]">
                    <div>
                      <p className="text-[28px] leading-[32px] font-extrabold tracking-[-0.01em]">{st.value}</p>
                      <p className="text-[13px]" style={{ color: T.muted }}>{st.sub}</p>
                    </div>
                    <Bars bars={st.bars} color={st.color} drawn={s.drawn} delay={i * 80} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-[14px] grid grid-cols-3 gap-[14px]" style={{ height: 500 }}>
              <Card title="Project Progress" right={<Btn h={30}>This Month</Btn>}>
                <div className="flex flex-col gap-[20px]">
                  {PROGRESS.map((p, i) => (
                    <div key={p.name}>
                      <div className="flex items-center justify-between text-[13.5px]">
                        <span className="font-medium">{p.name}</span>
                        <span style={{ color: T.muted }}>{p.pct}%</span>
                      </div>
                      <div className="mt-[8px] h-[7px] overflow-hidden rounded-full" style={{ background: T.soft }}>
                        <div className="h-full rounded-full" style={{ width: s.drawn ? `${p.pct}%` : '0%', background: p.color, transition: `width 900ms cubic-bezier(.3,.9,.4,1) ${200 + i * 120}ms` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card title="Ticket Overview" right={<Btn h={30}>This Month</Btn>}>
                <div className="flex flex-col">
                  {TICKETS.map((t, i) => {
                    const status = i === 0 ? s.ticket : t.status;
                    const st = STATUS_STYLE[status];
                    return (
                      <div
                        key={t.title}
                        className="flex items-center justify-between rounded-[6px] border-b px-[6px] py-[14px] text-[13.5px] transition-colors duration-700"
                        style={{ borderColor: T.line, background: i === 0 && s.flash ? 'var(--app-pri-wash, #E9EEFB)' : 'transparent' }}
                      >
                        <span className="font-medium">{t.title}</span>
                        <Chip bg={st.bg} color={st.fg}>{status}</Chip>
                      </div>
                    );
                  })}
                </div>
              </Card>

              <Card title="Current Projects" right={<span className="text-[13px] font-medium" style={{ color: T.blue }}>See All</span>}>
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-medium">Overall Completion</span>
                  <span className="font-semibold">56%</span>
                </div>
                <div className="mt-[8px] h-[7px] overflow-hidden rounded-full" style={{ background: T.soft }}>
                  <div className="h-full rounded-full" style={{ width: s.drawn ? '56%' : '0%', background: T.blue, transition: 'width 900ms cubic-bezier(.3,.9,.4,1) 300ms' }} />
                </div>
                <div className="mt-[16px] flex flex-col gap-[10px]">
                  {CURRENT.map((p) => (
                    <div key={p.name} className="flex items-center justify-between rounded-[8px] border px-[14px] py-[12px]" style={{ borderColor: T.line }}>
                      <div>
                        <p className="text-[13.5px] font-semibold">{p.name}</p>
                        <p className="mt-[3px] text-[12px]" style={{ color: T.muted }}>{p.due}</p>
                      </div>
                      <Chip bg={p.status === 'Working' ? '#E3ECFD' : T.amberSoft} color={p.status === 'Working' ? '#1D4ED8' : '#B45309'}>{p.status}</Chip>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
          <Toast on={s.toast} className="right-[24px] bottom-[24px]">
            <CheckCircle2 className="size-[16px]" style={{ color: T.green }} strokeWidth={2} />
            Your ticket “Update homepage banner” is now in progress
          </Toast>
        </AppShell>
      </ScaleFrame>
    </div>
  );
}

/* ── Shared project board ───────────────────────────────────────── */

type BoardState = { tasks: Record<string, number>; menu?: string; hover?: number; flash?: string; progress: number };
const BOARD_START: BoardState = { tasks: TASK_START, progress: 67 };
const BOARD_DONE: BoardState = { tasks: { ...TASK_START, t5: 3 }, progress: 78 };

/** The project board the client follows: a task moves to Done and progress goes up. */
export function PortalBoardScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<BoardState>(BOARD_DONE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (p: Partial<BoardState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(900);
      await clickOn(k, root, setCur, 'status-t5');
      set({ menu: 't5' });
      await k.wait(400);
      await clickOn(k, root, setCur, 'opt-3', { travel: 450 });
      set({ hover: 3 });
      await k.wait(150);
      setS((o) => ({ ...o, menu: undefined, hover: undefined, tasks: { ...o.tasks, t5: 3 }, flash: 't5', progress: 78 }));
      await k.wait(600);
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(1500);
      set({ flash: undefined });
      await k.wait(800);
    },
    {
      reset: () => {
        setS(BOARD_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(BOARD_DONE),
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={PORTAL_W} h={PORTAL_H}>
        <AppShell w={PORTAL_W} h={PORTAL_H} active="projects" crumbs={['Projects', 'Website redesign']}>
          <div className="px-[24px] pt-[20px]">
            <ProjectHeader progress={s.progress} status="Working" />
            <div className="mt-[14px]">
              <ProjectTabs active="Tasks" />
            </div>
            <div className="mt-[12px]">
              <TaskBoard place={s.tasks} recent={['t5']} height={600} menuFor={s.menu} hover={s.hover} flash={s.flash} />
            </div>
          </div>
        </AppShell>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── Settings frame (Domain & Security, Customization) ──────────── */

const SETTINGS_NAV: { group?: string; label: string; I: typeof User }[] = [
  { label: 'Overview', I: LayoutGrid },
  { group: 'ACCOUNT', label: 'My Account', I: User },
  { group: 'WORKSPACE', label: 'General', I: FileText },
  { label: 'Domain & Security', I: ShieldCheck },
  { label: 'People & Access', I: Users },
  { label: 'Customization', I: SlidersHorizontal },
  { label: 'Data & Files', I: Database },
  { group: 'MODULES', label: 'Projects & Tasks', I: FolderKanban },
  { label: 'Contacts & CRM', I: Users },
  { label: 'Support', I: LifeBuoy },
  { label: 'Invoices', I: Receipt },
  { label: 'Client Portal', I: Globe },
];

function SettingsFrame({ active, children }: { active: string; children: ReactNode }) {
  return (
    <div className="flex h-full">
      <aside className="w-[236px] shrink-0 border-r px-[12px] pt-[18px]" style={{ borderColor: T.line, background: '#fff' }}>
        <p className="px-[6px] text-[17px] font-semibold">Settings</p>
        <div className="mt-[14px] flex h-[34px] items-center gap-[8px] rounded-[6px] border px-[10px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
          <Search className="size-[13px]" strokeWidth={1.8} /> Search settings
        </div>
        <div className="mt-[10px] flex flex-col">
          {SETTINGS_NAV.map(({ group, label, I }) => (
            <div key={label}>
              {group && <p className="mt-[14px] mb-[4px] px-[8px] text-[11px] font-semibold tracking-[.06em]" style={{ color: T.muted }}>{group}</p>}
              <span
                className="flex h-[32px] items-center gap-[9px] rounded-[6px] px-[8px] text-[13.5px]"
                style={label === active ? { background: T.soft, color: T.ink, fontWeight: 500 } : { color: T.text }}
              >
                <I className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
                {label}
              </span>
            </div>
          ))}
        </div>
      </aside>
      <div className="min-w-0 flex-1 overflow-hidden px-[40px] pt-[24px]">{children}</div>
    </div>
  );
}

function Toggle({ on, t }: { on: boolean; t?: string }) {
  return (
    <span data-t={t} className="relative inline-flex h-[20px] w-[36px] shrink-0 rounded-full transition-colors duration-300" style={{ background: on ? T.blue : '#D6D3CD' }}>
      <span className="absolute top-[2px] size-[16px] rounded-full bg-white shadow-sm transition-[left] duration-300" style={{ left: on ? 18 : 2 }} />
    </span>
  );
}

/* ── Custom domain ──────────────────────────────────────────────── */

const DOMAIN = 'portal.brightline.studio';
type DomainState = { typed: string; focus: boolean; press: boolean; added: boolean; verified: boolean; toast: boolean };
const DOMAIN_START: DomainState = { typed: '', focus: false, press: false, added: false, verified: false, toast: false };
const DOMAIN_DONE: DomainState = { typed: '', focus: false, press: false, added: true, verified: true, toast: false };

function DomainRow({ url, tag, tagBg, tagFg, fresh }: { url: string; tag: string; tagBg: string; tagFg: string; fresh?: boolean }) {
  return (
    <div className="flex items-center gap-[10px]" style={{ animation: fresh ? 'portal-in .45s ease both' : undefined }}>
      <div className="flex h-[40px] flex-1 items-center gap-[8px] rounded-[6px] border px-[12px] text-[14px]" style={{ borderColor: T.line, background: T.soft }}>
        <span style={{ color: T.blue }}>{url}</span>
        <Chip bg={tagBg} color={tagFg}>{tag}</Chip>
      </div>
      <Copy className="size-[16px]" style={{ color: T.muted }} strokeWidth={1.8} />
      <ExternalLink className="size-[16px]" style={{ color: T.muted }} strokeWidth={1.8} />
    </div>
  );
}

/** Domain & Security: the agency types its own domain, adds it, and it is verified. */
export function PortalDomainScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<DomainState>(DOMAIN_DONE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (p: Partial<DomainState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(700);
      await clickOn(k, root, setCur, 'domain-input');
      set({ focus: true });
      await k.type((v) => set({ typed: v }), DOMAIN, 55);
      await k.wait(300);
      await clickOn(k, root, setCur, 'domain-add', { travel: 420 });
      set({ press: true });
      await k.wait(160);
      set({ press: false, focus: false, typed: '', added: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(1600);
      set({ verified: true, toast: true });
      await k.wait(2200);
      set({ toast: false });
      await k.wait(900);
    },
    {
      reset: () => {
        setS(DOMAIN_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(DOMAIN_DONE),
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <style>{`@keyframes portal-in { from { opacity: 0; transform: translateY(6px) } }`}</style>
      <ScaleFrame w={PORTAL_W} h={PORTAL_H}>
        <AppShell w={PORTAL_W} h={PORTAL_H} active="admin" crumbs={['Settings', 'Workspace']}>
          <SettingsFrame active="Domain & Security">
            <p className="text-[22px] font-semibold">Domain &amp; Security</p>
            <p className="mt-[4px] text-[13.5px]" style={{ color: T.muted }}>You can setup your own subdomain from here to enjoy full white label.</p>
            <UTabs className="mt-[18px]" items={[{ label: 'Domain Settings' }, { label: 'SSO' }, { label: 'IP Allowlist' }]} active="Domain Settings" />
            <div className="mt-[18px] overflow-hidden rounded-[10px] border bg-white" style={{ borderColor: T.line }}>
              <div className="flex gap-[28px] border-b px-[22px] py-[20px]" style={{ borderColor: T.line }}>
                <div className="w-[210px] shrink-0">
                  <p className="text-[15px] font-semibold">Current Domain</p>
                  <p className="mt-[4px] text-[13px]" style={{ color: T.muted }}>The address your workspace is served from.</p>
                </div>
                <div className="flex flex-1 items-center gap-[10px]">
                  <div className="flex h-[40px] flex-1 items-center rounded-[6px] border px-[12px] text-[14px]" style={{ borderColor: T.blueHi, background: T.blueSoft, color: T.blue }}>
                    {s.verified ? `https://${DOMAIN}` : 'https://app.taskip.net/brightline'}
                  </div>
                  <Copy className="size-[16px]" style={{ color: T.muted }} strokeWidth={1.8} />
                  <ExternalLink className="size-[16px]" style={{ color: T.muted }} strokeWidth={1.8} />
                </div>
              </div>
              <div className="flex gap-[28px] border-b px-[22px] py-[20px]" style={{ borderColor: T.line }}>
                <div className="w-[210px] shrink-0">
                  <p className="text-[15px] font-semibold">Add Custom Domain</p>
                  <p className="mt-[4px] text-[13px]" style={{ color: T.muted }}>Connect your own domain to Taskip</p>
                </div>
                <div className="flex-1">
                  <p className="text-[13.5px] font-medium">Add Custom Domain</p>
                  <div className="mt-[8px] flex items-center gap-[12px]">
                    <Input t="domain-input" className="flex-1" value={s.typed} placeholder="crm.yourdomain.com" focus={s.focus} caret={s.focus} />
                    <Btn kind="primary" h={40} t="domain-add" pressed={s.press}>Add Domain</Btn>
                  </div>
                  <p className="mt-[6px] text-[12px]" style={{ color: T.muted }}>Connect your own domain to Taskip</p>
                </div>
              </div>
              <div className="flex gap-[28px] px-[22px] py-[20px]">
                <div className="w-[210px] shrink-0">
                  <p className="text-[15px] font-semibold">Domains</p>
                  <p className="mt-[4px] text-[13px]" style={{ color: T.muted }}>Your primary domain and every domain you have added.</p>
                </div>
                <div className="flex flex-1 flex-col gap-[10px]" style={{ minHeight: 180 }}>
                  <DomainRow url="https://app.taskip.net/brightline" tag={s.verified ? 'Default' : 'Primary'} tagBg={T.soft} tagFg={T.muted} />
                  {s.added ? (
                    <DomainRow
                      fresh
                      url={`https://${DOMAIN}`}
                      tag={s.verified ? 'Primary · Verified' : 'Checking DNS…'}
                      tagBg={s.verified ? T.greenSoft : T.amberSoft}
                      tagFg={s.verified ? '#15803D' : '#B45309'}
                    />
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-center gap-[10px] text-[14px] font-medium">
                      <span className="flex size-[44px] items-center justify-center rounded-full" style={{ background: T.blueSoft, color: T.blue }}>
                        <Globe className="size-[20px]" strokeWidth={1.8} />
                      </span>
                      You haven&apos;t added any custom domains yet
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-[6px] border-t px-[22px] py-[14px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
                <Info className="size-[13px]" strokeWidth={1.8} /> About Custom Domains <span className="font-medium" style={{ color: T.blue }}>Show</span>
              </div>
            </div>
          </SettingsFrame>
          <Toast on={s.toast} className="right-[24px] bottom-[24px]">
            <CheckCircle2 className="size-[16px]" style={{ color: T.green }} strokeWidth={2} />
            {DOMAIN} is verified. Your portal is live on it.
          </Toast>
        </AppShell>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── Client menu visibility ─────────────────────────────────────── */

const MENU_ROWS: { group?: string; label: string; on: boolean }[] = [
  { group: 'MAIN MENU', label: 'Tasks', on: true },
  { label: 'Emails', on: false },
  { label: 'Discussions', on: true },
  { label: 'Projects', on: true },
  { label: 'WhatsApp', on: false },
  { group: 'CRM', label: 'Deals', on: true },
  { label: 'Contacts', on: false },
  { label: 'Meetings', on: true },
  { group: 'DOCS & FINANCE', label: 'Invoices', on: true },
];
type MenuState = { on: Record<string, boolean>; toast: boolean };
const MENU_START: MenuState = { on: Object.fromEntries(MENU_ROWS.map((r) => [r.label, r.on])), toast: false };
const MENU_DONE: MenuState = { on: { ...MENU_START.on, Emails: true, Deals: false }, toast: false };

/** Customization > Client Menu: modules are switched on or off for the client's sidebar. */
export function PortalMenuScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<MenuState>(MENU_DONE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(800);
      await clickOn(k, root, setCur, 'toggle-Emails');
      setS((o) => ({ ...o, on: { ...o.on, Emails: true } }));
      await k.wait(700);
      await clickOn(k, root, setCur, 'toggle-Deals', { travel: 500 });
      setS((o) => ({ ...o, on: { ...o.on, Deals: false }, toast: true }));
      await k.wait(500);
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(2200);
      setS((o) => ({ ...o, toast: false }));
      await k.wait(800);
    },
    {
      reset: () => {
        setS(MENU_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(MENU_DONE),
      loopDelay: 400,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={PORTAL_W} h={PORTAL_H}>
        <AppShell w={PORTAL_W} h={PORTAL_H} active="admin" crumbs={['Settings']}>
          <SettingsFrame active="Customization">
            <p className="text-[22px] font-semibold">Customization</p>
            <p className="mt-[4px] max-w-[640px] text-[13.5px]" style={{ color: T.muted }}>
              Control which menu items clients see in the portal, rename them, and drag to reorder. Changes take effect for clients on their next login.
            </p>
            <UTabs
              className="mt-[18px]"
              items={[{ label: 'Modules' }, { label: 'Team Menu' }, { label: 'Client Menu' }, { label: 'Terminology' }, { label: 'Custom Fields' }, { label: 'Group Fields' }, { label: 'Dashboard Customization' }]}
              active="Client Menu"
            />
            <div className="mt-[18px] flex gap-[28px] rounded-[10px] border bg-white px-[22px] py-[18px]" style={{ borderColor: T.line }}>
              <div className="w-[180px] shrink-0">
                <p className="text-[15px] font-semibold">Menu items</p>
                <p className="mt-[4px] text-[13px]" style={{ color: T.muted }}>Visible to client users only</p>
              </div>
              <div className="flex-1">
                {MENU_ROWS.map(({ group, label }) => (
                  <div key={label}>
                    {group && <p className="mt-[10px] mb-[6px] text-[11.5px] font-semibold tracking-[.05em] first:mt-0" style={{ color: T.muted }}>{group}</p>}
                    <div className="mb-[6px] flex h-[44px] items-center gap-[12px] rounded-[8px] border px-[12px]" style={{ borderColor: T.line }}>
                      <GripVertical className="size-[14px]" style={{ color: T.faint }} strokeWidth={1.8} />
                      <span className="w-[110px] text-[13px]" style={{ color: T.text }}>{label}</span>
                      <span className="flex h-[30px] w-[200px] items-center rounded-[5px] border px-[10px] text-[13px]" style={{ borderColor: T.line }}>{label}</span>
                      <span className="ml-auto">
                        <Toggle on={s.on[label]} t={`toggle-${label}`} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SettingsFrame>
          <Toast on={s.toast} className="right-[24px] bottom-[24px]">
            <Check className="size-[16px]" style={{ color: T.green }} strokeWidth={2.4} />
            Client menu saved. Clients see it on their next login.
          </Toast>
        </AppShell>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
