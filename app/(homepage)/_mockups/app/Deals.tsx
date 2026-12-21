'use client';

import { ArrowUpDown, Building2, CalendarDays, ChevronDown, Filter, Kanban, List, Mail, MoreHorizontal, Plus, Search, Sparkles, UserRound } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Avatar, Btn, T, UTabs } from './ui';
import { Handshake, ListTodo, BarChart3, Workflow, History } from 'lucide-react';

/* Deals (pipeline) board of the redesigned app. Cards sit at fixed heights so a card can be dragged between columns. */

export const STAGES = [
  { name: 'Prospecting', c: '#94A3B8' },
  { name: 'Qualification', c: '#EAB308' },
  { name: 'Proposal/Quotation', c: '#A8A29E' },
  { name: 'Negotiation/Review', c: '#3B82F6' },
  { name: 'Closed/Won', c: '#22C55E' },
  { name: 'Closed/Lost', c: '#EF4444' },
];

export type Deal = { id: string; title: string; who: string; person?: boolean; amount: number; due?: string; mail?: boolean; owner: { l: string; bg: string; fg: string } };

export const DEALS: Deal[] = [
  { id: 'brand', title: 'Brand strategy workshop', who: 'Brightpath · Liam Carter', amount: 3500, due: 'Due in 3d', owner: { l: 'R', bg: '#DBF7E8', fg: '#15803D' } },
  { id: 'seo', title: 'SEO retainer', who: 'Fieldstone · Irene Kovac', amount: 7200, owner: { l: 'E', bg: '#EDE7FE', fg: '#6D28D9' } },
  { id: 'web', title: 'Website redesign', who: 'Maya Collins', person: true, amount: 12000, mail: true, owner: { l: 'N', bg: '#E0EBFF', fg: '#1D4ED8' } },
  { id: 'app', title: 'Mobile app MVP', who: 'Orbit Systems · Kai Anderson', amount: 18500, owner: { l: 'R', bg: '#DBF7E8', fg: '#15803D' } },
  { id: 'shop', title: 'E-commerce build', who: 'Meadowlane · Olivia Brooks', amount: 9800, mail: true, owner: { l: 'E', bg: '#EDE7FE', fg: '#6D28D9' } },
  { id: 'care', title: 'Annual support plan', who: 'Peak Advisory · Lina Haddad', amount: 6000, owner: { l: 'N', bg: '#E0EBFF', fg: '#1D4ED8' } },
  { id: 'land', title: 'Landing page sprint', who: 'Juniper Works · Tara Mitchell', amount: 2400, owner: { l: 'R', bg: '#DBF7E8', fg: '#15803D' } },
];

/** Stage index per deal, in the order the cards are listed. */
export const START: Record<string, number> = { brand: 0, seo: 0, web: 1, app: 1, shop: 2, care: 3, land: 4 };

export const COL_W = 252;
export const COL_GAP = 12;
export const CARD_H = 104;
export const CARD_GAP = 8;
export const COL_HEAD = 76; // column header height before the first card

const money = (n: number) => '$' + n.toLocaleString('en-US');

