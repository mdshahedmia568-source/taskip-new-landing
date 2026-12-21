'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRightLeft,
  CalendarClock,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  ChevronsDown,
  ExternalLink,
  FileText,
  Flag,
  Mail,
  MoreHorizontal,
  Phone,
  Plus,
  Search,
  Settings,
  Sparkles,
  SquareCheck,
  Star,
  StickyNote,
  TriangleAlert,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { AppShell, Avatar, Btn, Field, Input, Select, T, Toast, rise } from '../../(homepage)/_mockups/app/ui';
import { Board, DEALS, DealsHeader, STAGES, START, type Deal } from '../../(homepage)/_mockups/app/Deals';

/*
 * The three deal screens of the sales pipeline page, each a page of the live app with a cursor
 * that works it: adding a deal, opening a deal's panel, and the full deal record.
 */

const W = 1440;
const H = 860;

/* ── Shared bits ── */

const OWNER = { name: 'Emma Wilson', l: 'E', bg: '#EDE7FE', fg: '#6D28D9' };
const TEMPS = [
  { k: 'hot', label: 'Hot', c: '#EF4444' },
  { k: 'warm', label: 'Warm', c: '#F59E0B' },
  { k: 'cold', label: 'Cold', c: '#3B82F6' },
] as const;
type Temp = (typeof TEMPS)[number]['k'];
const tempOf = (k: Temp) => TEMPS.find((t) => t.k === k)!;

function Pill({ children, t, style, className }: { children: ReactNode; t?: string; style?: CSSProperties; className?: string }) {
  return (
    <span
      data-t={t}
      className={`inline-flex h-[28px] items-center gap-[6px] rounded-full border px-[10px] text-[12.5px] font-medium whitespace-nowrap ${className ?? ''}`}
      style={{ borderColor: T.line, background: '#fff', ...style }}
    >
      {children}
    </span>
  );
}

