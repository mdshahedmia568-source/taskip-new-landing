'use client';

import { ArrowLeft, Briefcase, Brain, ChevronDown, ChevronsUpDown, CalendarDays, Download, History, MoreHorizontal, Pencil, Plus, Printer } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Spinner } from '../kit';
import { Btn, T, WorkspaceMark, rise } from './ui';

/* Invoice document, editor side panel and page toolbars of the redesigned app. */

export type Item = { name: string; desc?: string; qty: number; price: number };
export const ITEMS: Item[] = [
  { name: 'E-commerce build: design & development', desc: 'Shopify theme, 12 templates', qty: 1, price: 8400 },
  { name: 'Payment gateway integration', desc: 'Stripe + PayPal checkout', qty: 1, price: 900 },
  { name: 'Hosting & care plan', desc: 'Monthly updates and backups', qty: 3, price: 150 },
];
export const usd = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** One table row; `name`/`price` may be partially typed while the row is being filled. */
export type Row = { item: Item; on: boolean; name?: string; price?: string; caret?: 'name' | 'price' };

export function InvoiceDoc({
  rows,
  editing,
  stamp,
  addPressed,
  servicesPressed,
  style,
  width = 640,
}: {
  rows: Row[];
  editing?: boolean;
  stamp?: boolean;
  addPressed?: boolean;
  servicesPressed?: boolean;
  style?: CSSProperties;
  width?: number;
}) {
  const shown = rows.filter((r) => r.on);
  const subtotal = shown.reduce((a, r) => a + (r.price !== undefined ? Number(r.price.replace(/[^0-9.]/g, '')) || 0 : r.item.price) * r.item.qty, 0);
  return (
    <div className="relative overflow-hidden rounded-[2px]" style={{ width, background: '#FBFAF8', boxShadow: '0 1px 3px rgba(0,0,0,.08)', ...style }}>
      {/* Header block */}
      <div className="px-[24px] pt-[18px] pb-[18px] text-white" style={{ background: T.indigo }}>
        <div className="flex items-center justify-between border-b border-white/25 pb-[14px]">
          <span className="text-[26px] font-bold">Invoice</span>
          <span className="mr-[60px] flex size-[52px] items-center justify-center bg-white">
            <WorkspaceMark size={40} />
          </span>
        </div>
        <div className="mt-[12px] grid grid-cols-[1fr_1fr_1.1fr] gap-[18px] text-[12.5px] leading-[1.5]">
          <div>
            <p className="text-white/70">Bill From</p>
            <p className="text-[13.5px] font-semibold text-white">Brightline Studio</p>
            <p className="text-white/70">hello@brightline.studio</p>
          </div>
          <div>
            <p className="text-white/70">Bill To</p>
            <p className="text-[13.5px] font-semibold text-white">Meadowlane Wellness</p>
            <p className="text-white/70">olivia@meadowlane.co</p>
          </div>
          <div>
            <p className="text-white/70">Subject</p>
            <p className="text-[13.5px] font-medium text-white">E-commerce build, milestone 2</p>
          </div>
        </div>
      </div>

      <div className="px-[24px] pt-[14px] pb-[18px]">
        <div className="flex gap-[34px] border-b pb-[12px] text-[13px]" style={{ borderColor: T.line }}>
          {[
            ['Invoice', 'INV-1048'],
            ['Issue Date', '15 Dec 2026'],
            ['Due Date', '29 Dec 2026'],
          ].map(([k, v]) => (
            <span key={k}>
              <b className="font-medium">{k}</b> <span className="ml-[6px]" style={{ color: T.muted }}>{v}</span>
            </span>
          ))}
        </div>

        <div className="mt-[14px] overflow-hidden rounded-[2px] border" style={{ borderColor: T.line }}>
          <div className="grid grid-cols-[38px_1fr_60px_90px_100px] text-[12.5px] font-medium" style={{ background: T.soft }}>
            {['Id', 'Item(s)', 'Qty.', 'Price', 'Amount'].map((h, i) => (
              <span key={h} className="border-r px-[10px] py-[10px] last:border-r-0" style={{ borderColor: T.line, textAlign: i === 4 ? 'right' : 'left' }}>
                {h}
              </span>
            ))}
          </div>
          {rows.map((r, i) => {
            const price = r.price !== undefined ? r.price : String(r.item.price);
            const amount = (Number(price.replace(/[^0-9.]/g, '')) || 0) * r.item.qty;
            return (
              <div key={i} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: r.on ? '1fr' : '0fr' }}>
                <div className="overflow-hidden">
                  <div className="grid grid-cols-[38px_1fr_60px_90px_100px] items-center border-t text-[13px]" style={{ borderColor: T.line, ...rise(r.on, 6) }}>
                    <span className="px-[10px] py-[10px]">{i + 1}.</span>
                    <span className="min-w-0 px-[10px] py-[8px]">
                      <span className="block truncate">
                        {r.name ?? r.item.name}
                        {r.caret === 'name' && <Caret />}
                      </span>
                      {r.item.desc && (r.name === undefined || r.name === r.item.name) && (
                        <span className="block truncate text-[11.5px]" style={{ color: T.faint }}>
                          {r.item.desc}
                        </span>
                      )}
                    </span>
                    <span className="px-[10px]">{r.item.qty}</span>
                    <span className="px-[10px]">
                      $ {Number(price || 0).toLocaleString('en-US')}
                      {r.caret === 'price' && <Caret />}
                    </span>
                    <span className="px-[10px] text-right font-medium">{usd(amount)}</span>
                  </div>
                </div>
              </div>
            );
          })}
          {editing && (
            <div className="flex gap-[18px] border-t px-[12px] py-[11px] text-[13px] font-medium" style={{ borderColor: T.line, color: T.blue }}>
              <span data-t="add-item" className="flex items-center gap-[5px] rounded-[4px] px-[4px] transition-colors" style={{ background: addPressed ? T.blueSoft : undefined }}>
                <Plus className="size-[13px]" strokeWidth={2} /> Add Item
              </span>
              <span data-t="from-services" className="flex items-center gap-[5px] rounded-[4px] px-[4px] transition-colors" style={{ background: servicesPressed ? T.blueSoft : undefined }}>
                <Briefcase className="size-[13px]" strokeWidth={1.8} /> From Services
              </span>
            </div>
          )}
        </div>

        <div className="mt-[10px] ml-auto w-[260px] text-[13.5px]">
          <p className="flex justify-between px-[14px] py-[6px]">
            <span style={{ color: T.text }}>Subtotal</span>
            <b className="font-semibold tabular-nums">{usd(subtotal)}</b>
          </p>
          <p className="flex justify-between px-[14px] py-[6px]">
            <span style={{ color: T.text }}>Total Tax</span>
            <b className="font-semibold">$0.00</b>
          </p>
          <p className="mt-[4px] flex justify-between rounded-[2px] px-[14px] py-[10px]" style={{ background: T.soft }}>
            <span className="font-medium">Total</span>
            <b className="text-[15px] font-bold tabular-nums">{usd(subtotal)}</b>
          </p>
        </div>
      </div>

      {/* PAID stamp */}
      <div
        aria-hidden
        className="pointer-events-none absolute flex items-center justify-center rounded-[10px] border-[5px] px-[16px] text-[46px] font-black tracking-[.04em]"
        style={{
          left: width * 0.4,
          bottom: 40,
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

function Caret() {
  return <span aria-hidden className="ml-px inline-block h-[14px] w-[1.5px] translate-y-[2px] motion-safe:animate-[caret_1s_steps(1)_infinite]" style={{ background: T.ink }} />;
}

function Box({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`flex h-[38px] items-center gap-[8px] rounded-[6px] border px-[10px] text-[13px] ${className ?? ''}`} style={{ background: T.soft, borderColor: T.line, ...style }}>
      {children}
    </div>
  );
}

/** "Invoice" settings card on the right of the editor. */
export function EditorPanel() {
  return (
    <div className="rounded-[8px] border p-[14px] text-[13px]" style={{ background: T.bg, borderColor: T.line }}>
      <p className="border-b pb-[10px] text-[13.5px] font-medium" style={{ borderColor: T.line }}>
        Invoice
      </p>
      <div className="mt-[12px] flex flex-col gap-[12px]">
        <div className="flex flex-col gap-[6px]">
          <span className="font-medium">Bill To</span>
          <Box style={{ background: '#fff' }}>
            Meadowlane Wellness
            <span className="ml-auto text-[12px] font-medium" style={{ color: T.blue }}>
              Change
            </span>
          </Box>
        </div>
        {[
          ['Invoice Date', '15 Dec 2026'],
          ['Due Date', '29 Dec 2026'],
        ].map(([l, v]) => (
          <div key={l} className="flex flex-col gap-[6px]">
            <span className="font-medium">{l}</span>
            <Box>
              <CalendarDays className="size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} /> {v}
            </Box>
          </div>
        ))}
        <div className="flex flex-col gap-[6px]">
          <span className="font-medium">Currency</span>
          <Box style={{ background: '#fff' }}>
            🇺🇸 United States dollar (USD) ($)
            <ChevronsUpDown className="ml-auto size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />
          </Box>
        </div>
        <div className="flex flex-col gap-[6px]">
          <span className="font-medium">Discount Type</span>
          <Box style={{ background: '#fff' }}>
            Percentage
            <ChevronDown className="ml-auto size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />
          </Box>
        </div>
        <div className="flex items-center justify-between pt-[2px]">
          <span className="font-medium">Payment Details</span>
          <span className="text-[12px] underline" style={{ color: T.blue }}>
            Payment methods
          </span>
        </div>
        <div className="flex gap-[8px]">
          {['Full Amount', 'Partial Amount'].map((l, i) => (
            <span key={l} className="flex h-[36px] flex-1 items-center gap-[8px] rounded-[6px] border px-[10px]" style={{ borderColor: T.line, background: '#fff' }}>
              <span className="flex size-[14px] items-center justify-center rounded-full border-[1.5px]" style={{ borderColor: T.blueHi }}>
                {i === 0 && <span className="size-[6px] rounded-full" style={{ background: T.blueHi }} />}
              </span>
              {l}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium">Recurring Type</span>
          <span className="h-[18px] w-[32px] rounded-full p-[2px]" style={{ background: '#D9D6CF' }}>
            <span className="block size-[14px] rounded-full bg-white" />
          </span>
        </div>
      </div>
    </div>
  );
}

function IconBtn({ children, blue }: { children: ReactNode; blue?: boolean }) {
  return (
    <span className="flex size-[36px] items-center justify-center rounded-[6px] border" style={blue ? { background: T.blueSoft, borderColor: '#D3E0FB', color: T.blue } : { background: '#fff', borderColor: T.line, color: T.text }}>
      {children}
    </span>
  );
}

/** Toolbar above the invoice. `mode` picks the editor or the read view; `status` drives the view's status button. */
export function InvoiceBar({ mode, status = 'Sent', saving, saved, statusPressed }: { mode: 'edit' | 'view'; status?: 'Draft' | 'Sent' | 'Paid'; saving?: boolean; saved?: boolean; statusPressed?: boolean }) {
  const st = { Draft: { bg: T.soft, fg: T.text }, Sent: { bg: '#E3ECFD', fg: T.blue }, Paid: { bg: '#DCF5E5', fg: '#15803D' } }[status];
  return (
    <div className="flex items-center gap-[10px] border-b pb-[14px]" style={{ borderColor: T.line }}>
      {mode === 'edit' && (
        <IconBtn>
          <ArrowLeft className="size-[15px]" strokeWidth={1.8} />
        </IconBtn>
      )}
      <span className="text-[20px] font-semibold">Invoice</span>
      <span className="ml-auto flex items-center gap-[8px]">
        <IconBtn blue>
          <Brain className="size-[15px]" strokeWidth={1.7} />
        </IconBtn>
        {mode === 'edit' ? (
          <IconBtn>
            <History className="size-[15px]" strokeWidth={1.8} />
          </IconBtn>
        ) : (
          <span
            data-t="status"
            className="flex h-[36px] items-center gap-[6px] rounded-[6px] px-[12px] text-[13px] font-medium transition-[background,color,transform] duration-500"
            style={{ background: st.bg, color: st.fg, transform: statusPressed ? 'scale(1.08)' : undefined }}
          >
            {status} <ChevronDown className="size-[13px]" strokeWidth={2} />
          </span>
        )}
        <IconBtn>
          <Printer className="size-[15px]" strokeWidth={1.8} />
        </IconBtn>
        <Btn>
          <Download className="size-[14px]" strokeWidth={1.8} /> Download
        </Btn>
        {mode === 'edit' ? (
          <Btn t="save" kind="primary" pressed={saving} style={{ minWidth: 124 }}>
            {saving ? <Spinner size={14} /> : saved ? 'Saved ✓' : 'Save Changes'}
          </Btn>
        ) : (
          <Btn kind="primary">
            <Pencil className="size-[13px]" strokeWidth={1.8} /> Edit Invoice
          </Btn>
        )}
        <IconBtn>
          <MoreHorizontal className="size-[15px]" strokeWidth={1.8} />
        </IconBtn>
      </span>
    </div>
  );
}
