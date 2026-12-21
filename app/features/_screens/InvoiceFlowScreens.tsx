'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  CreditCard,
  Download,
  Eye,
  Globe,
  Landmark,
  Link2,
  Lock,
  Mail,
  MoreHorizontal,
  Palette,
  Printer,
  Repeat,
  Send,
  Sparkles,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, Spinner, clickOn, useScript, type CursorState } from '../../(homepage)/_mockups/kit';
import { AppRoot, AppShell, Avatar, Btn, T, Toast, WorkspaceMark, rise } from '../../(homepage)/_mockups/app/ui';
import { ITEMS } from '../../(homepage)/_mockups/app/Invoice';

/*
 * The five invoice screens of the invoicing page, one per step of "How Invoices Works": publish
 * and send, the branded email, partial and recurring payments, the client's choice of gateway,
 * and the template picker. Each is a page of the live app worked by a cursor.
 */

const W = 1440;
const H = 804;

/* ── Shared bits ── */

type Cur = 'USD' | 'EUR' | 'GBP';
const SYM: Record<Cur, string> = { USD: '$', EUR: '€', GBP: '£' };
const money = (n: number, c: Cur = 'USD') => SYM[c] + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const TOTAL = ITEMS.reduce((a, i) => a + i.price * i.qty, 0);
const INDIGO = '#515CEC';
const LINK = 'brightline.taskip.net/i/INV-1048-7f3a';

const TEMPLATES = ['Classic', 'Modern', 'Minimal', 'Bold', 'Elegant', 'Compact', 'Studio'];
const PAPER_W = 600;
const PAPER_H = 776;

/** One invoice page in one of the seven templates, drawn 600 x 776 (scale it with Fit). */
function Paper({ tpl = 0, color = INDIGO, cur = 'USD', stamp, extra, badge }: { tpl?: number; color?: string; cur?: Cur; stamp?: boolean; extra?: ReactNode; badge?: ReactNode }) {
  const band = tpl === 0;
  const tableHead: CSSProperties = tpl === 5 ? { background: color, color: '#fff' } : tpl === 4 ? { borderBottom: `2px solid ${color}` } : { background: T.soft };
  const totalRow: CSSProperties = tpl === 3 || tpl === 5 ? { background: color, color: '#fff' } : { background: T.soft };
  const parties = (light: boolean) => (
    <div className={`grid grid-cols-2 gap-[24px] text-[12.5px] leading-[1.5] ${tpl === 4 ? 'text-center' : ''}`}>
      {[
        ['Bill From', 'Brightline Studio', 'hello@brightline.studio'],
        ['Bill To', 'Meadowlane Wellness', 'olivia@meadowlane.co'],
      ].map(([k, n, m]) => (
        <div key={k}>
          <p style={{ color: light ? 'rgba(255,255,255,.72)' : T.muted }}>{k}</p>
          <p className="text-[13.5px] font-semibold" style={{ color: light ? '#fff' : T.ink }}>
            {n}
          </p>
          <p style={{ color: light ? 'rgba(255,255,255,.72)' : T.muted }}>{m}</p>
        </div>
      ))}
    </div>
  );

  let header: ReactNode;
  if (tpl === 0)
    header = (
      <div className="px-[28px] pt-[22px] pb-[20px] text-white transition-colors duration-500" style={{ background: color }}>
        <div className="flex items-center justify-between border-b border-white/25 pb-[14px]">
          <span className="text-[28px] font-bold">Invoice</span>
          <span className="flex size-[52px] items-center justify-center bg-white">
            <WorkspaceMark size={40} />
          </span>
        </div>
        <div className="mt-[14px]">{parties(true)}</div>
      </div>
    );
  else if (tpl === 1)
    header = (
      <div className="px-[34px] pt-[30px] pb-[18px]">
        <div className="flex items-center justify-between">
          <span className="text-[22px] font-bold tracking-[.18em]" style={{ color }}>
            INVOICE
          </span>
          <WorkspaceMark size={44} />
        </div>
        <div className="mt-[20px]">{parties(false)}</div>
      </div>
    );
  else if (tpl === 2)
    header = (
      <div className="px-[34px] pt-[34px] pb-[18px]">
        <div className="flex items-end justify-between border-b-2 pb-[14px]" style={{ borderColor: color }}>
          <span className="text-[38px] leading-none font-light tracking-[-.02em]">Invoice</span>
          <span className="text-[12.5px]" style={{ color: T.muted }}>
            Brightline Studio
          </span>
        </div>
        <div className="mt-[18px]">{parties(false)}</div>
      </div>
    );
  else if (tpl === 3)
    header = (
      <div className="flex">
        <div className="flex-1 px-[30px] pt-[30px] pb-[18px]">
          <WorkspaceMark size={40} />
          <p className="mt-[12px] text-[30px] leading-none font-extrabold">INVOICE</p>
          <div className="mt-[18px]">{parties(false)}</div>
        </div>
        <div className="flex w-[190px] flex-col justify-end px-[22px] pb-[22px] text-white" style={{ background: color }}>
          <p className="text-[12px] text-white/75">Amount due</p>
          <p className="text-[24px] font-bold tabular-nums">{money(TOTAL, cur)}</p>
          <p className="text-[12px] text-white/75">Due 29 Dec 2026</p>
        </div>
      </div>
    );
  else if (tpl === 4)
    header = (
      <div className="px-[34px] pt-[30px] pb-[16px] text-center">
        <div className="flex justify-center">
          <WorkspaceMark size={40} />
        </div>
        <div className="mt-[12px] flex items-center gap-[14px]">
          <span className="h-px flex-1" style={{ background: color }} />
          <span className="text-[30px] italic" style={{ fontFamily: 'Georgia, serif' }}>
            Invoice
          </span>
          <span className="h-px flex-1" style={{ background: color }} />
        </div>
        <div className="mt-[16px]">{parties(false)}</div>
      </div>
    );
  else if (tpl === 5)
    header = (
      <div className="px-[28px] pt-[24px] pb-[14px]">
        <div className="flex items-center gap-[10px]">
          <WorkspaceMark size={32} />
          <span className="text-[15px] font-semibold">Brightline Studio</span>
          <span className="ml-auto text-[15px] font-bold" style={{ color }}>
            INVOICE #INV-1048
          </span>
        </div>
        <div className="mt-[16px]">{parties(false)}</div>
      </div>
    );
  else
    header = (
      <div className="px-[30px] pt-[28px] pb-[18px]" style={{ background: color + '17' }}>
        <div className="flex items-center justify-between">
          <span className="text-[30px] font-semibold" style={{ color }}>
            Invoice
          </span>
          <span className="flex size-[50px] items-center justify-center rounded-full bg-white">
            <WorkspaceMark size={34} />
          </span>
        </div>
        <div className="mt-[16px]">{parties(false)}</div>
      </div>
    );

  return (
    <div className="relative overflow-hidden" style={{ width: PAPER_W, height: PAPER_H, background: '#FBFAF8', boxShadow: '0 1px 3px rgba(0,0,0,.08), 0 8px 24px rgba(30,27,22,.06)' }}>
      {tpl === 1 && <span className="absolute inset-y-0 left-0 w-[10px]" style={{ background: color }} />}
      {header}
      {badge && <div className="absolute top-[18px] right-[96px]">{badge}</div>}

      <div className={band ? 'px-[28px] pt-[16px]' : 'px-[34px] pt-[6px]'}>
        {tpl !== 5 && (
          <div className="flex gap-[30px] border-b pb-[12px] text-[12.5px]" style={{ borderColor: T.line }}>
            {[
              ['Invoice', 'INV-1048'],
              ['Issue Date', '15 Dec 2026'],
              ['Due Date', '29 Dec 2026'],
            ].map(([k, v]) => (
              <span key={k}>
                <b className="font-medium">{k}</b> <span className="ml-[5px]" style={{ color: T.muted }}>{v}</span>
              </span>
            ))}
          </div>
        )}

        <div className="mt-[14px] overflow-hidden rounded-[2px]" style={{ border: tpl === 2 || tpl === 4 ? undefined : `1px solid ${T.line}` }}>
          <div className="grid grid-cols-[1fr_44px_86px_104px] text-[12px] font-medium" style={tableHead}>
            {['Item(s)', 'Qty.', 'Price', 'Amount'].map((h, i) => (
              <span key={h} className="px-[10px] py-[9px]" style={{ textAlign: i === 3 ? 'right' : 'left' }}>
                {h}
              </span>
            ))}
          </div>
          {ITEMS.map((it) => (
            <div key={it.name} className="grid grid-cols-[1fr_44px_86px_104px] items-center border-t text-[12.5px]" style={{ borderColor: T.line }}>
              <span className="min-w-0 px-[10px] py-[8px]">
                <span className="block truncate">{it.name}</span>
                <span className="block truncate text-[11px]" style={{ color: T.faint }}>
                  {it.desc}
                </span>
              </span>
              <span className="px-[10px]">{it.qty}</span>
              <span className="px-[10px] tabular-nums">{money(it.price, cur)}</span>
              <span className="px-[10px] text-right font-medium tabular-nums">{money(it.price * it.qty, cur)}</span>
            </div>
          ))}
        </div>

        <div className="mt-[10px] ml-auto w-[250px] text-[13px]">
          <p className="flex justify-between px-[12px] py-[5px]">
            <span style={{ color: T.text }}>Subtotal</span>
            <b className="font-semibold tabular-nums">{money(TOTAL, cur)}</b>
          </p>
          <p className="flex justify-between px-[12px] py-[5px]">
            <span style={{ color: T.text }}>Total Tax</span>
            <b className="font-semibold tabular-nums">{money(0, cur)}</b>
          </p>
          <p className="mt-[4px] flex justify-between rounded-[2px] px-[12px] py-[9px] transition-colors duration-500" style={totalRow}>
            <span className="font-medium">Total</span>
            <b className="text-[14.5px] font-bold tabular-nums">{money(TOTAL, cur)}</b>
          </p>
        </div>
        {extra}
      </div>

      <div
        className="absolute inset-x-0 bottom-0 flex items-center justify-between px-[30px] py-[14px] text-[11.5px]"
        style={tpl === 6 ? { background: color, color: '#fff' } : { color: T.muted, borderTop: `1px solid ${T.line}` }}
      >
        <span>Thank you for your business</span>
        <span>brightline.studio</span>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute flex items-center justify-center rounded-[10px] border-[5px] px-[16px] text-[46px] font-black tracking-[.04em]"
        style={{
          left: 230,
          top: 470,
          color: 'rgba(34,154,84,.82)',
          borderColor: 'rgba(34,154,84,.82)',
          transform: stamp ? 'rotate(-14deg) scale(1)' : 'rotate(-14deg) scale(2.2)',
          opacity: stamp ? 1 : 0,
          transition: 'transform .35s cubic-bezier(.5,1.6,.6,1), opacity .2s ease',
          mixBlendMode: 'multiply',
        }}
      >
        PAID
      </div>
    </div>
  );
}