function Menu({ open, title, items, style }: { open: boolean; title: string; items: { t: string; label: string; dot?: string; icon?: ReactNode; on?: boolean; hover?: boolean }[]; style?: CSSProperties }) {
  return (
    <div
      className="absolute z-30 w-[190px] rounded-[10px] border bg-white p-[6px]"
      style={{
        borderColor: T.line,
        boxShadow: '0 12px 32px rgba(30,27,22,.16), 0 1px 3px rgba(0,0,0,.06)',
        opacity: open ? 1 : 0,
        transform: open ? 'none' : 'translateY(-6px) scale(.98)',
        transformOrigin: 'top left',
        transition: 'opacity .2s ease, transform .25s ease',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <p className="px-[10px] pt-[6px] pb-[6px] text-[12.5px] font-semibold">{title}</p>
      {items.map((it) => (
        <div
          key={it.t}
          data-t={it.t}
          className="flex h-[34px] items-center gap-[9px] rounded-[6px] px-[10px] text-[13.5px] transition-colors duration-200"
          style={{ background: it.hover ? T.soft : undefined }}
        >
          {it.dot && <span className="size-[7px] rounded-full" style={{ background: it.dot }} />}
          {it.icon}
          {it.label}
          {it.on && <Check className="ml-auto size-[15px]" style={{ color: T.blue }} strokeWidth={2.2} />}
        </div>
      ))}
    </div>
  );
}

/* ── 1. Add a deal ── */

const NEW_DEAL: Deal = { id: 'acme', title: 'Brand refresh for Acme Co', who: 'Acme Co · Daniel Reyes', amount: 8500, due: 'Due in 40d', owner: { l: 'A', bg: '#DBF7E8', fg: '#15803D' } };
const CLIENTS = [
  { id: 'daniel', name: 'Daniel Reyes', mail: 'daniel@acme.co', l: 'D', bg: '#FEF3C7', fg: '#B45309' },
  { id: 'maya', name: 'Maya Collins', mail: 'maya@collins.studio', l: 'M', bg: '#E0EBFF', fg: '#1D4ED8' },
  { id: 'olivia', name: 'Olivia Brooks', mail: 'olivia@meadowlane.com', l: 'O', bg: '#FCE7F3', fg: '#BE185D' },
];

type AddState = {
  addPressed: boolean;
  open: boolean;
  focus?: 'name' | 'contact' | 'amount' | 'date';
  name: string;
  list: boolean;
  hover?: string;
  contact: string;
  company: string;
  amount: string;
  currency: string;
  date: string;
  creating: boolean;
  added: boolean;
  toast: boolean;
};
const ADD_START: AddState = { addPressed: false, open: false, name: '', list: false, contact: '', company: '', amount: '', currency: '', date: '', creating: false, added: false, toast: false };
const ADD_DONE: AddState = { ...ADD_START, name: NEW_DEAL.title, contact: 'Daniel Reyes', company: 'Acme Co', amount: '8,500', currency: 'USD', date: 'Jan 30, 2027', added: true };

/** Deals board: the cursor clicks Add deal, fills the drawer, creates the deal and it lands on the board. */
export function DealAddScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<AddState>(ADD_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (p: Partial<AddState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(700);
      await clickOn(k, root, setCur, 'deals-add');
      set({ addPressed: true });
      await k.wait(140);
      set({ addPressed: false, open: true });
      await k.wait(650);

      await clickOn(k, root, setCur, 'f-name', { dx: -120 });
      set({ focus: 'name' });
      await k.type((v) => set({ name: v }), NEW_DEAL.title, 45);
      await k.wait(300);

      await clickOn(k, root, setCur, 'f-contact', { dx: -120 });
      set({ focus: 'contact', list: true });
      await k.wait(450);
      await clickOn(k, root, setCur, 'c-daniel', { dx: -40, travel: 500 });
      set({ hover: 'c-daniel' });
      await k.wait(150);
      set({ list: false, hover: undefined, contact: 'Daniel Reyes', focus: undefined });
      await k.wait(250);
      set({ company: 'Acme Co' });
      await k.wait(450);

      await clickOn(k, root, setCur, 'f-amount', { dx: -80 });
      set({ focus: 'amount' });
      await k.type((v) => set({ amount: v }), '8,500', 90);
      set({ currency: 'USD' });
      await k.wait(300);

      await clickOn(k, root, setCur, 'f-date', { dx: -120 });
      set({ focus: 'date' });
      await k.wait(250);
      set({ date: 'Jan 30, 2027', focus: undefined });
      await k.wait(500);

      await clickOn(k, root, setCur, 'f-create');
      set({ creating: true });
      await k.wait(700);
      set({ open: false, creating: false });
      await k.wait(250);
      set({ added: true, toast: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(2600);
      set({ toast: false });
    },
    { reset: () => { setS(ADD_START); setCur(CURSOR_HIDDEN); }, finish: () => setS(ADD_DONE), loopDelay: 600 },
  );

  const deals = s.added ? [NEW_DEAL, ...DEALS] : DEALS;
  const place = s.added ? { ...START, acme: 0 } : START;

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="crm" crumbs={['Deals']}>
          <div className="px-[24px] pt-[20px]">
            <DealsHeader addPressed={s.addPressed} open={s.added ? '$67,400' : '$58,900'} />
            <div className="mt-[14px]">
              <Board place={place} deals={deals} highlight={s.toast ? 0 : undefined} height={570} />
            </div>
          </div>
        </AppShell>

        {/* Dim layer and the Add deal drawer */}
        <div className="absolute inset-0 z-20 bg-black/35 transition-opacity duration-300" style={{ opacity: s.open ? 1 : 0, pointerEvents: 'none' }} />
        <div
          className="absolute top-0 right-0 z-30 flex h-full w-[520px] flex-col bg-white"
          style={{ boxShadow: '-12px 0 40px rgba(0,0,0,.14)', transform: s.open ? 'none' : 'translateX(105%)', transition: 'transform .5s cubic-bezier(.3,.9,.3,1)' }}
        >
          <div className="flex h-[72px] shrink-0 items-center border-b px-[24px]" style={{ borderColor: T.line }}>
            <p className="text-[18px] font-semibold">Add deal</p>
            <span className="ml-auto flex items-center gap-[6px] text-[13px]" style={{ color: T.muted }}>
              <Settings className="size-[14px]" strokeWidth={1.8} /> Manage fields
            </span>
            <X className="ml-[22px] size-[18px]" style={{ color: T.muted }} strokeWidth={1.8} />
          </div>
          <div className="relative flex flex-1 flex-col gap-[18px] px-[24px] pt-[22px]">
            <Field label="Deal name" req>
              <Input t="f-name" value={s.name} placeholder="e.g. Website redesign for Acme" focus={s.focus === 'name'} caret={s.focus === 'name'} />
            </Field>
            <Field label="Contact">
              <Select t="f-contact" value={s.contact} placeholder="Select a client…" focus={s.focus === 'contact'} />
            </Field>
            <Field label="Company">
              <Input value={s.company} placeholder="Search or add a company" style={s.company ? { background: 'var(--app-pri-wash, #E9EEFB)', transition: 'background .6s' } : undefined} />
            </Field>
            <div className="grid grid-cols-2 gap-[12px]">
              <Field label="Pipeline">
                <Select value="Opportunity" />
              </Field>
              <Field label="Stage" req>
                <Select value="Prospecting" />
              </Field>
            </div>
            <div className="grid grid-cols-[1fr_150px] gap-[12px]">
              <Field label="Amount">
                <Input t="f-amount" value={s.amount} placeholder="0.00" focus={s.focus === 'amount'} caret={s.focus === 'amount'} left={s.amount ? <span style={{ color: T.muted }}>$</span> : undefined} />
              </Field>
              <Field label="Currency">
                <Select value={s.currency} placeholder="Currency" />
              </Field>
            </div>
            <Field label="Expected close date">
              <Input t="f-date" value={s.date} placeholder="Pick a date" focus={s.focus === 'date'} left={<CalendarDays className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />} />
            </Field>
            <Field label="Owner">
              <div className="flex h-[40px] items-center gap-[8px] rounded-[6px] border px-[8px]" style={{ borderColor: T.line, background: T.bg }}>
                <span className="flex items-center gap-[6px] rounded-[5px] border bg-white px-[6px] py-[3px] text-[12.5px] font-medium" style={{ borderColor: T.line }}>
                  <Avatar l="A" size={16} /> Alex Johnson <X className="size-[11px]" strokeWidth={2} />
                </span>
              </div>
            </Field>
            <div className="flex h-[44px] items-center gap-[8px] rounded-[8px] border px-[14px] text-[13.5px] font-medium" style={{ borderColor: T.line }}>
              <ChevronDown className="size-[14px] -rotate-90" strokeWidth={1.8} /> More details
            </div>

            {/* Contact picker */}
            <div
              className="absolute top-[178px] right-[24px] left-[24px] z-10 rounded-[8px] border bg-white p-[6px]"
              style={{ borderColor: T.line, boxShadow: '0 12px 30px rgba(30,27,22,.14)', opacity: s.list ? 1 : 0, transform: s.list ? 'none' : 'translateY(-6px)', transition: 'opacity .2s, transform .25s' }}
            >
              <div className="mb-[4px] flex h-[34px] items-center gap-[8px] border-b px-[8px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
                <Search className="size-[14px]" strokeWidth={1.8} /> Search clients
              </div>
              {CLIENTS.map((c) => (
                <div key={c.id} data-t={`c-${c.id}`} className="flex h-[46px] items-center gap-[10px] rounded-[6px] px-[8px]" style={{ background: s.hover === `c-${c.id}` ? T.soft : undefined }}>
                  <Avatar l={c.l} size={28} bg={c.bg} fg={c.fg} />
                  <div className="leading-tight">
                    <p className="text-[13.5px] font-medium">{c.name}</p>
                    <p className="text-[12px]" style={{ color: T.muted }}>
                      {c.mail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex h-[76px] shrink-0 items-center justify-end gap-[10px] border-t px-[24px]" style={{ borderColor: T.line }}>
            <Btn kind="ghost">Cancel</Btn>
            <Btn kind="primary" t="f-create" pressed={s.creating} style={{ minWidth: 120 }}>
              {s.creating ? <Spinner size={15} /> : 'Create deal'}
            </Btn>
          </div>
        </div>

        <Toast on={s.toast} className="right-[28px] bottom-[28px] z-40">
          <span className="flex size-[22px] items-center justify-center rounded-full text-white" style={{ background: T.blue }}>
            <Check className="size-[13px]" strokeWidth={2.6} />
          </span>
          Deal created in Prospecting
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 2. Deal panel: details and temperature ── */

const SHOP = DEALS.find((d) => d.id === 'shop')!;

function StageBar({ at: stage }: { at: number }) {
  const stages = STAGES.slice(0, 5);
  return (
    <div className="grid grid-cols-5 gap-[4px]">
      {stages.map((st, i) => (
        <div key={st.name}>
          <div className="h-[4px] rounded-full" style={{ background: i <= stage ? T.blue : T.line }} />
          <p className="mt-[6px] truncate text-[11.5px]" style={{ color: i === stage ? T.ink : T.muted, fontWeight: i === stage ? 600 : 400 }}>
            {st.name}
          </p>
        </div>
      ))}
    </div>
  );
}

function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b pb-[12px]" style={{ borderColor: T.line }}>
      <p className="text-[11px] font-medium tracking-[.06em]" style={{ color: T.muted }}>
        {label}
      </p>
      <div className="mt-[6px] text-[13.5px]">{children}</div>
    </div>
  );
}

type PanelState = { open: boolean; temp: Temp; menu: boolean; hover?: string; prob: number; toast: boolean };
const PANEL_START: PanelState = { open: false, temp: 'cold', menu: false, prob: 30, toast: false };

/** Deals board: the cursor opens a deal, its panel slides in, and the deal is marked Hot. */
export function DealDetailScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<PanelState>(PANEL_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (p: Partial<PanelState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(700);
      await clickOn(k, root, setCur, 'deal-shop');
      set({ open: true });
      await k.wait(1500);
      await clickOn(k, root, setCur, 'temp');
      set({ menu: true });
      await k.wait(700);
      await clickOn(k, root, setCur, 'temp-hot', { dx: -40, travel: 550 });
      set({ hover: 'temp-hot' });
      await k.wait(160);
      set({ temp: 'hot', menu: false, hover: undefined });
      await k.wait(500);
      set({ prob: 60, toast: true });
      setCur((c) => ({ ...c, x: c.x + 120, y: c.y + 220 }));
      await k.wait(2400);
      set({ toast: false });
    },
    { reset: () => { setS(PANEL_START); setCur(CURSOR_HIDDEN); }, finish: () => setS({ ...PANEL_START, open: true, temp: 'hot', prob: 60 }), loopDelay: 600 },
  );

  const t = tempOf(s.temp);

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="crm" crumbs={['Deals']}>
          <div className="px-[24px] pt-[20px]">
            <DealsHeader />
            <div className="mt-[14px]">
              <Board place={START} height={570} />
            </div>
          </div>
        </AppShell>

        <div
          className="absolute top-0 right-0 z-30 flex h-full w-[720px] flex-col bg-white"
          style={{ boxShadow: '-12px 0 40px rgba(0,0,0,.12)', borderLeft: `1px solid ${T.line}`, transform: s.open ? 'none' : 'translateX(104%)', transition: 'transform .55s cubic-bezier(.3,.9,.3,1)' }}
        >
          <div className="px-[24px] pt-[18px]">
            <div className="flex items-center gap-[10px] text-[12.5px]" style={{ color: T.muted }}>
              <span className="rounded-full px-[8px] py-[2px] font-medium" style={{ background: T.soft, color: T.text }}>
                Open
              </span>
              Opportunity · Proposal/Quotation
              <span className="ml-auto flex items-center gap-[14px]">
                3 / 7 <ChevronUp className="size-[15px]" strokeWidth={1.8} />
                <ChevronDown className="size-[15px]" strokeWidth={1.8} />
                <ExternalLink className="size-[14px]" strokeWidth={1.8} />
                <X className="size-[16px]" strokeWidth={1.8} />
              </span>
            </div>
            <div className="mt-[12px] flex items-start">
              <div>
                <p className="text-[22px] font-semibold">Meadowlane — {SHOP.title}</p>
                <p className="mt-[4px] text-[14px]">
                  <b className="font-semibold">$9,800.00</b>
                  <span style={{ color: T.muted }}> · ${(9800 * s.prob / 100).toLocaleString('en-US')}.00 weighted</span>
                </p>
              </div>
              <div className="ml-auto flex items-center gap-[8px]">
                <Btn>Lost</Btn>
                <Btn kind="primary">
                  <Check className="size-[14px]" strokeWidth={2.4} /> Won
                </Btn>
                <Btn style={{ paddingInline: 9 }}>
                  <MoreHorizontal className="size-[15px]" strokeWidth={1.8} />
                </Btn>
              </div>
            </div>
            <div className="mt-[16px]">
              <StageBar at={2} />
            </div>
            <div className="relative mt-[14px] flex items-center gap-[8px] rounded-[10px] border p-[10px]" style={{ borderColor: T.line }}>
              <Pill>
                <Avatar l={OWNER.l} size={18} bg={OWNER.bg} fg={OWNER.fg} /> {OWNER.name} <ChevronDown className="size-[12px]" strokeWidth={1.8} />
              </Pill>
              <Pill style={{ color: '#B45309', borderColor: '#FCD9A8' }}>
                <CalendarDays className="size-[13px]" strokeWidth={1.8} /> Due in 5d
              </Pill>
              <Pill t="temp" style={{ transition: 'all .3s', ...(s.menu ? { borderColor: T.blueHi } : {}) }}>
                <span className="size-[7px] rounded-full transition-colors duration-300" style={{ background: t.c }} /> {t.label} <ChevronDown className="size-[12px]" strokeWidth={1.8} />
              </Pill>
              <Pill style={{ background: T.soft, borderColor: T.soft }}>
                <span key={s.prob} className="motion-safe:animate-[pulse_0.6s_ease-out_1]">{s.prob}% probability</span>
              </Pill>
              <Pill style={{ background: T.soft, borderColor: T.soft }}>6d in stage</Pill>
              <Menu
                open={s.menu}
                title="Temperature"
                style={{ left: 286, top: 46 }}
                items={TEMPS.map((x) => ({ t: `temp-${x.k}`, label: x.label, dot: x.c, on: x.k === s.temp, hover: s.hover === `temp-${x.k}` }))}
              />
            </div>
          </div>

          <div className="mt-[16px] flex gap-[26px] border-b px-[24px] text-[14px] font-medium" style={{ borderColor: T.line, color: T.muted }}>
            {[
              ['Overview', ''],
              ['Tasks', '2'],
              ['Notes', '1'],
              ['Meetings', ''],
              ['Files', ''],
              ['Payments', ''],
              ['Activity', ''],
            ].map(([l, n]) => (
              <span key={l} className="relative flex items-center gap-[6px] pb-[10px]" style={l === 'Overview' ? { color: T.blue } : undefined}>
                {l}
                {n && (
                  <span className="flex size-[17px] items-center justify-center rounded-full text-[10.5px] font-semibold text-white" style={{ background: n === '2' ? '#EF4444' : T.blue }}>
                    {n}
                  </span>
                )}
                {l === 'Overview' && <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full" style={{ background: T.blue }} />}
              </span>
            ))}
          </div>

          <div className="flex-1 overflow-hidden px-[24px] pt-[16px]">
            <div className="grid grid-cols-3 gap-x-[22px] gap-y-[14px]">
              <Cell label="CONTACT">Olivia Brooks</Cell>
              <Cell label="COMPANY">Meadowlane</Cell>
              <Cell label="OWNER">{OWNER.name}</Cell>
              <Cell label="EXPECTED CLOSE">Jan 15, 2027</Cell>
              <Cell label="AMOUNT">$9,800.00</Cell>
              <Cell label="PROBABILITY">
                <span key={s.prob} style={rise(true)}>
                  {s.prob}%
                </span>
              </Cell>
              <Cell label="TEMPERATURE">
                <span className="flex items-center gap-[6px]">
                  <span className="size-[7px] rounded-full transition-colors duration-300" style={{ background: t.c }} />
                  {t.label}
                </span>
              </Cell>
              <Cell label="SOURCE">Referral</Cell>
              <Cell label="TAGS">
                <span className="rounded-[5px] px-[6px] py-[2px] text-[12px] font-medium" style={{ background: 'var(--app-pri-soft, #EAF1FE)', color: T.blueText }}>
                  E-commerce
                </span>
              </Cell>
            </div>
            <p className="mt-[14px] text-[13px] font-medium" style={{ color: T.blue }}>
              Show all fields (15)
            </p>

            <p className="mt-[18px] text-[11px] font-medium tracking-[.06em]" style={{ color: T.muted }}>
              CONTACT
            </p>
            <div className="mt-[8px] flex items-center gap-[12px] rounded-[10px] border p-[12px]" style={{ borderColor: T.line }}>
              <Avatar l="O" size={36} bg="#FCE7F3" fg="#BE185D" />
              <div className="leading-tight">
                <p className="text-[14px] font-medium">Olivia Brooks</p>
                <p className="mt-[4px] text-[12.5px]" style={{ color: T.muted }}>
                  olivia@meadowlane.com
                </p>
              </div>
              <span className="ml-auto flex gap-[6px]">
                <Btn h={30} style={{ paddingInline: 8 }}>
                  <Phone className="size-[13px]" strokeWidth={1.8} />
                </Btn>
                <Btn h={30} style={{ paddingInline: 8 }}>
                  <Mail className="size-[13px]" strokeWidth={1.8} />
                </Btn>
              </span>
            </div>

            <div className="mt-[18px] flex items-center text-[11px] font-medium tracking-[.06em]" style={{ color: T.muted }}>
              NEXT UP <span className="ml-auto text-[12.5px] tracking-normal" style={{ color: T.blue }}>All tasks</span>
            </div>
            {[
              ['Send revised proposal', 'Due tomorrow'],
              ['Book a scope call with Olivia', 'Due in 3d'],
            ].map(([task, due]) => (
              <div key={task} className="flex h-[40px] items-center gap-[10px] border-b text-[13.5px]" style={{ borderColor: T.line }}>
                <SquareCheck className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.6} />
                {task}
                <span className="ml-auto text-[12.5px]" style={{ color: '#B45309' }}>
                  {due}
                </span>
              </div>
            ))}
          </div>

          <div className="flex h-[64px] shrink-0 items-center gap-[8px] border-t px-[24px]" style={{ borderColor: T.line }}>
            <Btn h={34}>
              <StickyNote className="size-[14px]" strokeWidth={1.8} /> Add note
            </Btn>
            <Btn h={34}>
              <SquareCheck className="size-[14px]" strokeWidth={1.8} /> Add task
            </Btn>
            <Btn h={34}>
              <Phone className="size-[14px]" strokeWidth={1.8} /> Log call
            </Btn>
            <Btn h={34}>
              <CalendarClock className="size-[14px]" strokeWidth={1.8} /> Schedule meeting
            </Btn>
          </div>
        </div>

        <Toast on={s.toast} className="bottom-[84px] left-[760px] z-40">
          <span className="size-[9px] rounded-full" style={{ background: '#EF4444' }} />
          Marked Hot · moves to the top of your follow-ups
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 3. Full deal record: priority, custom fields and an AI description ── */

const PRIORITIES = [
  { k: 'low', label: 'Low', c: '#94A3B8' },
  { k: 'medium', label: 'Medium', c: '#F59E0B' },
  { k: 'high', label: 'High', c: '#EF4444' },
  { k: 'urgent', label: 'Urgent', c: '#B91C1C' },
] as const;
type Prio = (typeof PRIORITIES)[number]['k'];

const DESCRIPTION =
  'Meadowlane needs a Shopify store for about 120 products, with subscriptions and a wholesale price list. Olivia wants to launch before their spring collection in March; budget is approved up to $10k. Next step: revised proposal with a two-phase timeline.';

type RecState = { tab: 'Activities' | 'About'; prio: Prio; menu: boolean; hover?: string; logged: boolean; writing: boolean; desc: string; aiPressed: boolean };
const REC_START: RecState = { tab: 'Activities', prio: 'medium', menu: false, logged: false, writing: false, desc: '', aiPressed: false };

function DetailRow({ label, children, t }: { label: string; children: ReactNode; t?: string }) {
  return (
    <div className="flex h-[36px] items-center text-[13.5px]">
      <span className="w-[110px] shrink-0" style={{ color: T.muted }}>
        {label}
      </span>
      <span data-t={t} className="flex items-center">
        {children}
      </span>
    </div>
  );
}

function SideGroup({ title, n, children }: { title: string; n?: number; children: ReactNode }) {
  return (
    <div className="border-t px-[18px] py-[14px]" style={{ borderColor: T.line }}>
      <div className="flex items-center gap-[8px] text-[13.5px] font-semibold">
        <ChevronDown className="size-[14px]" strokeWidth={1.8} />
        {title}
        {n !== undefined && (
          <span className="rounded-[4px] px-[5px] text-[11px] font-medium" style={{ background: T.soft, color: T.muted }}>
            {n}
          </span>
        )}
        <span className="ml-auto flex items-center gap-[4px] text-[12.5px] font-medium" style={{ color: T.blue }}>
          <Plus className="size-[13px]" strokeWidth={2} /> Add
        </span>
      </div>
      <div className="mt-[10px]">{children}</div>
    </div>
  );
}

function Activity({ I, title, by, time, style }: { I: typeof Zap; title: string; by: string; time: string; style?: CSSProperties }) {
  return (
    <div className="flex items-start gap-[12px] rounded-[10px] border bg-white px-[16px] py-[14px]" style={{ borderColor: T.line, ...style }}>
      <span className="flex size-[30px] shrink-0 items-center justify-center rounded-full" style={{ background: 'var(--app-pri-soft, #EAF1FE)', color: T.blue }}>
        <I className="size-[15px]" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-[6px] text-[14px] font-medium">
          {title} <ChevronDown className="size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />
        </p>
        <p className="mt-[3px] text-[12.5px]" style={{ color: T.muted }}>
          {by}
        </p>
      </div>
      <span className="text-[12.5px]" style={{ color: T.muted }}>
        {time}
      </span>
    </div>
  );
}

/** Full deal page: the cursor raises the priority (logged on the timeline), then has AI write the description. */
export function DealRecordScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<RecState>(REC_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (p: Partial<RecState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(900);
      await clickOn(k, root, setCur, 'prio');
      set({ menu: true });
      await k.wait(650);
      await clickOn(k, root, setCur, 'prio-high', { dx: -40, travel: 500 });
      set({ hover: 'prio-high' });
      await k.wait(160);
      set({ prio: 'high', menu: false, hover: undefined });
      await k.wait(450);
      set({ logged: true });
      await k.wait(1600);

      await clickOn(k, root, setCur, 'tab-about');
      set({ tab: 'About' });
      await k.wait(900);
      await clickOn(k, root, setCur, 'ai-write');
      set({ aiPressed: true });
      await k.wait(140);
      set({ aiPressed: false, writing: true });
      await k.wait(1100);
      await k.type((v) => set({ desc: v }), DESCRIPTION, 16);
      set({ writing: false });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(2600);
    },
    { reset: () => { setS(REC_START); setCur(CURSOR_HIDDEN); }, finish: () => setS({ ...REC_START, tab: 'About', prio: 'high', logged: true, desc: DESCRIPTION }), loopDelay: 600 },
  );

  const p = PRIORITIES.find((x) => x.k === s.prio)!;
  const typing = s.desc.length > 0 && s.desc.length < DESCRIPTION.length;

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="crm" crumbs={['Deals', 'Opportunity', 'Meadowlane — E-commerce b…']}>
          <div className="absolute inset-0 flex">
            {/* Left: the deal and its details */}
            <aside className="relative w-[312px] shrink-0 overflow-hidden border-r bg-white" style={{ borderColor: T.line }}>
              <div className="px-[18px] pt-[18px]">
                <p className="flex items-center gap-[10px] text-[19px] font-semibold">
                  <ArrowLeft className="size-[17px]" strokeWidth={1.8} /> Meadowlane — E-co…
                  <MoreHorizontal className="ml-auto size-[16px]" style={{ color: T.muted }} strokeWidth={1.8} />
                </p>
                <p className="mt-[4px] flex items-center gap-[6px] pl-[27px] text-[12.5px]" style={{ color: T.muted }}>
                  Opportunity › <span className="size-[6px] rounded-full" style={{ background: STAGES[2].c }} /> Proposal/Quotation
                </p>
                <div className="mt-[18px] flex items-center">
                  <span className="text-[22px] font-semibold">$9,800.00</span>
                  <span className="ml-auto flex items-center gap-[5px] rounded-full px-[10px] py-[4px] text-[12.5px] font-medium" style={{ background: 'var(--app-pri-soft, #EAF1FE)', color: T.blueText }}>
                    <Sparkles className="size-[13px]" strokeWidth={1.8} /> Overview
                  </span>
                </div>
                <div className="mt-[14px] grid grid-cols-2 gap-[8px]">
                  <Btn kind="primary">
                    <Check className="size-[14px]" strokeWidth={2.4} /> Won
                  </Btn>
                  <Btn style={{ color: T.red, borderColor: '#F5B5B5' }}>
                    <X className="size-[14px]" strokeWidth={2} /> Lost
                  </Btn>
                </div>
                <div className="mt-[16px] flex justify-between">
                  {[
                    [StickyNote, 'Note'],
                    [Mail, 'Email'],
                    [SquareCheck, 'Task'],
                    [CalendarClock, 'Booking'],
                    [Sparkles, 'Taspi'],
                    [MoreHorizontal, 'More'],
                  ].map(([I, l]) => {
                    const Icon = I as typeof Zap;
                    return (
                      <span key={l as string} className="flex flex-col items-center gap-[5px] text-[11.5px]" style={{ color: T.muted }}>
                        <span className="flex size-[34px] items-center justify-center rounded-full" style={{ background: l === 'Taspi' ? 'var(--app-pri-soft, #EAF1FE)' : T.soft, color: l === 'Taspi' ? T.blue : T.text }}>
                          <Icon className="size-[15px]" strokeWidth={1.8} />
                        </span>
                        {l as string}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="mt-[16px] border-t px-[18px] py-[12px]" style={{ borderColor: T.line }}>
                <div className="flex items-center gap-[8px] text-[13.5px] font-semibold">
                  <ChevronDown className="size-[14px]" strokeWidth={1.8} /> Details
                  <Settings className="ml-auto size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
                </div>
                <div className="relative mt-[6px]">
                  <DetailRow label="Priority" t="prio">
                    <Pill style={{ height: 26, borderRadius: 6, transition: 'all .3s', ...(s.menu ? { borderColor: T.blueHi } : {}) }}>
                      <Flag className="size-[12px] transition-colors duration-300" style={{ color: p.c }} strokeWidth={2} /> {p.label}
                      <ChevronDown className="size-[12px]" strokeWidth={1.8} />
                    </Pill>
                  </DetailRow>
                  <DetailRow label="Lead type">
                    <Pill style={{ height: 26, borderRadius: 6 }}>
                      <span className="size-[7px] rounded-full" style={{ background: '#EF4444' }} /> Hot <ChevronDown className="size-[12px]" strokeWidth={1.8} />
                    </Pill>
                  </DetailRow>
                  <DetailRow label="Close date">15 Jan 2027</DetailRow>
                  <DetailRow label="Owner">
                    <span className="flex items-center gap-[7px]">
                      <Avatar l={OWNER.l} size={20} bg={OWNER.bg} fg={OWNER.fg} /> {OWNER.name}
                    </span>
                  </DetailRow>
                  <DetailRow label="Source">Referral</DetailRow>
                  <DetailRow label="Platform">Shopify</DetailRow>
                  <Menu
                    open={s.menu}
                    title="Priority"
                    style={{ left: 110, top: 34 }}
                    items={PRIORITIES.map((x) => ({ t: `prio-${x.k}`, label: x.label, icon: <Flag className="size-[13px]" style={{ color: x.c }} strokeWidth={2} />, on: x.k === s.prio, hover: s.hover === `prio-${x.k}` }))}
                  />
                </div>
              </div>
              <SideGroup title="Team" n={1}>
                <div className="flex items-center gap-[8px] text-[13.5px]">
                  <Avatar l={OWNER.l} size={22} bg={OWNER.bg} fg={OWNER.fg} /> {OWNER.name}
                  <span className="ml-auto text-[12px]" style={{ color: T.muted }}>
                    Owner
                  </span>
                </div>
              </SideGroup>
              <SideGroup title="Companies" n={1}>
                <div className="flex items-center gap-[8px] text-[13.5px]">
                  <Avatar l="M" size={22} bg="#FEF3C7" fg="#B45309" /> Meadowlane <Star className="size-[12px] fill-amber-400 text-amber-400" />
                </div>
              </SideGroup>
            </aside>

            {/* Centre: tabs */}
            <main className="relative min-w-0 flex-1 overflow-hidden">
              <div className="flex h-[52px] items-end gap-[28px] border-b bg-white px-[28px] text-[14px] font-medium" style={{ borderColor: T.line, color: T.muted }}>
                {(['Catch-up', 'About', 'Activities', 'Conversations'] as const).map((l) => (
                  <span key={l} data-t={`tab-${l.toLowerCase()}`} className="relative pb-[14px] transition-colors duration-300" style={s.tab === l ? { color: T.blue } : undefined}>
                    {l}
                    <span className="absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full transition-opacity duration-300" style={{ background: T.blue, opacity: s.tab === l ? 1 : 0 }} />
                  </span>
                ))}
              </div>

              {/* Activities */}
              <div className="absolute inset-x-0 top-[52px] bottom-0 px-[28px] pt-[20px] transition-opacity duration-300" style={{ opacity: s.tab === 'Activities' ? 1 : 0 }}>
                <div className="flex flex-wrap gap-[6px]">
                  {['All', 'Notes', 'Emails', 'SMS', 'WhatsApp', 'Calls', 'Tasks', 'Meetings', 'Payments', 'Deal changes', 'System'].map((f) => (
                    <span
                      key={f}
                      className="rounded-full border px-[11px] py-[5px] text-[12.5px] font-medium"
                      style={f === 'All' ? { background: T.blue, borderColor: 'transparent', color: '#fff' } : { borderColor: T.line, background: '#fff' }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <div className="mt-[12px] flex gap-[8px]">
                  <Input placeholder="Search activity" className="flex-1" left={<Search className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />} />
                  <Btn h={40}>
                    <CalendarDays className="size-[14px]" strokeWidth={1.8} /> Date range
                  </Btn>
                  <Btn h={40}>
                    <ChevronsDown className="size-[14px]" strokeWidth={1.8} /> Expand all
                  </Btn>
                </div>
                <div className="mt-[16px] flex flex-col gap-[10px]">
                  <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: s.logged ? '1fr' : '0fr' }}>
                    <div className="overflow-hidden">
                      <p className="mb-[8px] text-[12.5px] font-semibold">Today</p>
                      <Activity I={Flag} title="Priority changed: Medium → High" by={`${OWNER.name} · Deal changes`} time="Just now" style={{ ...rise(s.logged, 8), borderColor: s.logged ? T.blueHi : T.line }} />
                    </div>
                  </div>
                  <p className="text-[12.5px] font-semibold">Dec 18</p>
                  <Activity I={FileText} title="Proposal sent: E-commerce build v2" by={OWNER.name} time="03:40 PM" />
                  <p className="text-[12.5px] font-semibold">Dec 15</p>
                  <Activity I={ArrowRightLeft} title="Stage changed: Qualification → Proposal/Quotation" by={OWNER.name} time="11:12 AM" />
                  <p className="text-[12.5px] font-semibold">Dec 9</p>
                  <Activity I={Zap} title="Deal created" by="Alex Johnson" time="09:05 AM" />
                </div>
              </div>

              {/* About */}
              <div className="absolute inset-x-0 top-[52px] bottom-0 px-[28px] pt-[20px] transition-opacity duration-300" style={{ opacity: s.tab === 'About' ? 1 : 0 }}>
                <div className="rounded-[10px] border bg-white p-[18px]" style={{ borderColor: T.line }}>
                  <div className="flex items-center">
                    <p className="text-[14.5px] font-semibold">Description</p>
                    <Btn h={32} t="ai-write" pressed={s.aiPressed} className="ml-auto" style={{ color: T.blue, background: 'var(--app-pri-soft, #EAF1FE)', border: 'none' }}>
                      {s.writing && !s.desc ? <Spinner size={13} /> : <Sparkles className="size-[14px]" strokeWidth={1.8} />}
                      {s.writing && !s.desc ? 'Writing…' : 'Write with Taspi'}
                    </Btn>
                  </div>
                  <p className="mt-[12px] min-h-[88px] text-[14px] leading-[1.65]" style={{ color: s.desc ? T.text : T.faint }}>
                    {s.desc || 'Add a description so the whole team knows what this deal is about…'}
                    {typing && <Caret />}
                  </p>
                </div>
                <div className="mt-[14px] grid grid-cols-2 gap-[14px]">
                  <div className="rounded-[10px] border bg-white p-[18px]" style={{ borderColor: T.line }}>
                    <p className="text-[14.5px] font-semibold">Deal record</p>
                    <div className="mt-[8px]">
                      {[
                        ['Company', 'Meadowlane'],
                        ['Contact', 'Olivia Brooks'],
                        ['Value', '$9,800.00'],
                        ['Priority', p.label],
                        ['Stage', 'Proposal/Quotation'],
                      ].map(([k2, v]) => (
                        <div key={k2} className="flex h-[32px] items-center border-b text-[13px] last:border-b-0" style={{ borderColor: T.line }}>
                          <span className="w-[90px]" style={{ color: T.muted }}>
                            {k2}
                          </span>
                          {v}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[10px] border bg-white p-[18px]" style={{ borderColor: T.line }}>
                    <p className="flex items-center text-[14.5px] font-semibold">
                      Custom fields
                      <span className="ml-auto text-[12px] font-medium" style={{ color: T.blue }}>
                        Manage
                      </span>
                    </p>
                    <div className="mt-[8px]">
                      {[
                        ['Platform', 'Shopify'],
                        ['Products', '~120'],
                        ['Launch target', 'Mar 2027'],
                        ['Budget range', '$8k – $10k'],
                        ['Referral', 'Peak Advisory'],
                      ].map(([k2, v]) => (
                        <div key={k2} className="flex h-[32px] items-center border-b text-[13px] last:border-b-0" style={{ borderColor: T.line }}>
                          <span className="w-[110px]" style={{ color: T.muted }}>
                            {k2}
                          </span>
                          {v}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </main>

            {/* Right: contacts and companies */}
            <aside className="w-[290px] shrink-0 border-l bg-white" style={{ borderColor: T.line }}>
              <p className="px-[18px] pt-[18px] pb-[12px] text-[14.5px] font-semibold">Contacts & companies</p>
              <SideGroup title="Companies" n={1}>
                <div className="flex items-center gap-[8px] text-[13.5px]">
                  <Avatar l="M" size={22} bg="#FEF3C7" fg="#B45309" /> Meadowlane <Star className="size-[12px] fill-amber-400 text-amber-400" />
                </div>
              </SideGroup>
              <SideGroup title="Contacts" n={1}>
                <div className="flex items-start gap-[8px] text-[13.5px]">
                  <Avatar l="O" size={22} bg="#FCE7F3" fg="#BE185D" />
                  <div className="leading-tight">
                    <p className="flex items-center gap-[5px]">
                      Olivia Brooks <Star className="size-[12px] fill-amber-400 text-amber-400" />
                    </p>
                    <p className="mt-[4px] text-[12px]" style={{ color: T.muted }}>
                      olivia@meadowlane.com
                    </p>
                  </div>
                </div>
              </SideGroup>
              <div className="mx-[18px] mt-[8px] flex items-center gap-[8px] rounded-[8px] px-[12px] py-[10px] text-[12.5px]" style={{ background: T.amberSoft, color: '#92400E' }}>
                <TriangleAlert className="size-[14px]" strokeWidth={1.8} /> Proposal unopened for 2 days
              </div>
              <div className="mx-[18px] mt-[10px] flex items-center gap-[8px] rounded-[8px] px-[12px] py-[10px] text-[12.5px]" style={{ background: T.soft }}>
                <Trophy className="size-[14px]" style={{ color: T.blue }} strokeWidth={1.8} /> 3 won deals with this company
              </div>
            </aside>
          </div>
        </AppShell>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