export function DealCard({ d, style, lifted }: { d: Deal; style?: CSSProperties; lifted?: boolean }) {
  return (
    <div
      data-t={`deal-${d.id}`}
      className="flex flex-col rounded-[8px] px-[12px] pt-[10px] pb-[10px]"
      style={{
        height: CARD_H,
        background: '#FBFAF8',
        boxShadow: lifted ? '0 14px 30px rgba(30,27,22,.18), 0 2px 6px rgba(0,0,0,.08)' : '0 1px 2px rgba(0,0,0,.06)',
        transform: lifted ? 'rotate(2.2deg) scale(1.03)' : undefined,
        transition: 'box-shadow .25s ease, transform .25s ease',
        ...style,
      }}
    >
      <p className="truncate text-[14px] font-medium">{d.title}</p>
      <p className="mt-[4px] flex items-center gap-[6px] truncate text-[12.5px]" style={{ color: T.muted }}>
        {d.person ? <UserRound className="size-[12px] shrink-0" strokeWidth={1.8} /> : <Building2 className="size-[12px] shrink-0" strokeWidth={1.8} />}
        <span className="truncate">{d.who}</span>
      </p>
      <div className="mt-auto flex items-center gap-[8px]">
        <Avatar l={d.owner.l} size={22} bg={d.owner.bg} fg={d.owner.fg} />
        <span className="text-[13.5px] font-semibold">{money(d.amount)}</span>
        {d.due && (
          <span className="flex items-center gap-[4px] rounded-[5px] px-[6px] py-[2px] text-[11px] font-medium" style={{ color: '#B45309', background: T.amberSoft }}>
            <CalendarDays className="size-[11px]" strokeWidth={1.8} /> {d.due}
          </span>
        )}
        {d.mail && (
          <span className="relative ml-auto" style={{ color: T.muted }}>
            <Mail className="size-[14px]" strokeWidth={1.7} />
            <span className="absolute -top-[5px] -right-[6px] flex size-[11px] items-center justify-center rounded-full text-[7.5px] font-bold text-white" style={{ background: '#EF4444' }}>
              1
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * The board columns. `place` maps deal id to stage; `hide` leaves a dashed slot where the
 * dragged card was; `highlight` tints the column the card is being dropped on.
 */
export function Board({ place, hide, highlight, cols = 6, from = 0, height, deals = DEALS }: { place: Record<string, number>; hide?: string; highlight?: number; cols?: number; from?: number; height: number; deals?: Deal[] }) {
  return (
    <div className="flex" style={{ gap: COL_GAP }}>
      {STAGES.map((s, i) => {
        if (i < from || i >= from + cols) return null;
        const list = deals.filter((d) => place[d.id] === i);
        const total = list.reduce((a, d) => a + d.amount, 0);
        const on = highlight === i;
        return (
          <div
            key={s.name}
            data-t={`col-${i}`}
            className="relative flex shrink-0 flex-col rounded-[8px] px-[8px] pt-[12px] transition-[background,box-shadow] duration-300"
            style={{ width: COL_W, height, background: on ? 'var(--app-pri-wash, #E9EEFB)' : T.soft, boxShadow: on ? `inset 0 0 0 1.5px ${T.blueHi}` : undefined }}
          >
            <div className="px-[4px]">
              <p className="flex items-center gap-[7px] text-[13.5px] font-semibold">
                <span className="size-[6px] rounded-full" style={{ background: s.c }} />
                <span className="truncate">{s.name}</span>
                <span className="font-normal" style={{ color: T.muted }}>
                  {list.length}
                </span>
              </p>
              <p className="mt-[5px] text-[12px]" style={{ color: T.muted }}>
                <span className="font-medium" style={{ color: T.ink }}>
                  {money(total)}
                </span>{' '}
                · 50% · {money(total / 2)}
              </p>
              <div className="mt-[8px] h-[3px] rounded-full" style={{ background: '#E2E0DA' }}>
                <div className="h-full rounded-full transition-[width] duration-500" style={{ width: list.length ? '50%' : '22%', background: s.c }} />
              </div>
            </div>
            <div className="mt-[10px] mb-[10px] h-px" style={{ background: '#E2E0DA' }} />
            <div className="flex flex-col" style={{ gap: CARD_GAP }}>
              {list.map((d) =>
                d.id === hide ? (
                  <div key={d.id} data-t={`deal-${d.id}`} className="rounded-[8px] border-[1.5px] border-dashed" style={{ height: CARD_H, borderColor: '#D3D0C9' }} />
                ) : (
                  <DealCard key={d.id} d={d} />
                ),
              )}
              {list.length === 0 && (
                <div className="flex h-[44px] items-center justify-center rounded-[8px] border border-dashed text-[12.5px]" style={{ borderColor: '#D3D0C9', color: T.muted }}>
                  No deals in this stage
                </div>
              )}
            </div>
            <p className="absolute bottom-[12px] left-[14px] flex items-center gap-[6px] text-[12.5px]" style={{ color: T.muted }}>
              <Plus className="size-[13px]" strokeWidth={1.8} /> Add deal
            </p>
          </div>
        );
      })}
    </div>
  );
}

/** Page header, tabs and toolbar above the board. */
export function DealsHeader({ toolbar = true, open = '$58,900', addPressed }: { toolbar?: boolean; open?: string; addPressed?: boolean }) {
  return (
    <div>
      <div className="flex items-start justify-between">
        <div>
          <p className="flex items-center gap-[6px] text-[20px] font-semibold">
            Opportunity <ChevronDown className="size-[16px]" style={{ color: T.muted }} strokeWidth={2} />
          </p>
          <p className="mt-[4px] text-[12.5px]" style={{ color: T.muted }}>
            <b style={{ color: T.ink, fontWeight: 600 }}>{open}</b> open · <b style={{ color: T.ink, fontWeight: 600 }}>$29,450</b> weighted · <b style={{ color: T.ink, fontWeight: 600 }}>$2,400</b> won this month
          </p>
        </div>
        <Btn kind="primary" t="deals-add" pressed={addPressed}>
          <Plus className="size-[15px]" strokeWidth={2} /> Add deal
        </Btn>
      </div>
      {toolbar && (
        <>
          <UTabs
            className="mt-[14px]"
            active="Deals"
            items={[
              { label: 'Deals', I: Handshake },
              { label: 'Tasks', I: ListTodo },
              { label: 'Forecast', I: BarChart3 },
              { label: 'Pipelines', I: Workflow },
              { label: 'Bulk actions', I: History },
            ]}
          />
          <div className="mt-[14px] flex items-center gap-[8px]">
            <span className="flex h-[34px] items-center rounded-[7px] p-[3px]" style={{ background: T.soft }}>
              <span className="flex h-full items-center gap-[5px] rounded-[5px] bg-white px-[10px] text-[13px] font-medium shadow-[0_1px_2px_rgba(0,0,0,.06)]">
                <Kanban className="size-[13px]" strokeWidth={1.8} /> Board
              </span>
              <span className="flex h-full items-center gap-[5px] px-[10px] text-[13px]" style={{ color: T.muted }}>
                <List className="size-[13px]" strokeWidth={1.8} /> List
              </span>
            </span>
            <Btn h={34} style={{ paddingInline: 10 }}>
              All deals <ChevronDown className="size-[13px]" strokeWidth={1.8} />
            </Btn>
            <Btn h={34} style={{ paddingInline: 10 }}>
              <UserRound className="size-[13px]" strokeWidth={1.8} /> My deals
            </Btn>
            <span className="flex h-[34px] w-[200px] items-center gap-[7px] rounded-[6px] border bg-white px-[10px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
              <Search className="size-[14px]" strokeWidth={1.8} /> Search deals
              <span className="ml-auto rounded-[4px] border px-[4px] text-[10px]" style={{ borderColor: T.line }}>
                /
              </span>
            </span>
            <Btn h={34} style={{ paddingInline: 10 }}>
              <Filter className="size-[13px]" strokeWidth={1.8} /> Filter
            </Btn>
            <Btn h={34} style={{ paddingInline: 10 }}>
              <ArrowUpDown className="size-[13px]" strokeWidth={1.8} /> Sort: <b className="font-medium">Board order</b>
            </Btn>
            <Btn h={34} className="ml-auto" style={{ paddingInline: 10 }}>
              <Sparkles className="size-[13px]" style={{ color: T.blue }} strokeWidth={1.8} /> Do with Taspi
            </Btn>
            <Btn h={34} style={{ paddingInline: 8 }}>
              <MoreHorizontal className="size-[15px]" strokeWidth={1.8} />
            </Btn>
          </div>
        </>
      )}
    </div>
  );
}
