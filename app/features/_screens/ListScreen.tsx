'use client';

import { useRef, useState, type ReactNode } from 'react';
import { CalendarDays, CheckCircle2, ChevronDown, Columns3, FileText, Filter, MoreHorizontal, Plus, Search, Sparkles, X } from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { AppShell, Avatar, Btn, Chip, T, Toast, UTabs, type NavKey } from '../../(homepage)/_mockups/app/ui';

/*
 * A list page of the new app (Invoices, Quotations, Tickets, Forms, Documents, Profit…):
 * page title, optional tabs and "Quick summary" banner, toolbar with search, filters and the
 * primary action, then the table. The script fills the table, clicks the primary action,
 * drops the new record on top and walks its status forward.
 */

export type Cell =
  | string
  | { chip: string; bg: string; fg: string; dot?: string; caret?: boolean }
  | { who: string; bg: string; fg: string; sub?: string }
  | { progress: number }
  | { link: string; sub?: string }
  | { strong: string };

export type ListConfig = {
  crumbs: string[];
  active?: NavKey;
  title: string;
  sub?: string;
  count?: number;
  tabs?: string[];
  activeTab?: string;
  /** Green "Quick summary" banner with KPI tiles, as on Invoices and Quotations. */
  summary?: { label: string; value: string }[];
  /** KPI tiles above the table (Profit, Tickets). */
  kpis?: { label: string; value: string }[];
  search: string;
  tools?: string[];
  cta?: string;
  /** Taspi filter bar, as on Contacts. */
  taspi?: string;
  cols: { label: string; w: number; align?: 'right' }[];
  rows: Cell[][];
  /** Row added by the primary action. */
  added?: Cell[];
  /** Column whose value changes on the added row, and the values it walks through. */
  flow?: { col: number; steps: Cell[]; toast: string[] };
  /** Form the primary action opens; it is filled in before the row is added. */
  form?: ListForm;
};

export type ListForm = {
  title: string;
  fields: { label: string; value: string; type?: 'text' | 'select' | 'date'; half?: boolean }[];
  items?: { name: string; qty: number; price: string; amount: string }[];
  total?: string;
  submit: string;
};

const ROW_H = 46;

function CellView({ c }: { c: Cell }) {
  if (typeof c === 'string') return <span className="truncate" style={{ color: T.text }}>{c}</span>;
  if ('strong' in c) return <span className="truncate font-medium" style={{ color: T.ink }}>{c.strong}</span>;
  if ('link' in c)
    return (
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-medium" style={{ color: T.blue }}>{c.link}</span>
        {c.sub && <span className="block truncate text-[11.5px]" style={{ color: T.muted }}>{c.sub}</span>}
      </span>
    );
  if ('chip' in c)
    return (
      <Chip bg={c.bg} color={c.fg} dot={c.dot} className="transition-colors duration-300">
        {c.chip}
        {c.caret && <ChevronDown className="size-[11px]" strokeWidth={2} />}
      </Chip>
    );
  if ('who' in c)
    return (
      <span className="flex min-w-0 items-center gap-[8px]">
        <Avatar l={c.who[0]} size={24} bg={c.bg} fg={c.fg} />
        <span className="min-w-0 leading-tight">
          <span className="block truncate" style={{ color: T.ink }}>{c.who}</span>
          {c.sub && <span className="block truncate text-[11.5px]" style={{ color: T.muted }}>{c.sub}</span>}
        </span>
      </span>
    );
  return (
    <span className="flex w-full items-center gap-[8px]">
      <span className="h-[5px] flex-1 overflow-hidden rounded-full" style={{ background: T.soft }}>
        <span className="block h-full rounded-full transition-[width] duration-700" style={{ width: `${c.progress}%`, background: T.blue }} />
      </span>
      <span className="w-[32px] text-right text-[12px]" style={{ color: T.muted }}>{c.progress}%</span>
    </span>
  );
}

function Row({ cells, cols, style, flash }: { cells: Cell[]; cols: ListConfig['cols']; style?: React.CSSProperties; flash?: boolean }) {
  return (
    <div
      className="flex items-center border-b px-[16px] text-[13px] transition-[background-color] duration-700"
      style={{ height: ROW_H, borderColor: T.line, background: flash ? 'var(--app-pri-wash, #E9EEFB)' : '#fff', ...style }}
    >
      <span className="mr-[14px] size-[14px] shrink-0 rounded-[4px] border" style={{ borderColor: T.line }} />
      {cols.map((col, i) => (
        <span key={col.label} className="flex min-w-0 shrink-0 items-center pr-[12px]" style={{ width: col.w, justifyContent: col.align === 'right' ? 'flex-end' : undefined }}>
          <CellView c={cells[i]} />
        </span>
      ))}
      <MoreHorizontal className="ml-auto size-[15px] shrink-0" style={{ color: T.muted }} strokeWidth={1.8} />
    </div>
  );
}