/** Draws a 600 x 776 Paper at scale `s`. */
function Fit({ s, children, style }: { s: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="relative shrink-0" style={{ width: PAPER_W * s, height: PAPER_H * s, ...style }}>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: PAPER_W, height: PAPER_H, transform: `scale(${s})` }}>
        {children}
      </div>
    </div>
  );
}

function Expand({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

function Toggle({ on, t }: { on: boolean; t?: string }) {
  return (
    <span data-t={t} className="h-[20px] w-[36px] shrink-0 rounded-full p-[2px] transition-colors duration-300" style={{ background: on ? T.blueHi : '#D9D6CF' }}>
      <span className="block size-[16px] rounded-full bg-white shadow-sm transition-transform duration-300" style={{ transform: on ? 'translateX(16px)' : 'none' }} />
    </span>
  );
}

function Radio({ on, label, t }: { on: boolean; label: string; t?: string }) {
  return (
    <span data-t={t} className="flex h-[38px] flex-1 items-center gap-[8px] rounded-[6px] border px-[10px] text-[13px] transition-colors duration-300" style={{ borderColor: on ? T.blueHi : T.line, background: on ? T.blueSoft : '#fff' }}>
      <span className="flex size-[15px] items-center justify-center rounded-full border-[1.5px]" style={{ borderColor: on ? T.blueHi : '#BDB9B2' }}>
        <span className="size-[7px] rounded-full transition-transform duration-300" style={{ background: T.blueHi, transform: on ? 'scale(1)' : 'scale(0)' }} />
      </span>
      {label}
    </span>
  );
}

function Seg({ items, value }: { items: { k: string; t?: string }[]; value?: string }) {
  return (
    <div className="flex rounded-[7px] p-[3px]" style={{ background: T.soft }}>
      {items.map((it) => (
        <span
          key={it.k}
          data-t={it.t}
          className="flex h-[30px] flex-1 items-center justify-center rounded-[5px] text-[12.5px] font-medium transition-[background,color,box-shadow] duration-300"
          style={value === it.k ? { background: '#fff', color: T.blue, boxShadow: '0 1px 2px rgba(0,0,0,.1)' } : { color: T.muted }}
        >
          {it.k}
        </span>
      ))}
    </div>
  );
}

function Card({ title, icon, right, children, className, style }: { title: string; icon?: ReactNode; right?: ReactNode; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`rounded-[10px] border bg-white p-[16px] ${className ?? ''}`} style={{ borderColor: T.line, ...style }}>
      <div className="flex items-center gap-[8px] border-b pb-[11px] text-[14px] font-semibold" style={{ borderColor: T.line }}>
        {icon}
        {title}
        {right && <span className="ml-auto text-[12px] font-normal" style={{ color: T.muted }}>{right}</span>}
      </div>
      {children}
    </div>
  );
}

function IconBtn({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-[36px] items-center justify-center rounded-[6px] border bg-white" style={{ borderColor: T.line, color: T.text }}>
      {children}
    </span>
  );
}

const STATUS = {
  Draft: { bg: T.soft, fg: T.text },
  Published: { bg: T.blueSoft, fg: T.blue },
  Sent: { bg: '#E3ECFD', fg: '#1D4ED8' },
  Paid: { bg: '#DCF5E5', fg: '#15803D' },
};

/** Page toolbar: title, status chip and the actions on the right. */
function Bar({ title, status, children }: { title: string; status?: keyof typeof STATUS; children?: ReactNode }) {
  return (
    <div className="flex items-center gap-[12px] border-b pb-[14px]" style={{ borderColor: T.line }}>
      <span className="text-[20px] font-semibold">{title}</span>
      {status && (
        <span className="rounded-[6px] px-[9px] py-[4px] text-[12.5px] font-medium transition-[background,color] duration-500" style={{ background: STATUS[status].bg, color: STATUS[status].fg }}>
          {status}
        </span>
      )}
      <span className="ml-auto flex items-center gap-[8px]">{children}</span>
    </div>
  );
}

function Feed({ items }: { items: { on: boolean; I: typeof Send; c: string; t: string; d: string }[] }) {
  return (
    <div className="mt-[12px] flex flex-col gap-[10px]">
      {items.map((f) => (
        <Expand key={f.t} on={f.on}>
          <div className="flex gap-[10px]" style={rise(f.on, 6)}>
            <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full" style={{ background: f.c === T.muted ? T.soft : f.c, color: f.c === T.muted ? T.muted : '#fff' }}>
              <f.I className="size-[12px]" strokeWidth={2.2} />
            </span>
            <div className="text-[12.5px] leading-[1.35]">
              <p className="font-medium">{f.t}</p>
              <p className="text-[11.5px]" style={{ color: T.muted }}>
                {f.d}
              </p>
            </div>
          </div>
        </Expand>
      ))}
    </div>
  );
}

function useCursor() {
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  return [cur, setCur] as const;
}

/* ── 1. Publish & send ── */

type PubState = { publishing: boolean; published: boolean; copied: boolean; sending: boolean; sent: boolean; client: boolean; viewed: boolean; toast: boolean };
const PUB_START: PubState = { publishing: false, published: false, copied: false, sending: false, sent: false, client: false, viewed: false, toast: false };
const PUB_DONE: PubState = { ...PUB_START, published: true, sent: true, viewed: true };

/** A draft invoice is published to its own link, the link is copied, and it goes to the client in one click. */
export function InvoicePublishScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<PubState>(PUB_DONE);
  const [cur, setCur] = useCursor();
  const set = (p: Partial<PubState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'publish');
      set({ publishing: true });
      await k.wait(800);
      set({ publishing: false, published: true });
      await k.wait(900);
      await clickOn(k, root, setCur, 'copy');
      set({ copied: true });
      await k.wait(1000);
      await clickOn(k, root, setCur, 'send');
      set({ sending: true });
      await k.wait(850);
      set({ sending: false, sent: true, toast: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(700);
      set({ client: true });
      await k.wait(1300);
      set({ viewed: true });
      await k.wait(2800);
    },
    {
      reset: () => {
        setS(PUB_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(PUB_DONE),
      loopDelay: 400,
    },
  );

  const status = s.sent ? 'Sent' : s.published ? 'Published' : 'Draft';

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={['Invoices', 'INV-1048']}>
          <div className="px-[24px] pt-[16px]">
            <Bar title="Invoice INV-1048" status={status}>
              <IconBtn>
                <Printer className="size-[15px]" strokeWidth={1.8} />
              </IconBtn>
              <Btn>
                <Download className="size-[14px]" strokeWidth={1.8} /> Download
              </Btn>
              <Btn t="publish" kind={s.published ? 'soft' : 'primary'} pressed={s.publishing} style={{ minWidth: 128 }}>
                {s.publishing ? <Spinner size={14} /> : s.published ? <Check className="size-[14px]" strokeWidth={2.2} /> : <Globe className="size-[14px]" strokeWidth={1.9} />}
                {s.published ? 'Published' : 'Publish'}
              </Btn>
              <IconBtn>
                <MoreHorizontal className="size-[15px]" strokeWidth={1.8} />
              </IconBtn>
            </Bar>
            <div className="mt-[16px] flex justify-center gap-[36px]">
              <Fit s={0.81}>
                <Paper />
              </Fit>
              <div className="flex w-[420px] shrink-0 flex-col gap-[14px]">
                <Card title="Public link" icon={<Link2 className="size-[16px]" style={{ color: T.blue }} strokeWidth={2} />} right="Secure, unique URL">
                  <div className="mt-[12px]">
                    <Expand on={!s.published}>
                      <div className="flex items-center gap-[10px] rounded-[8px] border border-dashed px-[12px] py-[12px] text-[13px]" style={{ borderColor: '#CFCBC4', color: T.muted }}>
                        <Lock className="size-[15px]" strokeWidth={1.8} /> Publish the invoice to create its secure link
                      </div>
                    </Expand>
                    <Expand on={s.published}>
                      <div className="flex items-center gap-[8px]" style={rise(s.published, 6)}>
                        <div className="flex h-[40px] min-w-0 flex-1 items-center gap-[8px] rounded-[6px] border px-[10px] text-[13px]" style={{ borderColor: s.copied ? T.blueHi : T.line, background: T.bg }}>
                          <Globe className="size-[14px] shrink-0" style={{ color: T.muted }} strokeWidth={1.8} />
                          <span className="truncate">{LINK}</span>
                        </div>
                        <Btn t="copy" kind={s.copied ? 'soft' : 'outline'} h={40} style={{ minWidth: 96 }}>
                          {s.copied ? <Check className="size-[14px]" style={{ color: T.green }} strokeWidth={2.4} /> : <Copy className="size-[14px]" strokeWidth={1.8} />}
                          {s.copied ? 'Copied' : 'Copy'}
                        </Btn>
                      </div>
                    </Expand>
                  </div>
                  <p className="mt-[16px] text-[12.5px] font-medium" style={{ color: T.muted }}>
                    SEND TO CLIENT
                  </p>
                  <div className="mt-[8px] flex items-center gap-[10px] rounded-[8px] border px-[12px] py-[10px]" style={{ borderColor: T.line }}>
                    <Avatar l="O" size={32} bg="#FCE7F3" fg="#BE185D" />
                    <div className="min-w-0 flex-1 text-[13px] leading-[1.3]">
                      <p className="font-medium">Olivia Brooks</p>
                      <p className="text-[12px]" style={{ color: T.muted }}>
                        olivia@meadowlane.co
                      </p>
                    </div>
                    <Btn t="send" kind={s.sent ? 'soft' : 'primary'} pressed={s.sending} style={{ minWidth: 92, opacity: s.published ? 1 : 0.45, transition: 'opacity .3s' }}>
                      {s.sending ? <Spinner size={13} /> : s.sent ? <Check className="size-[14px]" strokeWidth={2.2} /> : <Send className="size-[13px]" strokeWidth={2} />}
                      {s.sent ? 'Sent' : 'Send'}
                    </Btn>
                  </div>
                  <div className="mt-[14px] flex flex-col gap-[8px] text-[12.5px]" style={{ color: T.text }}>
                    {['Clients open, review and pay from the link', 'No login needed to view or pay', 'No PDF attachments, no back-and-forth'].map((l) => (
                      <p key={l} className="flex items-center gap-[8px]">
                        <span className="flex size-[16px] items-center justify-center rounded-full" style={{ background: T.blueSoft, color: T.blue }}>
                          <Check className="size-[10px]" strokeWidth={3} />
                        </span>
                        {l}
                      </p>
                    ))}
                  </div>
                </Card>
                <Card title="Activity">
                  <Feed
                    items={[
                      { on: s.viewed, I: Eye, c: T.blueHi, t: 'Viewed by Olivia Brooks', d: 'Opened the public link · just now' },
                      { on: s.sent, I: Send, c: T.blueHi, t: 'Sent to olivia@meadowlane.co', d: 'One click · just now' },
                      { on: s.published, I: Globe, c: T.green, t: 'Published to a public link', d: 'Just now' },
                      { on: true, I: CheckCircle2, c: T.muted, t: 'Invoice INV-1048 created', d: 'Today, 9:12 AM' },
                    ]}
                  />
                </Card>
              </div>
            </div>
          </div>
        </AppShell>

        {/* The client's browser, opening the link */}
        <div className="absolute bottom-[30px] left-[118px] w-[430px] overflow-hidden rounded-[12px] border bg-white" style={{ borderColor: T.line, boxShadow: '0 24px 60px rgba(30,27,22,.26)', ...rise(s.client, 24, 450) }}>
          <div className="flex items-center gap-[10px] px-[12px] py-[9px]" style={{ background: T.side }}>
            <span className="flex gap-[5px]">
              {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
                <span key={c} className="size-[9px] rounded-full" style={{ background: c }} />
              ))}
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-[6px] rounded-[6px] bg-white px-[9px] py-[4px] text-[11.5px]" style={{ color: T.text }}>
              <Lock className="size-[11px] shrink-0" style={{ color: T.green }} strokeWidth={2.2} />
              <span className="truncate">{LINK}</span>
            </span>
          </div>
          <div className="px-[18px] py-[16px]">
            <div className="flex items-center gap-[10px]">
              <WorkspaceMark size={30} />
              <div className="text-[13px] leading-[1.3]">
                <p className="font-semibold">Brightline Studio</p>
                <p className="text-[12px]" style={{ color: T.muted }}>
                  Invoice INV-1048 for Meadowlane Wellness
                </p>
              </div>
            </div>
            <div className="mt-[14px] flex items-end justify-between rounded-[8px] px-[14px] py-[12px]" style={{ background: T.bg }}>
              <div>
                <p className="text-[12px]" style={{ color: T.muted }}>
                  Amount due
                </p>
                <p className="text-[24px] font-bold tabular-nums">{money(TOTAL)}</p>
              </div>
              <p className="pb-[4px] text-[12px]" style={{ color: T.muted }}>
                Due 29 Dec 2026
              </p>
            </div>
            <div className="mt-[12px] flex gap-[8px]">
              <span className="flex h-[38px] flex-1 items-center justify-center gap-[6px] rounded-[8px] border text-[13px] font-medium" style={{ borderColor: T.line }}>
                <Eye className="size-[14px]" strokeWidth={1.8} /> View invoice
              </span>
              <span className="flex h-[38px] flex-1 items-center justify-center rounded-[8px] text-[13px] font-semibold text-white" style={{ background: INDIGO }}>
                Pay now
              </span>
            </div>
            <p className="mt-[10px] text-center text-[11.5px]" style={{ color: T.muted }}>
              No account or login needed
            </p>
          </div>
        </div>

        <Toast on={s.toast} style={{ right: 28, bottom: 28 }}>
          <Send className="size-[16px]" style={{ color: T.blue }} strokeWidth={2} />
          Invoice INV-1048 sent to Olivia Brooks
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 2. Branded email template ── */

const SWATCHES = [
  { t: 'sw-indigo', c: INDIGO },
  { t: 'sw-teal', c: '#0D9488' },
  { t: 'sw-rose', c: '#E11D48' },
  { t: 'sw-amber', c: '#D97706' },
  { t: 'sw-violet', c: '#7C3AED' },
  { t: 'sw-ink', c: '#312E2B' },
];
const EMAIL_TPLS = [
  { t: 'et-default', label: 'Default' },
  { t: 'et-brand', label: 'Brightline branded' },
  { t: 'et-remind', label: 'Friendly reminder' },
];
const NOTE_START = 'Please find your invoice below.';
const NOTE = 'Thanks for a great milestone 2, Olivia! Your invoice is ready, and you can pay online in one click.';

type MailState = { menu: boolean; hover?: string; tpl: string; color: string; logo: boolean; noteFocus: boolean; note: string; saving: boolean; saved: boolean; toast: boolean };
const MAIL_START: MailState = { menu: false, tpl: 'Default', color: '#312E2B', logo: false, noteFocus: false, note: NOTE_START, saving: false, saved: false, toast: false };
const MAIL_DONE: MailState = { ...MAIL_START, tpl: 'Brightline branded', color: '#0D9488', logo: true, note: NOTE, saved: true };

function Swatch({ c, on, t }: { c: string; on: boolean; t: string }) {
  return (
    <span data-t={t} className="flex size-[30px] items-center justify-center rounded-full transition-shadow duration-300" style={{ background: c, boxShadow: on ? `0 0 0 2px #fff, 0 0 0 4px ${c}` : undefined }}>
      {on && <Check className="size-[14px] text-white" strokeWidth={3} />}
    </span>
  );
}

/** The invoice email template: pick the branded template, set the colour, write a note, and the preview follows. */
export function InvoiceEmailScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<MailState>(MAIL_DONE);
  const [cur, setCur] = useCursor();
  const set = (p: Partial<MailState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'etpl');
      set({ menu: true });
      await k.wait(500);
      await clickOn(k, root, setCur, 'et-brand', { travel: 450 });
      set({ hover: 'et-brand' });
      await k.wait(180);
      set({ menu: false, hover: undefined, tpl: 'Brightline branded', color: INDIGO, logo: true });
      await k.wait(1000);
      await clickOn(k, root, setCur, 'sw-teal');
      set({ color: '#0D9488' });
      await k.wait(900);
      await clickOn(k, root, setCur, 'note');
      set({ noteFocus: true, note: '' });
      await k.wait(250);
      await k.type((v) => set({ note: v }), NOTE, 26);
      set({ noteFocus: false });
      await k.wait(600);
      await clickOn(k, root, setCur, 'esave');
      set({ saving: true });
      await k.wait(800);
      set({ saving: false, saved: true, toast: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(MAIL_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(MAIL_DONE),
      loopDelay: 400,
    },
  );

  const branded = s.tpl !== 'Default';

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="admin" crumbs={['Settings', 'Email templates', 'Invoice email']}>
          <div className="flex h-full gap-[24px] px-[24px] pt-[18px] pb-[20px]">
            {/* Editor */}
            <div className="flex w-[440px] shrink-0 flex-col gap-[16px] rounded-[10px] border bg-white p-[20px]" style={{ borderColor: T.line }}>
              <div>
                <p className="text-[18px] font-semibold">Invoice email</p>
                <p className="mt-[2px] text-[12.5px]" style={{ color: T.muted }}>
                  The email that carries every invoice you send
                </p>
              </div>
              <div className="relative flex flex-col gap-[7px]">
                <span className="text-[13.5px] font-medium">Template</span>
                <div data-t="etpl" className="flex h-[40px] items-center gap-[8px] rounded-[6px] border px-[12px] text-[14px]" style={{ borderColor: s.menu ? T.blueHi : T.line, background: T.bg }}>
                  <Mail className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />
                  {s.tpl}
                  <ChevronDown className="ml-auto size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} />
                </div>
                <div className="absolute top-[70px] right-0 left-0 z-30 rounded-[10px] border bg-white p-[6px]" style={{ borderColor: T.line, boxShadow: '0 12px 32px rgba(30,27,22,.16)', ...rise(s.menu, -6, 220), pointerEvents: 'none' }}>
                  {EMAIL_TPLS.map((o) => (
                    <div key={o.t} data-t={o.t} className="flex h-[34px] items-center gap-[9px] rounded-[6px] px-[10px] text-[13.5px]" style={{ background: s.hover === o.t ? T.soft : undefined }}>
                      {o.label}
                      {o.label === s.tpl && <Check className="ml-auto size-[15px]" style={{ color: T.blue }} strokeWidth={2.2} />}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-[8px]">
                <span className="flex items-center gap-[6px] text-[13.5px] font-medium">
                  <Palette className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} /> Brand color
                </span>
                <div className="flex gap-[12px] pl-[2px]">
                  {SWATCHES.map((w) => (
                    <Swatch key={w.t} t={w.t} c={w.c} on={branded && s.color === w.c} />
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between rounded-[8px] border px-[12px] py-[10px]" style={{ borderColor: T.line }}>
                <span className="flex items-center gap-[10px] text-[13.5px] font-medium">
                  <span className="flex size-[30px] items-center justify-center rounded-[6px] border" style={{ borderColor: T.line }}>
                    <WorkspaceMark size={22} />
                  </span>
                  Show logo in header
                </span>
                <Toggle on={s.logo} />
              </div>
              <div className="flex flex-col gap-[7px]">
                <span className="text-[13.5px] font-medium">Subject</span>
                <div className="flex h-[40px] items-center rounded-[6px] border px-[12px] text-[13.5px]" style={{ borderColor: T.line, background: T.bg }}>
                  Invoice&nbsp;<span style={{ color: T.blue }}>{'{invoice_no}'}</span>&nbsp;from&nbsp;<span style={{ color: T.blue }}>{'{company}'}</span>
                </div>
              </div>
              <div className="flex flex-col gap-[7px]">
                <span className="text-[13.5px] font-medium">Personal note</span>
                <div
                  data-t="note"
                  className="h-[92px] rounded-[6px] border px-[12px] py-[10px] text-[13.5px] leading-[1.55] transition-[border-color,box-shadow] duration-200"
                  style={{ borderColor: s.noteFocus ? T.blueHi : T.line, background: T.bg, boxShadow: s.noteFocus ? '0 0 0 3px var(--app-pri-ring, rgba(37,99,235,.14))' : undefined }}
                >
                  {s.note}
                  <Caret on={s.noteFocus} />
                </div>
              </div>
              <div className="mt-auto flex items-center justify-end gap-[8px]">
                <Btn>
                  <Eye className="size-[14px]" strokeWidth={1.8} /> Send test
                </Btn>
                <Btn t="esave" kind="primary" pressed={s.saving} style={{ minWidth: 132 }}>
                  {s.saving ? <Spinner size={14} /> : s.saved ? 'Saved ✓' : 'Save template'}
                </Btn>
              </div>
            </div>

            {/* Live preview */}
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[10px] border" style={{ borderColor: T.line, background: '#EFEDE8' }}>
              <div className="flex items-center gap-[8px] border-b bg-white px-[16px] py-[10px] text-[12.5px]" style={{ borderColor: T.line }}>
                <Eye className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} />
                <span className="font-medium">Preview</span>
                <span style={{ color: T.muted }}>· exactly what Olivia receives</span>
              </div>
              <div className="border-b bg-white px-[20px] py-[10px] text-[12.5px] leading-[1.7]" style={{ borderColor: T.line, color: T.text }}>
                <p>
                  <span className="inline-block w-[60px]" style={{ color: T.muted }}>From</span>Brightline Studio &lt;hello@brightline.studio&gt;
                </p>
                <p>
                  <span className="inline-block w-[60px]" style={{ color: T.muted }}>To</span>Olivia Brooks &lt;olivia@meadowlane.co&gt;
                </p>
                <p>
                  <span className="inline-block w-[60px]" style={{ color: T.muted }}>Subject</span>
                  <b className="font-semibold">Invoice INV-1048 from Brightline Studio</b>
                </p>
              </div>
              <div className="flex flex-1 justify-center pt-[22px]">
                <div className="w-[540px] overflow-hidden rounded-[10px] bg-white" style={{ boxShadow: '0 4px 18px rgba(30,27,22,.08)' }}>
                  <div
                    className="flex h-[84px] items-center gap-[12px] px-[26px] transition-colors duration-500"
                    style={{ background: branded ? s.color : '#fff', color: branded ? '#fff' : T.ink, borderBottom: branded ? undefined : `1px solid ${T.line}` }}
                  >
                    <span className="flex items-center justify-center rounded-[8px] bg-white transition-[width,opacity] duration-500" style={{ width: s.logo ? 44 : 0, height: 44, opacity: s.logo ? 1 : 0, overflow: 'hidden' }}>
                      <WorkspaceMark size={32} />
                    </span>
                    <span className="text-[18px] font-semibold">Brightline Studio</span>
                  </div>
                  <div className="px-[26px] pt-[20px] pb-[22px]">
                    <p className="text-[14px] font-medium">Hi Olivia,</p>
                    <p className="mt-[8px] min-h-[44px] text-[13.5px] leading-[1.6]" style={{ color: T.text }}>
                      {s.note}
                    </p>
                    <div className="mt-[14px] flex items-center justify-between rounded-[8px] border px-[16px] py-[12px]" style={{ borderColor: T.line, background: T.bg }}>
                      <div className="text-[12.5px] leading-[1.5]">
                        <p style={{ color: T.muted }}>Invoice INV-1048</p>
                        <p className="text-[20px] font-bold tabular-nums" style={{ color: T.ink }}>
                          {money(TOTAL)}
                        </p>
                      </div>
                      <p className="text-[12.5px]" style={{ color: T.muted }}>
                        Due 29 Dec 2026
                      </p>
                    </div>
                    <div className="mt-[16px] flex justify-center">
                      <span className="flex h-[42px] items-center rounded-[8px] px-[26px] text-[14px] font-semibold text-white transition-colors duration-500" style={{ background: branded ? s.color : T.ink }}>
                        View &amp; pay invoice
                      </span>
                    </div>
                    <p className="mt-[18px] border-t pt-[12px] text-center text-[11.5px]" style={{ borderColor: T.line, color: T.muted }}>
                      Brightline Studio · hello@brightline.studio
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AppShell>

        <Toast on={s.toast} style={{ right: 28, bottom: 28 }}>
          <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
          Template saved · used for every invoice you send
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 3. Partial & recurring payments ── */

type PayState = { partial: boolean; dep?: string; recur: boolean; freq?: string; saving: boolean; saved: boolean; toast: boolean };
const PAY_START: PayState = { partial: false, recur: false, saving: false, saved: false, toast: false };
const PAY_DONE: PayState = { ...PAY_START, partial: true, dep: '50%', recur: true, freq: 'Monthly', saved: true };

/** The editor's payment settings: a 50% deposit splits the invoice in two, then it is set to recur monthly. */
export function InvoicePaymentsScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<PayState>(PAY_DONE);
  const [cur, setCur] = useCursor();
  const set = (p: Partial<PayState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'partial');
      set({ partial: true });
      await k.wait(800);
      await clickOn(k, root, setCur, 'dep-50');
      set({ dep: '50%' });
      await k.wait(1100);
      await clickOn(k, root, setCur, 'recur');
      set({ recur: true });
      await k.wait(800);
      await clickOn(k, root, setCur, 'freq-monthly');
      set({ freq: 'Monthly' });
      await k.wait(1100);
      await clickOn(k, root, setCur, 'psave');
      set({ saving: true });
      await k.wait(850);
      set({ saving: false, saved: true, toast: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(PAY_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(PAY_DONE),
      loopDelay: 400,
    },
  );

  const half = TOTAL / 2;
  const dep = s.dep ? Number(s.dep.replace('%', '')) / 100 : 0;
  const schedule = (
    <Expand on={!!s.dep}>
      <div className="mt-[14px] rounded-[6px] border px-[14px] py-[10px] text-[12.5px]" style={{ borderColor: T.line }}>
        <p className="mb-[6px] text-[11.5px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
          PAYMENT SCHEDULE
        </p>
        <p className="flex justify-between py-[3px]">
          <span>Deposit ({s.dep ?? '50%'}) · due today</span>
          <b className="font-semibold tabular-nums">{money(TOTAL * (dep || 0.5))}</b>
        </p>
        <p className="flex justify-between py-[3px]" style={{ color: T.muted }}>
          <span>Balance · due 29 Jan 2027</span>
          <span className="tabular-nums">{money(TOTAL * (1 - (dep || 0.5)))}</span>
        </p>
      </div>
    </Expand>
  );
  const badge = (
    <span className="flex items-center gap-[5px] rounded-full bg-white px-[10px] py-[4px] text-[12px] font-semibold" style={{ color: INDIGO, ...rise(!!s.freq, -6) }}>
      <Repeat className="size-[12px]" strokeWidth={2.4} /> Recurs monthly
    </span>
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={['Invoices', 'Edit']}>
          <div className="px-[24px] pt-[16px]">
            <Bar title="Edit invoice" status="Draft">
              <IconBtn>
                <Printer className="size-[15px]" strokeWidth={1.8} />
              </IconBtn>
              <Btn t="psave" kind="primary" pressed={s.saving} style={{ minWidth: 128 }}>
                {s.saving ? <Spinner size={14} /> : s.saved ? 'Saved ✓' : 'Save Changes'}
              </Btn>
            </Bar>
            <div className="mt-[16px] flex justify-center gap-[36px]">
              <Fit s={0.81}>
                <Paper extra={schedule} badge={badge} />
              </Fit>
              <div className="w-[400px] shrink-0 rounded-[10px] border bg-white p-[16px] text-[13px]" style={{ borderColor: T.line }}>
                <p className="border-b pb-[11px] text-[14px] font-semibold" style={{ borderColor: T.line }}>
                  Payment Details
                </p>
                <div className="mt-[14px] flex gap-[8px]">
                  <Radio on={!s.partial} label="Full Amount" />
                  <Radio on={s.partial} label="Partial Amount" t="partial" />
                </div>
                <Expand on={s.partial}>
                  <div className="pt-[14px]">
                    <p className="mb-[7px] font-medium">Deposit</p>
                    <Seg items={[{ k: '25%' }, { k: '50%', t: 'dep-50' }, { k: 'Custom' }]} value={s.dep} />
                    <Expand on={!!s.dep}>
                      <div className="mt-[12px] flex flex-col gap-[8px]">
                        {[
                          { n: 1, l: 'Deposit', d: 'Due today', a: half },
                          { n: 2, l: 'Balance', d: 'Due 29 Jan 2027', a: half },
                        ].map((r) => (
                          <div key={r.n} className="flex items-center gap-[10px] rounded-[8px] px-[12px] py-[9px]" style={{ background: T.bg }}>
                            <span className="flex size-[22px] items-center justify-center rounded-full text-[11.5px] font-semibold" style={{ background: T.blueSoft, color: T.blue }}>
                              {r.n}
                            </span>
                            <span className="leading-[1.3]">
                              <span className="block font-medium">{r.l}</span>
                              <span className="block text-[11.5px]" style={{ color: T.muted }}>
                                {r.d}
                              </span>
                            </span>
                            <b className="ml-auto font-semibold tabular-nums">{money(r.a)}</b>
                          </div>
                        ))}
                      </div>
                    </Expand>
                  </div>
                </Expand>
                <div className="mt-[16px] flex items-center justify-between border-t pt-[14px]" style={{ borderColor: T.line }}>
                  <span className="flex items-center gap-[8px] font-medium">
                    <Repeat className="size-[15px]" style={{ color: T.muted }} strokeWidth={1.8} /> Recurring invoice
                  </span>
                  <Toggle on={s.recur} t="recur" />
                </div>
                <Expand on={s.recur}>
                  <div className="pt-[12px]">
                    <p className="mb-[7px] font-medium">Repeat every</p>
                    <Seg items={[{ k: 'Weekly' }, { k: 'Monthly', t: 'freq-monthly' }, { k: 'Custom' }]} value={s.freq} />
                    <Expand on={!!s.freq}>
                      <div className="mt-[12px]">
                        <p className="mb-[7px] text-[12px]" style={{ color: T.muted }}>
                          Next invoices
                        </p>
                        <div className="flex flex-wrap gap-[6px]">
                          {['15 Jan 2027', '15 Feb 2027', '15 Mar 2027'].map((d, i) => (
                            <span key={d} className="rounded-[6px] px-[8px] py-[4px] text-[12px] font-medium" style={{ background: T.blueSoft, color: T.blueText, ...rise(!!s.freq, 6, 300 + i * 150) }}>
                              {d}
                            </span>
                          ))}
                        </div>
                        <p className="mt-[10px] flex items-center gap-[7px] text-[12.5px]">
                          <span className="flex size-[15px] items-center justify-center rounded-[4px]" style={{ background: T.blueHi }}>
                            <Check className="size-[10px] text-white" strokeWidth={3} />
                          </span>
                          Auto-send to the client on each cycle
                        </p>
                      </div>
                    </Expand>
                  </div>
                </Expand>
              </div>
            </div>
          </div>
        </AppShell>

        <Toast on={s.toast} style={{ right: 28, bottom: 28 }}>
          <Repeat className="size-[16px]" style={{ color: T.blue }} strokeWidth={2.2} />
          50% deposit requested · invoice recurs monthly
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 4. Any gateway ── */

const GATEWAYS: { k: string; mark: ReactNode; note: string }[] = [
  { k: 'stripe', mark: <span className="text-[17px] font-bold tracking-[-.02em]" style={{ color: '#635BFF' }}>stripe</span>, note: 'Card, Apple Pay and Google Pay' },
  {
    k: 'paypal',
    mark: (
      <span className="text-[16px] font-bold italic">
        <span style={{ color: '#003087' }}>Pay</span>
        <span style={{ color: '#009CDE' }}>Pal</span>
      </span>
    ),
    note: 'Finish paying on PayPal',
  },
  { k: 'razorpay', mark: <span className="text-[15px] font-bold italic" style={{ color: '#072654' }}>Razorpay</span>, note: 'UPI, cards and netbanking' },
  { k: 'mollie', mark: <span className="text-[16px] font-bold" style={{ color: '#111' }}>mollie</span>, note: 'iDEAL, Bancontact and cards' },
  {
    k: 'paytm',
    mark: (
      <span className="text-[16px] font-bold">
        <span style={{ color: '#002E6E' }}>pay</span>
        <span style={{ color: '#00BAF2' }}>tm</span>
      </span>
    ),
    note: 'Wallet and UPI',
  },
  { k: 'fastspring', mark: <span className="text-[15px] font-bold" style={{ color: '#F26722' }}>FastSpring</span>, note: 'Global checkout and local taxes' },
  {
    k: 'manual',
    mark: (
      <span className="flex items-center gap-[6px] text-[14px] font-semibold" style={{ color: T.ink }}>
        <Landmark className="size-[15px]" strokeWidth={1.8} /> Manual
      </span>
    ),
    note: 'Bank transfer, verified by Brightline',
  },
];

type GwState = { sel: string; paying: boolean; paid: boolean; app: boolean; appPaid: boolean; toast: boolean };
const GW_START: GwState = { sel: '', paying: false, paid: false, app: false, appPaid: false, toast: false };
const GW_DONE: GwState = { ...GW_START, sel: 'stripe', paid: true, app: true, appPaid: true };

const HAS_DETAIL = new Set(['stripe', 'manual', 'paypal']);

function GwDetail({ k }: { k: string }) {
  if (k === 'stripe')
    return (
      <div className="flex items-center gap-[8px] rounded-[8px] border bg-white px-[12px] py-[10px] text-[13px]" style={{ borderColor: T.line }}>
        <CreditCard className="size-[15px]" style={{ color: '#635BFF' }} strokeWidth={1.8} />
        Visa •••• 4242
        <span className="ml-auto text-[12px]" style={{ color: T.muted }}>
          12 / 28 · CVC •••
        </span>
      </div>
    );
  if (k === 'manual')
    return (
      <div className="rounded-[8px] border bg-white px-[12px] py-[10px] text-[12.5px] leading-[1.55]" style={{ borderColor: T.line, color: T.text }}>
        <b className="font-semibold">Payment instructions:</b> transfer {money(TOTAL)} to Brightline Studio and use the reference INV-1048. We confirm once it arrives.
      </div>
    );
  if (k === 'paypal')
    return (
      <div className="rounded-[8px] border bg-white px-[12px] py-[10px] text-[12.5px]" style={{ borderColor: T.line, color: T.text }}>
        You&rsquo;ll finish paying on PayPal, then come straight back here.
      </div>
    );
  return null;
}

/** The client's payment page: they try PayPal and manual transfer, pay by Stripe, and the invoice marks itself paid. */
export function InvoiceGatewaysScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<GwState>(GW_DONE);
  const [cur, setCur] = useCursor();
  const set = (p: Partial<GwState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(600);
      await clickOn(k, root, setCur, 'gw-paypal');
      set({ sel: 'paypal' });
      await k.wait(1000);
      await clickOn(k, root, setCur, 'gw-manual');
      set({ sel: 'manual' });
      await k.wait(1500);
      await clickOn(k, root, setCur, 'gw-stripe');
      set({ sel: 'stripe' });
      await k.wait(1000);
      await clickOn(k, root, setCur, 'pay');
      set({ paying: true });
      await k.wait(1300);
      set({ paying: false, paid: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(900);
      set({ app: true });
      await k.wait(1000);
      set({ appPaid: true, toast: true });
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(GW_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(GW_DONE),
      loopDelay: 400,
    },
  );

  const gw = GATEWAYS.find((g) => g.k === s.sel);
  const payLabel = s.sel === 'manual' ? 'I’ve sent the transfer' : s.sel === 'paypal' ? 'Continue to PayPal' : `Pay ${money(TOTAL)}`;

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppRoot style={{ width: W, height: H }}>
          {/* Browser chrome */}
          <div className="flex h-[44px] items-center gap-[14px] border-b px-[16px]" style={{ background: T.side, borderColor: T.line }}>
            <span className="flex gap-[6px]">
              {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
                <span key={c} className="size-[11px] rounded-full" style={{ background: c }} />
              ))}
            </span>
            <span className="mx-auto flex w-[520px] items-center justify-center gap-[7px] rounded-[7px] bg-white py-[5px] text-[12.5px]" style={{ color: T.text }}>
              <Lock className="size-[12px]" style={{ color: T.green }} strokeWidth={2.2} />
              {LINK}
            </span>
          </div>

          <div className="flex justify-center gap-[40px] pt-[34px]">
            <Fit s={0.86}>
              <Paper stamp={s.paid} />
            </Fit>

            <div className="relative w-[460px] shrink-0 self-start overflow-hidden rounded-[12px] border bg-white" style={{ borderColor: T.line, boxShadow: '0 4px 18px rgba(30,27,22,.07)' }}>
              <div className="border-b px-[20px] py-[16px]" style={{ borderColor: T.line }}>
                <p className="text-[12.5px]" style={{ color: T.muted }}>
                  Pay invoice INV-1048 · Brightline Studio
                </p>
                <p className="mt-[2px] text-[28px] font-bold tabular-nums">{money(TOTAL)}</p>
              </div>
              <div className="px-[20px] pt-[14px] pb-[18px]">
                <p className="mb-[8px] text-[13px] font-medium">Choose how to pay</p>
                <div className="flex flex-col gap-[6px]">
                  {GATEWAYS.map((g) => {
                    const on = s.sel === g.k;
                    return (
                      <div key={g.k}>
                        <div
                          data-t={`gw-${g.k}`}
                          className="flex h-[44px] items-center gap-[12px] rounded-[8px] border px-[12px] transition-[border-color,background] duration-300"
                          style={{ borderColor: on ? T.blueHi : T.line, background: on ? T.blueSoft : '#fff' }}
                        >
                          <span className="flex size-[15px] shrink-0 items-center justify-center rounded-full border-[1.5px]" style={{ borderColor: on ? T.blueHi : '#BDB9B2' }}>
                            <span className="size-[7px] rounded-full transition-transform duration-300" style={{ background: T.blueHi, transform: on ? 'scale(1)' : 'scale(0)' }} />
                          </span>
                          <span className="w-[112px]">{g.mark}</span>
                          <span className="text-[12px]" style={{ color: T.muted }}>
                            {g.note}
                          </span>
                        </div>
                        <Expand on={on && HAS_DETAIL.has(g.k)}>
                          <div className="px-[2px] pt-[6px] pb-[2px]">
                            <GwDetail k={g.k} />
                          </div>
                        </Expand>
                      </div>
                    );
                  })}
                </div>
                <span
                  data-t="pay"
                  className="mt-[14px] flex h-[44px] items-center justify-center gap-[8px] rounded-[8px] text-[14px] font-semibold text-white transition-[opacity,transform] duration-300"
                  style={{ background: INDIGO, opacity: s.sel ? 1 : 0.5, transform: s.paying ? 'scale(.97)' : undefined }}
                >
                  {s.paying && <Spinner size={14} />}
                  {s.paying ? 'Processing…' : gw ? payLabel : `Pay ${money(TOTAL)}`}
                </span>
                <p className="mt-[8px] flex items-center justify-center gap-[6px] text-[11.5px]" style={{ color: T.muted }}>
                  <Lock className="size-[11px]" strokeWidth={2} /> Secure, PCI-compliant checkout
                </p>
              </div>

              {/* Paid */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white text-center" style={{ opacity: s.paid ? 1 : 0, transition: 'opacity .4s ease', pointerEvents: 'none' }}>
                <span className="flex size-[64px] items-center justify-center rounded-full" style={{ background: T.greenSoft, transform: s.paid ? 'scale(1)' : 'scale(.6)', transition: 'transform .45s cubic-bezier(.3,1.5,.5,1)' }}>
                  <Check className="size-[32px]" style={{ color: T.green }} strokeWidth={3} />
                </span>
                <p className="mt-[16px] text-[20px] font-semibold">Payment complete</p>
                <p className="mt-[4px] text-[13px]" style={{ color: T.muted }}>
                  {money(TOTAL)} paid with Stripe · receipt sent to olivia@meadowlane.co
                </p>
              </div>
            </div>
          </div>

          {/* Brightline's own Taskip: the invoice is marked paid on its own */}
          <div className="absolute bottom-[30px] left-[60px] w-[390px] overflow-hidden rounded-[12px] border bg-white" style={{ borderColor: T.line, boxShadow: '0 24px 60px rgba(30,27,22,.24)', ...rise(s.app, 24) }}>
            <div className="flex items-center gap-[8px] border-b px-[14px] py-[10px] text-[13px] font-semibold" style={{ borderColor: T.line, background: T.bg }}>
              <WorkspaceMark size={22} /> Taskip · Invoices
            </div>
            {[
              { id: 'INV-1048', who: 'Meadowlane Wellness', a: TOTAL, st: s.appPaid ? 'Paid' : 'Sent' },
              { id: 'INV-1047', who: 'Acme Co', a: 4200, st: 'Paid' },
              { id: 'INV-1046', who: 'Nolan & Co', a: 1200, st: 'Sent' },
            ].map((r, i) => (
              <div key={r.id} className="flex items-center gap-[10px] border-b px-[14px] py-[9px] text-[12.5px] transition-colors duration-500 last:border-b-0" style={{ borderColor: T.line, background: i === 0 && s.appPaid ? T.greenSoft : undefined }}>
                <span className="w-[66px] font-medium">{r.id}</span>
                <span className="min-w-0 flex-1 truncate" style={{ color: T.text }}>
                  {r.who}
                </span>
                <span className="tabular-nums">{money(r.a)}</span>
                <span className="w-[46px] rounded-[5px] py-[2px] text-center text-[11.5px] font-medium transition-[background,color] duration-500" style={{ background: STATUS[r.st as 'Paid' | 'Sent'].bg, color: STATUS[r.st as 'Paid' | 'Sent'].fg }}>
                  {r.st}
                </span>
              </div>
            ))}
          </div>

          <Toast on={s.toast} style={{ right: 30, top: 64 }}>
            <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
            Payment received via Stripe · marked paid
          </Toast>
        </AppRoot>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}

/* ── 5. Templates ── */

const THEME = [
  { t: 'tc-indigo', c: INDIGO },
  { t: 'tc-teal', c: '#0D9488' },
  { t: 'tc-rose', c: '#E11D48' },
  { t: 'tc-amber', c: '#D97706' },
  { t: 'tc-violet', c: '#7C3AED' },
  { t: 'tc-ink', c: '#312E2B' },
];
const CURRENCIES: { k: Cur; label: string }[] = [
  { k: 'USD', label: 'US dollar (USD) $' },
  { k: 'EUR', label: 'Euro (EUR) €' },
  { k: 'GBP', label: 'British pound (GBP) £' },
];

type TplState = { tpl: number; shown: number; fade: boolean; color: string; cur: Cur; curOpen: boolean; hover?: string; applying: boolean; toast: boolean };
const TPL_START: TplState = { tpl: 0, shown: 0, fade: false, color: INDIGO, cur: 'USD', curOpen: false, applying: false, toast: false };
const TPL_DONE: TplState = { ...TPL_START, tpl: 3, shown: 3, color: '#E11D48', cur: 'EUR' };

/** The template picker: two layouts are tried, the theme colour and currency change, and nothing is typed again. */
export function InvoiceTemplatesScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<TplState>(TPL_DONE);
  const [cur, setCur] = useCursor();
  const set = (p: Partial<TplState>) => setS((o) => ({ ...o, ...p }));

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      const pick = async (i: number) => {
        await clickOn(k, root, setCur, `th-${i}`);
        set({ tpl: i, fade: true });
        await k.wait(200);
        set({ shown: i, fade: false });
      };
      await k.wait(600);
      await pick(2);
      await k.wait(1100);
      await pick(3);
      await k.wait(1100);
      await clickOn(k, root, setCur, 'tc-rose');
      set({ color: '#E11D48' });
      await k.wait(1000);
      await clickOn(k, root, setCur, 'tcur');
      set({ curOpen: true });
      await k.wait(500);
      await clickOn(k, root, setCur, 'cur-EUR', { travel: 450 });
      set({ hover: 'cur-EUR' });
      await k.wait(180);
      set({ curOpen: false, hover: undefined, cur: 'EUR' });
      await k.wait(1100);
      await clickOn(k, root, setCur, 'apply');
      set({ applying: true });
      await k.wait(800);
      set({ applying: false, toast: true });
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(3000);
    },
    {
      reset: () => {
        setS(TPL_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(TPL_DONE),
      loopDelay: 400,
    },
  );

  const curLabel = CURRENCIES.find((c) => c.k === s.cur)!.label;

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="docs" crumbs={['Invoices', 'INV-1048', 'Template']}>
          <div className="px-[24px] pt-[16px]">
            <Bar title="Choose a template">
              <Btn>
                <Eye className="size-[14px]" strokeWidth={1.8} /> Preview
              </Btn>
              <Btn t="apply" kind="primary" pressed={s.applying} style={{ minWidth: 140 }}>
                {s.applying ? <Spinner size={14} /> : <Sparkles className="size-[14px]" strokeWidth={1.9} />} Apply template
              </Btn>
            </Bar>
            <div className="mt-[16px] flex justify-center gap-[32px]">
              <Fit s={0.8} style={{ opacity: s.fade ? 0.2 : 1, transform: s.fade ? 'scale(.985)' : 'none', transition: 'opacity .2s ease, transform .2s ease' }}>
                <Paper tpl={s.shown} color={s.color} cur={s.cur} />
              </Fit>
              <div className="w-[580px] shrink-0 rounded-[10px] border bg-white p-[18px]" style={{ borderColor: T.line }}>
                <p className="flex items-center justify-between text-[14px] font-semibold">
                  Templates
                  <span className="text-[12px] font-normal" style={{ color: T.muted }}>
                    7 designs · switch anytime
                  </span>
                </p>
                <div className="mt-[12px] grid grid-cols-4 gap-x-[14px] gap-y-[10px]">
                  {TEMPLATES.map((name, i) => {
                    const on = s.tpl === i;
                    return (
                      <div key={name} className="flex flex-col items-center gap-[6px]">
                        <div
                          data-t={`th-${i}`}
                          className="overflow-hidden rounded-[6px] transition-shadow duration-300"
                          style={{ boxShadow: on ? `0 0 0 2px ${T.blueHi}, 0 4px 12px rgba(30,27,22,.12)` : `0 0 0 1px ${T.line}` }}
                        >
                          <Fit s={0.2}>
                            <Paper tpl={i} color={s.color} cur={s.cur} />
                          </Fit>
                        </div>
                        <span className="flex items-center gap-[4px] text-[12px] font-medium" style={{ color: on ? T.blue : T.text }}>
                          {on && <Check className="size-[12px]" strokeWidth={2.6} />}
                          {name}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-[14px] flex items-end gap-[20px] border-t pt-[14px]" style={{ borderColor: T.line }}>
                  <div className="flex flex-col gap-[8px]">
                    <span className="flex items-center gap-[6px] text-[13px] font-medium">
                      <Palette className="size-[14px]" style={{ color: T.muted }} strokeWidth={1.8} /> Theme color
                    </span>
                    <div className="flex gap-[10px] pl-[2px]">
                      {THEME.map((w) => (
                        <Swatch key={w.t} t={w.t} c={w.c} on={s.color === w.c} />
                      ))}
                    </div>
                  </div>
                  <div className="relative flex flex-1 flex-col gap-[8px]">
                    <span className="text-[13px] font-medium">Currency</span>
                    <div data-t="tcur" className="flex h-[38px] items-center gap-[8px] rounded-[6px] border px-[10px] text-[13px]" style={{ borderColor: s.curOpen ? T.blueHi : T.line, background: T.bg }}>
                      <span className="truncate">{curLabel}</span>
                      <ChevronDown className="ml-auto size-[14px] shrink-0" style={{ color: T.muted }} strokeWidth={1.8} />
                    </div>
                    <div className="absolute right-0 bottom-[44px] left-0 z-30 rounded-[10px] border bg-white p-[6px]" style={{ borderColor: T.line, boxShadow: '0 12px 32px rgba(30,27,22,.16)', ...rise(s.curOpen, 6, 220), pointerEvents: 'none' }}>
                      {CURRENCIES.map((c) => (
                        <div key={c.k} data-t={`cur-${c.k}`} className="flex h-[32px] items-center rounded-[6px] px-[10px] text-[13px]" style={{ background: s.hover === `cur-${c.k}` ? T.soft : undefined }}>
                          {c.label}
                          {c.k === s.cur && <Check className="ml-auto size-[14px]" style={{ color: T.blue }} strokeWidth={2.2} />}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-[14px] flex items-center gap-[8px] rounded-[8px] px-[12px] py-[9px] text-[12.5px]" style={{ background: T.blueSoft, color: T.blueText }}>
                  <CheckCircle2 className="size-[14px] shrink-0" strokeWidth={2} />
                  Line items, client and totals stay as they are. Nothing to re-enter.
                </p>
              </div>
            </div>
          </div>
        </AppShell>

        <Toast on={s.toast} style={{ right: 28, bottom: 28 }}>
          <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />
          “{TEMPLATES[s.tpl]}” applied to INV-1048
        </Toast>
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
