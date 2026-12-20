'use client';

import {
  AlignCenter,
  AlignLeft,
  ArrowLeft,
  Bold,
  Check,
  Clock,
  Code,
  FileUp,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Package,
  Smile,
  Sparkles,
  Strikethrough,
  Underline,
} from 'lucide-react';
import { Spinner } from '../kit';
import { Btn, Field, Input, Select, T, card } from './ui';

/* "Create Service" page of the redesigned app: steps, the Basics and Packages cards, live preview and the publish checklist. */

export type ServiceState = {
  name: string;
  category: string;
  desc: string;
  price: string;
  cover: boolean;
  focus: '' | 'name' | 'category' | 'desc' | 'price';
  scroll: boolean; // packages card scrolled into view
  publishing: boolean;
  published: boolean;
};
export const SVC = {
  name: 'Website Design & Development',
  category: 'Web Design',
  desc: 'A fast, conversion-focused website built on your brand. Strategy, design, build and launch in 14 days.',
  price: '2,500',
};
export const SVC_START: ServiceState = { name: '', category: '', desc: '', price: '', cover: false, focus: '', scroll: false, publishing: false, published: false };
export const SVC_DONE: ServiceState = { name: SVC.name, category: SVC.category, desc: SVC.desc, price: SVC.price, cover: true, focus: '', scroll: true, publishing: false, published: true };

function Tick({ on }: { on: boolean }) {
  return (
    <span
      className="flex size-[15px] shrink-0 items-center justify-center rounded-full border transition-[background,border-color] duration-300"
      style={on ? { background: T.green, borderColor: T.green, color: '#fff' } : { borderColor: '#CFCBC4' }}
    >
      {on && <Check className="size-[9px]" strokeWidth={3.2} />}
    </span>
  );
}