function Tool({ children }: { children: ReactNode }) {
  return (
    <Btn kind="outline" h={34} className="text-[13px]">
      {children}
    </Btn>
  );
}

/** The primary action's form, drawn over the list while the script fills it in. */
function FormModal({ form, open, filled, active, typed, items, submitting }: { form: ListForm; open: boolean; filled: number; active: number; typed: string; items: number; submitting: boolean }) {
  return (
    <>
      <div className="absolute inset-0 z-20 transition-opacity duration-300" style={{ background: 'rgba(30,27,22,.28)', opacity: open ? 1 : 0, pointerEvents: 'none' }} />
      <div
        className="absolute top-[56px] left-1/2 z-20 w-[600px] rounded-[14px] bg-white"
        style={{ boxShadow: '0 24px 60px rgba(30,27,22,.25)', opacity: open ? 1 : 0, transform: `translateX(-50%) ${open ? 'scale(1)' : 'scale(.96)'}`, transition: 'opacity .3s ease, transform .3s ease', pointerEvents: 'none' }}
      >
        <div className="flex items-center gap-[10px] border-b px-[22px] py-[15px]" style={{ borderColor: T.line }}>
          <FileText className="size-[18px]" style={{ color: T.blue }} strokeWidth={1.8} />
          <span className="text-[17px] font-semibold">{form.title}</span>
          <X className="ml-auto size-[16px]" style={{ color: T.muted }} strokeWidth={1.8} />
        </div>
        <div className="grid grid-cols-2 gap-x-[14px] gap-y-[12px] px-[22px] pt-[16px]">
          {form.fields.map((f, i) => {
            const done = i < filled;
            const on = active === i;
            const picker = f.type === 'select' || f.type === 'date';
            const val = done ? f.value : on && !picker ? typed : '';
            return (
              <div key={f.label} className={f.half ? 'flex flex-col gap-[6px]' : 'col-span-2 flex flex-col gap-[6px]'}>
                <span className="text-[13px] font-medium">{f.label}</span>
                <div
                  data-t={`ff-${i}`}
                  className="flex h-[38px] items-center gap-[8px] rounded-[6px] border px-[11px] text-[13.5px] transition-[border-color,box-shadow] duration-200"
                  style={{ background: T.bg, borderColor: on ? T.blueHi : T.line, boxShadow: on ? '0 0 0 3px var(--app-pri-ring, rgba(37,99,235,.14))' : undefined }}
                >
                  {f.type === 'date' && <CalendarDays className="size-[14px] shrink-0" style={{ color: T.muted }} strokeWidth={1.8} />}
                  <span className="min-w-0 flex-1 truncate" style={{ color: val ? T.ink : T.faint }}>
                    {val || (f.type === 'select' ? 'Select…' : f.type === 'date' ? 'Pick a date' : 'Type here…')}
                    {on && !picker && <Caret />}
                  </span>
                  {f.type === 'select' && <ChevronDown className="size-[14px] shrink-0" style={{ color: T.muted }} strokeWidth={1.8} />}
                </div>
              </div>
            );
          })}
        </div>
        {form.items && (
          <div className="px-[22px] pt-[14px]">
            <div className="overflow-hidden rounded-[8px] border" style={{ borderColor: T.line }}>
              <div className="grid grid-cols-[1fr_50px_90px_100px] px-[12px] py-[8px] text-[11px] font-medium tracking-[.05em] uppercase" style={{ background: '#FCFBFA', color: T.muted }}>
                <span>Item</span>
                <span>Qty</span>
                <span>Price</span>
                <span className="text-right">Amount</span>
              </div>
              {form.items.map((it, i) => (
                <div key={it.name} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: i < items ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-[1fr_50px_90px_100px] border-t px-[12px] py-[8px] text-[13px]" style={{ borderColor: T.line, opacity: i < items ? 1 : 0, transition: 'opacity .4s ease' }}>
                      <span className="truncate">{it.name}</span>
                      <span>{it.qty}</span>
                      <span>{it.price}</span>
                      <span className="text-right font-medium">{it.amount}</span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex items-center border-t px-[12px] py-[8px] text-[13px]" style={{ borderColor: T.line }}>
                <span data-t="ff-add" className="flex items-center gap-[5px] font-medium" style={{ color: T.blue }}>
                  <Plus className="size-[13px]" strokeWidth={2} /> Add item
                </span>
                {form.total && (
                  <span className="ml-auto text-[13px]">
                    Total <b className="ml-[6px] text-[15px] font-semibold tabular-nums">{items >= form.items.length ? form.total : items ? form.items[0].amount : '$0.00'}</b>
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
        <div className="mt-[16px] flex justify-end gap-[8px] border-t px-[22px] py-[13px]" style={{ borderColor: T.line }}>
          <Btn h={36}>Cancel</Btn>
          <Btn t="ff-submit" kind="primary" h={36} pressed={submitting} style={{ minWidth: 150 }}>
            {submitting && <Spinner size={14} />} {form.submit}
          </Btn>
        </div>
      </div>
    </>
  );
}

export default function ListScreen({ cfg, w = 1200, h = 720 }: { cfg: ListConfig; w?: number; h?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const all = cfg.rows.length;
  const [shown, setShown] = useState(all);
  const [added, setAdded] = useState(Boolean(cfg.added));
  const [flash, setFlash] = useState(false);
  const [step, setStep] = useState(cfg.flow ? cfg.flow.steps.length - 1 : -1);
  const [pressed, setPressed] = useState(false);
  const [toast, setToast] = useState<string>();
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const [formOpen, setFormOpen] = useState(false);
  const [filled, setFilled] = useState(0);
  const [active, setActive] = useState(-1);
  const [typed, setTyped] = useState('');
  const [items, setItems] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useScript(
    ref,
    async (k) => {
      for (let i = 1; i <= all; i++) {
        setShown(i);
        await k.wait(90);
      }
      if (!cfg.added || !cfg.cta) {
        await k.wait(2600);
        return;
      }
      await k.wait(600);
      await clickOn(k, ref.current, setCur, 'cta', { travel: 800 });
      setPressed(true);
      await k.wait(180);
      setPressed(false);
      const form = cfg.form;
      if (form) {
        await k.wait(150);
        setFormOpen(true);
        await k.wait(600);
        for (let i = 0; i < form.fields.length; i++) {
          const f = form.fields[i];
          await clickOn(k, ref.current, setCur, `ff-${i}`, { travel: 420 });
          setActive(i);
          if (f.type === 'select' || f.type === 'date') await k.wait(380);
          else {
            setTyped('');
            await k.type(setTyped, f.value, 32);
          }
          setFilled(i + 1);
          setActive(-1);
          await k.wait(160);
        }
        for (let i = 0; i < (form.items?.length ?? 0); i++) {
          await clickOn(k, ref.current, setCur, 'ff-add', { travel: 420 });
          setItems(i + 1);
          await k.wait(500);
        }
        await clickOn(k, ref.current, setCur, 'ff-submit', { travel: 500 });
        setSubmitting(true);
        await k.wait(750);
        setSubmitting(false);
        setFormOpen(false);
      }
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(250);
      setAdded(true);
      setFlash(true);
      setToast(cfg.flow?.toast[0]);
      await k.wait(900);
      setFlash(false);
      if (cfg.flow) {
        for (let s = 1; s < cfg.flow.steps.length; s++) {
          await k.wait(1300);
          setStep(s);
          setToast(cfg.flow.toast[s]);
        }
      }
      await k.wait(1800);
      setToast(undefined);
      await k.wait(800);
    },
    {
      reset: () => {
        setShown(0);
        setAdded(false);
        setFlash(false);
        setStep(0);
        setPressed(false);
        setToast(undefined);
        setCur(CURSOR_HIDDEN);
        setFormOpen(false);
        setFilled(0);
        setActive(-1);
        setTyped('');
        setItems(0);
        setSubmitting(false);
      },
      finish: () => {
        setShown(all);
        setAdded(Boolean(cfg.added));
        setStep(cfg.flow ? cfg.flow.steps.length - 1 : -1);
        setFormOpen(false);
      },
    },
  );

  const addedCells = cfg.added && cfg.flow && step >= 0 ? cfg.added.map((c, i) => (i === cfg.flow!.col ? cfg.flow!.steps[step] : c)) : cfg.added;
  const top = 26;

  return (
    <div ref={ref} className="crm-theme">
      <ScaleFrame w={w} h={h}>
        <AppShell w={w} h={h} active={cfg.active} crumbs={cfg.crumbs}>
          <div className="absolute inset-0 px-[28px]" style={{ paddingTop: top }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="flex items-baseline gap-[8px] text-[22px] leading-none font-semibold">
                  {cfg.title}
                  {cfg.count != null && <span className="text-[13px] font-normal" style={{ color: T.muted }}>{cfg.count + (added && cfg.added ? 1 : 0)} total</span>}
                </p>
                {cfg.sub && <p className="mt-[8px] text-[13px]" style={{ color: T.muted }}>{cfg.sub}</p>}
              </div>
            </div>

            {cfg.tabs && <UTabs items={cfg.tabs.map((l) => ({ label: l }))} active={cfg.activeTab ?? cfg.tabs[0]} className="mt-[18px]" size={13.5} />}

            {cfg.summary && (
              <div className="mt-[16px] rounded-[8px] border px-[16px] py-[12px]" style={{ background: 'var(--app-pri-wash, #E9EEFB)', borderColor: 'var(--app-pri-soft, #EAF1FE)' }}>
                <div className="flex items-center gap-[8px] text-[13px] font-medium">
                  <Sparkles className="size-[14px]" style={{ color: T.blue }} strokeWidth={1.8} /> Quick summary
                  <ChevronDown className="size-[13px] rotate-180" strokeWidth={1.8} />
                  <X className="ml-auto size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
                </div>
                <div className="mt-[10px] grid grid-cols-4 gap-[10px]">
                  {cfg.summary.map((s) => (
                    <div key={s.label} className="rounded-[6px] bg-white px-[12px] py-[9px]">
                      <p className="text-[11px] tracking-[.04em] uppercase" style={{ color: T.muted }}>{s.label}</p>
                      <p className="mt-[3px] text-[17px] font-semibold">{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cfg.kpis && (
              <div className="mt-[18px] grid gap-[10px]" style={{ gridTemplateColumns: `repeat(${cfg.kpis.length}, minmax(0,1fr))` }}>
                {cfg.kpis.map((s) => (
                  <div key={s.label} className="rounded-[8px] border bg-white px-[14px] py-[11px]" style={{ borderColor: T.line }}>
                    <p className="text-[11px] tracking-[.04em] uppercase" style={{ color: T.muted }}>{s.label}</p>
                    <p className="mt-[4px] text-[18px] font-semibold">{s.value}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-[16px] flex items-center gap-[8px]">
              <div className="flex h-[34px] w-[230px] items-center gap-[8px] rounded-[6px] border bg-white px-[10px] text-[13px]" style={{ borderColor: T.line, color: T.muted }}>
                <Search className="size-[14px]" strokeWidth={1.8} /> {cfg.search}
              </div>
              {cfg.taspi && (
                <div className="flex h-[34px] flex-1 items-center gap-[8px] rounded-[6px] border px-[10px] text-[13px]" style={{ borderColor: 'var(--app-pri-soft, #EAF1FE)', background: 'var(--app-pri-wash, #E9EEFB)', color: T.muted }}>
                  <Sparkles className="size-[14px]" style={{ color: T.blue }} strokeWidth={1.8} /> {cfg.taspi}
                </div>
              )}
              <div className="ml-auto flex items-center gap-[8px]">
                <Tool>
                  <Filter className="size-[13px]" strokeWidth={1.8} /> Filter
                </Tool>
                {(cfg.tools ?? []).map((t) => (
                  <Tool key={t}>
                    {t === 'Columns' || t === 'Fields' ? <Columns3 className="size-[13px]" strokeWidth={1.8} /> : null}
                    {t}
                  </Tool>
                ))}
                {cfg.cta && (
                  <Btn kind="primary" h={34} t="cta" pressed={pressed} className="text-[13px]">
                    <Plus className="size-[14px]" strokeWidth={2} /> {cfg.cta}
                  </Btn>
                )}
              </div>
            </div>

            <div className="mt-[14px] overflow-hidden rounded-[8px] border bg-white" style={{ borderColor: T.line }}>
              <div className="flex h-[38px] items-center border-b px-[16px] text-[11px] font-medium tracking-[.05em] uppercase" style={{ borderColor: T.line, color: T.muted, background: '#FCFBFA' }}>
                <span className="mr-[14px] size-[14px] shrink-0 rounded-[4px] border" style={{ borderColor: T.line }} />
                {cfg.cols.map((c) => (
                  <span key={c.label} className="shrink-0 pr-[12px]" style={{ width: c.w, textAlign: c.align }}>
                    {c.label}
                  </span>
                ))}
                <span className="ml-auto">Actions</span>
              </div>
              <div className="grid transition-[grid-template-rows] duration-500 ease-out" style={{ gridTemplateRows: added && addedCells ? '1fr' : '0fr' }}>
                <div className="overflow-hidden">{addedCells && <Row cells={addedCells} cols={cfg.cols} flash={flash} />}</div>
              </div>
              {cfg.rows.map((r, i) => (
                <Row key={i} cells={r} cols={cfg.cols} style={{ opacity: i < shown ? 1 : 0, transform: i < shown ? 'none' : 'translateY(6px)', transition: 'opacity .4s ease, transform .4s ease, background-color .7s' }} />
              ))}
            </div>
          </div>
        </AppShell>
        {cfg.form && <FormModal form={cfg.form} open={formOpen} filled={filled} active={active} typed={typed} items={items} submitting={submitting} />}
        <Toast on={Boolean(toast)} className="right-[28px] bottom-[26px] z-30">
          <CheckCircle2 className="size-[17px]" style={{ color: T.blue }} strokeWidth={2} />
          {toast}
        </Toast>
        <Cursor state={cur} size={26} />
      </ScaleFrame>
    </div>
  );
}