/** Cover art used once a cover image is "uploaded": a small website mock on a brand gradient. */
export function CoverArt() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: 'linear-gradient(135deg,#C7D7FE 0%,#E9D5FF 55%,#FCE7F3 100%)' }}>
      <div className="absolute inset-x-[14%] top-[18%] bottom-[-8%] rounded-t-[6px] bg-white shadow-[0_6px_18px_rgba(30,27,22,.18)]">
        <div className="flex gap-[3px] px-[6px] py-[5px]">
          {['#F87171', '#FBBF24', '#34D399'].map((c) => (
            <span key={c} className="size-[4px] rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="mx-[8px] mt-[2px] h-[6px] w-[55%] rounded-full" style={{ background: '#1E293B' }} />
        <div className="mx-[8px] mt-[4px] h-[4px] w-[75%] rounded-full" style={{ background: '#CBD5E1' }} />
        <div className="mx-[8px] mt-[6px] h-[9px] w-[30%] rounded-[3px]" style={{ background: T.blueHi }} />
        <div className="mx-[8px] mt-[7px] grid grid-cols-3 gap-[4px]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[16px] rounded-[3px]" style={{ background: '#EEF2FF' }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ServicePage({ s }: { s: ServiceState }) {
  const checks = [
    { l: 'Name', req: true, on: !!s.name && !s.focus.startsWith('name') },
    { l: 'A package with a price', req: true, on: !!s.price && s.focus !== 'price' },
    { l: 'Description', req: true, on: s.desc.length > 20 && s.focus !== 'desc' },
    { l: 'Category', on: !!s.category },
    { l: 'Cover Image', on: s.cover },
  ];
  const ready = checks.filter((c) => c.req).every((c) => c.on);
  const steps = [
    { l: 'Basics', on: !!s.name && !!s.desc && s.focus !== 'desc' && s.focus !== 'name' },
    { l: 'Service Packages', on: !!s.price && s.focus !== 'price' },
    { l: 'Add-ons' },
    { l: 'Delivery and Automation' },
    { l: 'Portfolio' },
    { l: 'FAQs' },
  ];
  return (
    <div className="flex h-full flex-col px-[22px] pt-[14px]">
      <p className="flex items-center gap-[6px] text-[12.5px]" style={{ color: T.muted }}>
        <ArrowLeft className="size-[13px]" strokeWidth={1.8} /> Services
      </p>
      <div className="mt-[6px] flex items-end">
        <div>
          <p className="text-[22px] font-semibold">Create Service</p>
          <p className="mt-[4px] flex items-center gap-[8px] text-[12.5px]" style={{ color: T.muted }}>
            <span
              className="rounded-[5px] px-[6px] py-[1px] text-[11.5px] font-medium transition-colors duration-500"
              style={s.published ? { background: T.greenSoft, color: '#15803D' } : { background: '#FFE7C7', color: '#9A5B13' }}
            >
              {s.published ? 'Published' : 'Draft'}
            </span>
            {s.published ? 'Live in your client portal' : s.name ? 'Autosaved just now' : 'Not saved yet'}
          </p>
        </div>
        <span className="ml-auto flex gap-[8px]">
          <Btn>Save draft</Btn>
          <Btn t="publish" kind="primary" pressed={s.publishing} style={{ minWidth: 150 }}>
            {s.publishing ? <Spinner size={14} /> : s.published ? 'Published ✓' : 'Create and publish'}
          </Btn>
        </span>
      </div>

      <div className="mt-[14px] flex min-h-0 flex-1 gap-[16px]">
        {/* Steps */}
        <div className="flex w-[128px] shrink-0 flex-col gap-[14px] pt-[10px]">
          {steps.map((st, i) => (
            <p key={st.l} className="flex items-start gap-[8px] text-[12.5px] leading-[1.3]" style={{ color: (i === 0 && !s.scroll) || (i === 1 && s.scroll) ? T.ink : T.text, fontWeight: (i === 0 && !s.scroll) || (i === 1 && s.scroll) ? 600 : 400 }}>
              <Tick on={!!st.on} />
              {st.l}
            </p>
          ))}
        </div>

        {/* Form (scrolls) */}
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div className="flex flex-col gap-[14px] transition-transform duration-700 ease-in-out" style={{ transform: s.scroll ? 'translateY(-250px)' : 'none' }}>
            <div className="flex flex-col gap-[13px] p-[16px]" style={{ ...card, border: `1px solid ${T.line}` }}>
              <div>
                <p className="text-[15px] font-semibold">Basics</p>
                <p className="text-[12.5px]" style={{ color: T.muted }}>
                  What clients see first.
                </p>
              </div>
              <Field label="Service Name">
                <Input t="name" value={s.name} placeholder="Enter service name" focus={s.focus === 'name'} caret={s.focus === 'name'} />
              </Field>
              <div className="flex gap-[10px]">
                <Field label="Service Category" className="flex-1">
                  <Select t="category" value={s.category} placeholder="Select category" focus={s.focus === 'category'} />
                </Field>
                <Field label="Service Type" className="flex-1">
                  <Select value="One-Time" />
                </Field>
              </div>
              <Field label="Service Description">
                <div data-t="desc" className="overflow-hidden rounded-[6px] border" style={{ borderColor: s.focus === 'desc' ? T.blueHi : T.line, boxShadow: s.focus === 'desc' ? '0 0 0 3px var(--app-pri-ring, rgba(37,99,235,.14))' : undefined }}>
                  <div className="flex items-center gap-[10px] border-b px-[10px] py-[7px]" style={{ background: T.soft, borderColor: T.line, color: T.muted }}>
                    {[Bold, Italic, Underline, Strikethrough, List, ListOrdered, Code, AlignLeft, AlignCenter, Link2, Smile].map((I, i) => (
                      <I key={i} className="size-[12px]" strokeWidth={1.8} />
                    ))}
                    <Sparkles className="size-[12px]" style={{ color: T.blueHi }} strokeWidth={1.8} />
                  </div>
                  <p className="h-[70px] px-[10px] py-[8px] text-[13px] leading-[1.5]" style={{ background: T.bg, color: s.desc ? T.ink : T.muted }}>
                    {s.desc || 'Write description'}
                    {s.focus === 'desc' && <span aria-hidden className="ml-px inline-block h-[14px] w-[1.5px] translate-y-[2px] motion-safe:animate-[caret_1s_steps(1)_infinite]" style={{ background: T.ink }} />}
                  </p>
                </div>
              </Field>
              <div className="flex gap-[10px]">
                <Field label="Cover Image" className="flex-1">
                  <div
                    data-t="cover"
                    className="relative flex h-[84px] flex-col items-center justify-center gap-[4px] overflow-hidden rounded-[6px] border border-dashed text-[12px]"
                    style={{ borderColor: '#CFCBC4', background: T.soft, color: T.muted }}
                  >
                    {s.cover ? (
                      <CoverArt />
                    ) : (
                      <>
                        <FileUp className="size-[16px]" strokeWidth={1.8} />
                        <span className="font-medium" style={{ color: T.text }}>
                          Drag a file
                        </span>
                      </>
                    )}
                  </div>
                </Field>
                <Field label="Currency" className="flex-1">
                  <Select value="🇺🇸 United States dollar (USD)" />
                </Field>
              </div>
            </div>

            <div className="flex flex-col gap-[12px] p-[16px]" style={{ ...card, border: `1px solid ${T.line}` }}>
              <div>
                <p className="text-[15px] font-semibold">Service Packages</p>
                <p className="text-[12.5px]" style={{ color: T.muted }}>
                  Offer one to three tiers. The catalog shows the lowest as “From”.
                </p>
              </div>
              <div className="rounded-[8px] border p-[12px]" style={{ borderColor: T.line }}>
                <p className="flex items-center gap-[8px] text-[13.5px] font-semibold">
                  <Package className="size-[14px]" style={{ color: T.blue }} strokeWidth={1.8} /> Standard
                  <span className="ml-auto rounded-[5px] px-[6px] py-[1px] text-[11px] font-medium" style={{ background: T.blueSoft, color: T.blue }}>
                    Most popular
                  </span>
                </p>
                <div className="mt-[10px] flex gap-[10px]">
                  <Field label="Price" className="flex-1">
                    <Input t="price" value={s.price ? `$ ${s.price}` : ''} placeholder="$ 0.00" focus={s.focus === 'price'} caret={s.focus === 'price'} />
                  </Field>
                  <Field label="Delivery" className="flex-1">
                    <Input value="14 days" left={<Clock className="size-[13px]" style={{ color: T.muted }} strokeWidth={1.8} />} />
                  </Field>
                </div>
                <p className="mt-[10px] flex flex-wrap gap-[6px] text-[12px]">
                  {['Up to 8 pages', 'CMS setup', '2 revision rounds', 'Launch support'].map((f) => (
                    <span key={f} className="flex items-center gap-[4px] rounded-[5px] px-[6px] py-[2px]" style={{ background: T.soft, color: T.text }}>
                      <Check className="size-[11px]" style={{ color: T.green }} strokeWidth={2.4} /> {f}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Preview + checklist */}
        <div className="flex w-[214px] shrink-0 flex-col gap-[10px]">
          <p className="text-[11px] font-semibold tracking-[.05em]" style={{ color: T.muted }}>
            PREVIEW
          </p>
          <div className="overflow-hidden rounded-[8px] border bg-white" style={{ borderColor: T.line }}>
            <div className="relative flex h-[104px] items-center justify-center" style={{ background: T.soft, color: T.muted }}>
              {s.cover ? <CoverArt /> : <ImageIcon className="size-[22px]" strokeWidth={1.5} />}
            </div>
            <div className="px-[12px] py-[10px]">
              <p className="text-[11px]" style={{ color: T.muted }}>
                One-Time{s.category ? ` · ${s.category}` : ''}
              </p>
              <p className="mt-[2px] text-[13.5px] leading-[1.3] font-semibold">{s.name || 'Service Name'}</p>
              <p className="mt-[3px] line-clamp-2 text-[11.5px] leading-[1.45]" style={{ color: T.muted }}>
                {s.desc || 'No description'}
              </p>
              <p className="mt-[6px] text-[12.5px]" style={{ color: s.price ? T.ink : T.muted }}>
                {s.price ? (
                  <>
                    From <b className="font-bold">${s.price}</b>
                  </>
                ) : (
                  'No price yet'
                )}
              </p>
            </div>
          </div>
          <div className="rounded-[8px] border bg-white p-[12px]" style={{ borderColor: T.line }}>
            <p className="flex items-center text-[13px] font-semibold">
              Ready to publish
              <span
                className="ml-auto rounded-[5px] px-[6px] py-[1px] text-[11px] font-medium transition-colors duration-500"
                style={ready ? { background: T.greenSoft, color: '#15803D' } : { background: '#FFE7C7', color: '#9A5B13' }}
              >
                {ready ? 'All set' : 'Needs work'}
              </span>
            </p>
            <div className="mt-[8px] flex flex-col gap-[7px]">
              {checks.map((c) => (
                <p key={c.l} className="flex items-center gap-[7px] text-[12px]">
                  <Tick on={c.on} />
                  <span className="min-w-0 truncate">{c.l}</span>
                  {c.req && (
                    <span className="ml-auto text-[10.5px]" style={{ color: T.faint }}>
                      Required
                    </span>
                  )}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
