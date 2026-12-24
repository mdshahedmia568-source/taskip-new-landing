'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Bold,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Code,
  Columns3,
  Ellipsis,
  Filter,
  GripVertical,
  Italic,
  Link,
  MessageCircle,
  PaintBucket,
  Palette,
  Plus,
  Search,
  SquareArrowOutUpRight,
  Strikethrough,
  Underline,
  X,
} from 'lucide-react';
import { CURSOR_HIDDEN, Caret, Spinner, at, clickOn, useScript } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { P, Stage, pa, scrolled } from './PortalAppParts';
import { Overlay, POP, cap } from './ProjectAppScreens';
import { useCur, type Click } from './ProjectStepScreens';

/*
 * The Documents hero, drawn from the live Taskip app (app.taskip.net, Documents) at a 1600px wide
 * viewport: the document list, the three-step Create Document dialog, the document editor with the
 * "Business Sales Proposal" template, the Share Document dialog and Save. People are samples.
 */

const muted: CSSProperties = { color: K.muted };
const line: CSSProperties = { borderColor: K.line };
const INK = '#373530';

/* ── The app's own icons (Tabler) ── */

export const Ico = ({ d, size = 16, sw = 2, style }: { d: string[]; size?: number; sw?: number; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className="shrink-0" style={style}>
    {d.map((p) => (
      <path key={p} d={p} />
    ))}
  </svg>
);
export const FILE = ['M14 3v4a1 1 0 0 0 1 1h4', 'M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z', 'M9 9l1 0', 'M9 13l6 0', 'M9 17l6 0'];
export const TEMPLATE = ['M4 4m0 1a1 1 0 0 1 1 -1h14a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-14a1 1 0 0 1 -1 -1z', 'M4 12m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z', 'M14 12l6 0', 'M14 16l6 0', 'M14 20l6 0'];
export const BACK = ['M5 12l14 0', 'M5 12l6 6', 'M5 12l6 -6'];
export const CAL = ['M4 5m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z', 'M16 3l0 4', 'M8 3l0 4', 'M4 11l16 0'];
export const MINUS = ['M5 12l14 0'];
export const PLUS = ['M12 5l0 14', 'M5 12l14 0'];
export const FULL = ['M4 8v-2a2 2 0 0 1 2 -2h2', 'M4 16v2a2 2 0 0 0 2 2h2', 'M16 4h2a2 2 0 0 1 2 2v2', 'M16 20h2a2 2 0 0 0 2 -2v-2'];
export const KEYS = ['M2 6m0 2a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2z', 'M6 10l0 .01', 'M10 10l0 .01', 'M14 10l0 .01', 'M18 10l0 .01', 'M6 14l0 .01', 'M18 14l0 .01', 'M10 14l4 .01'];
const USER_PLUS = ['M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0', 'M16 19h6', 'M19 16v6', 'M6 21v-2a4 4 0 0 1 4 -4h4'];
export const EDIT = ['M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1', 'M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z', 'M16 5l3 3'];

/* ── The document list ── */

const TITLE = 'Business Sales Proposal';
const DOCS = ['Website Redesign Proposal', 'SEO Retainer Proposal', 'Brand Identity Proposal', 'Mobile App Proposal', 'Content Marketing Proposal', 'Online Store Proposal'];
type Tag = 'Proposal' | 'Self Signed' | 'Sign by Others';
export type DocRow = { n: string; tag: Tag; exp?: string };
const PROPOSALS: DocRow[] = DOCS.map((n) => ({ n, tag: 'Proposal' }));
const Box = () => <span className="block h-4 w-4 rounded border" style={line} />;

export function DocList({ rows = PROPOSALS, q = '', typing }: { rows?: DocRow[]; q?: string; typing?: boolean }) {
  const end = 239 + rows.length * 49 + 27;
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={308} y={93} className="text-[24px] leading-8 font-semibold">
        Documents
      </At>
      <At x={308} y={139} w={320} h={38} t="search" className="flex items-center gap-2 rounded-md border px-[9px] text-[14px]" style={{ ...line, ...muted }}>
        <Search size={15} strokeWidth={1.75} />
        {q || typing ? (
          <span style={{ color: K.fg }}>
            {q}
            <Caret on={!!typing} />
          </span>
        ) : (
          'Search documents'
        )}
      </At>
      <At x={1200.9} y={138} w={80.8} h={40} t="filter" className="flex items-center gap-2 rounded-md border px-3 text-[13px]" style={{ ...line, ...muted }}>
        <Filter size={16} strokeWidth={1.75} />
        Filter
      </At>
      <At x={1289.7} y={138} w={109.1} h={40} className="flex items-center gap-2 rounded-md border px-3 text-[14px] font-medium" style={line}>
        <Columns3 size={16} strokeWidth={1.75} />
        Columns
      </At>
      <At x={1406.8} y={137} w={173.2} h={42} t="create" className="flex items-center justify-center gap-1.5 rounded-lg text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
        <Plus size={16} strokeWidth={2} />
        Create Document
      </At>
      <At x={308} y={203} w={1272} h={36} className="border-b" style={line}>
        <At x={12} y={8}>
          <Box />
        </At>
        {(
          [
            ['Name', 56],
            ['Status', 620],
            ['Shared With', 766],
            ['Expired At', 966],
            ['Actions', 1212],
          ] as [string, number][]
        ).map(([l, x]) => (
          <At key={l} x={x} y={10} className={cap} style={muted}>
            {l}
          </At>
        ))}
      </At>
      {rows.map((d, i) => (
        <At key={d.n} x={308} y={239 + i * 49} w={1272} h={49} className={i ? 'border-t' : ''} style={line}>
          <At x={12} y={15}>
            <Box />
          </At>
          <At x={56} y={13} className="flex h-[22px] items-center gap-3 text-[14px] whitespace-nowrap">
            {d.n}
            <span className="flex h-[22px] items-center rounded-md px-2 text-[12px] font-medium" style={d.tag === 'Self Signed' ? { background: 'rgba(245,159,10,.1)', color: K.warn } : { background: K.infoBg, color: K.info }}>
              {d.tag}
            </span>
            <SquareArrowOutUpRight size={15} strokeWidth={1.9} style={{ color: P }} />
          </At>
          <At x={620} y={13} className="flex h-[22px] items-center rounded-md px-2 text-[12px] font-medium" style={{ background: K.okBg, color: K.ok }}>
            Public
          </At>
          <At x={766} y={15} className="text-[12px] leading-[18px]">
            N/A
          </At>
          <At x={966} y={d.exp ? 14 : 15} className={d.exp ? 'text-[14px] leading-5 whitespace-nowrap' : 'text-[12px] leading-[18px]'}>
            {d.exp ?? 'N/A'}
          </At>
          <At x={1139} y={12} w={24} h={24} t={`more-${i}`} className="flex items-center justify-center rounded-[5px] border" style={line}>
            <Ellipsis size={12} />
          </At>
        </At>
      ))}
      <At x={308} y={end} w={1272} h={48} className="border-t text-[12.5px]" style={{ ...line, ...muted }}>
        <At x={16} y={14}>
          1–{rows.length} of {rows.length}
        </At>
        <At x={934} y={14} className="whitespace-nowrap">
          Rows per page
        </At>
        <At x={1031} y={10} w={53} h={28} className="flex items-center gap-1.5 rounded-md border bg-white pl-2 font-medium" style={{ ...line, color: K.fg }}>
          10 <ChevronDown size={16} strokeWidth={1.75} style={muted} />
        </At>
        {[ChevronsLeft, ChevronLeft, null, ChevronRight, ChevronsRight].map((I, i) => (
          <At key={i} x={1100 + i * 32} y={10} w={28} h={28} className="flex items-center justify-center rounded-md border" style={{ borderColor: I ? K.line : 'transparent', background: I ? undefined : K.soft }}>
            {I ? (
              <I size={14} strokeWidth={1.75} />
            ) : (
              <span className="font-semibold" style={{ color: K.fg }}>
                1
              </span>
            )}
          </At>
        ))}
      </At>
    </div>
  );
}

/* ── Create Document ── */

type Step = 1 | 2 | 3;
type Form = { hot: string | null; cal: boolean; date: string; busy: boolean };
const FORM: Form = { hot: null, cal: false, date: '', busy: false };
const TITLES: Record<Step, [string, number]> = { 1: ['What would you like to create?', 392], 2: ['How would you like to start?', 682], 3: ['Almost there!', 412] };

export function Steps({ step }: { step: Step }) {
  return (
    <>
      {['Details', 'Content', 'Details'].map((l, i) => {
        const n = i + 1;
        const done = n < step;
        const on = n === step;
        const x = 286.7 + i * 83.3;
        return (
          <span key={i}>
            <At x={x} y={69} w={28} h={28} className="flex items-center justify-center rounded-full text-[12px] font-semibold" style={{ background: on ? P : done ? pa(15) : K.soft, color: on ? K.onPri : done ? P : K.muted }}>
              {done ? <Check size={14} strokeWidth={2} /> : n}
            </At>
            <At x={x - 16} y={101} w={60} className="text-center text-[10px] leading-[15px] font-medium" style={{ color: on ? P : done ? pa(70) : K.muted }}>
              {l}
            </At>
            {i < 2 && <At x={x + 34.5} y={83} w={40} h={2} style={{ background: done ? pa(30) : K.soft }} />}
          </span>
        );
      })}
    </>
  );
}

export const FootBtn = ({ x, y, w, primary, t, dim, children }: { x: number; y: number; w: number; primary?: boolean; t?: string; dim?: boolean; children: ReactNode }) => (
  <At x={x} y={y} w={w} h={42} t={t} className="flex items-center justify-center gap-3 rounded-lg border text-[14px] font-medium whitespace-nowrap" style={{ borderColor: primary ? 'transparent' : K.line, background: primary ? P : K.bg, color: primary ? K.onPri : K.fg, opacity: dim ? 0.7 : 1 }}>
    {children}
  </At>
);

function Calendar() {
  const cells = [29, 30, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2];
  return (
    <At x={259} y={316} w={250} h={295} className="z-10 rounded-md border" style={POP}>
      <ChevronLeft size={16} strokeWidth={1.75} className="absolute" style={{ left: 20, top: 20 }} />
      <ChevronRight size={16} strokeWidth={1.75} className="absolute" style={{ left: 212, top: 20 }} />
      <span className="absolute w-full text-center text-[14px] leading-5 font-medium" style={{ top: 18 }}>
        December 2026
      </span>
      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d, i) => (
        <span key={d} className="absolute w-8 text-center text-[12.8px] leading-[21px]" style={{ left: 12 + i * 32, top: 60, ...muted }}>
          {d}
        </span>
      ))}
      {cells.map((n, i) => {
        const past = i < 25;
        return (
          <span
            key={i}
            data-t={i === 32 ? 'day' : undefined}
            className="absolute flex h-8 w-8 items-center justify-center rounded-md text-[14px]"
            style={{ left: 12 + (i % 7) * 32, top: 89 + Math.floor(i / 7) * 40, color: past || i > 32 ? K.muted : K.fg, opacity: past ? 0.4 : 1, background: i === 25 ? '#EEECE8' : undefined }}
          >
            {n}
          </span>
        );
      })}
    </At>
  );
}

function CreateDialog({ step, f }: { step: Step; f: Form }) {
  const [title, h] = TITLES[step];
  const card = (hot: boolean): CSSProperties => ({ borderColor: hot ? P : K.line, background: hot ? pa(5) : undefined });
  const footY = h - 67;
  return (
    <>
      <Overlay />
      <At x={416} y={(956 - h) / 2} w={768} h={h} className="z-40 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
        <At x={24} y={24} className="text-[20px] leading-5 font-semibold tracking-[-.02em]">
          {title}
        </At>
        <X size={16} strokeWidth={1.75} className="absolute" style={{ left: 734, top: 16, ...muted }} />
        <Steps step={step} />
        {step === 1 &&
          (
            [
              ['Document', 'Create a standard document, SOW, or contract'],
              ['Proposal', 'Create a proposal for your client'],
            ] as const
          ).map(([l, d], i) => {
            const hot = f.hot === l;
            return (
              <At key={l} x={24 + i * 367} y={155} w={351} h={136} t={`k-${l}`} className="flex flex-col items-center rounded-lg border pt-6 transition-colors" style={card(hot)}>
                <Ico d={FILE} size={32} sw={1.9} style={{ color: hot ? P : K.muted }} />
                <span className="mt-3 text-[14px] leading-5 font-semibold">{l}</span>
                <span className="mt-1 text-[12px] leading-[18px]" style={muted}>
                  {d}
                </span>
              </At>
            );
          })}
        {step === 2 && (
          <>
            <At x={24} y={155} w={718} h={39} className="border-b" style={line} />
            <At x={24} y={155} w={145.5} h={39} className="flex items-center justify-center gap-2 border-b-2 text-[14px] font-medium" style={{ borderColor: P, color: P }}>
              <Ico d={TEMPLATE} sw={1.8} />
              Use Template
            </At>
            <At x={24} y={210} w={718} h={40} className="flex items-center rounded-md border bg-white px-3 text-[14px]" style={{ ...line, ...muted, boxShadow: INPUT_SHADOW }}>
              Search templates...
            </At>
            <At x={24} y={262} className="text-[14px] leading-5" style={muted}>
              Start from a template, or start with a blank proposal
            </At>
            {['Create New', TITLE, 'Web Development Project Proposal', 'Digital Marketing Retainer Proposal'].map((l, i) => {
              const hot = f.hot === l;
              return (
                <At key={l} x={24 + (i % 3) * 242} y={294 + Math.floor(i / 3) * 149} w={230} h={137} t={`tpl-${l}`} className="overflow-hidden rounded-lg border text-[12px] leading-[19.5px] font-medium transition-colors" style={{ borderColor: hot ? P : K.line, boxShadow: hot ? '0 4px 6px -1px rgba(0,0,0,.1)' : undefined }}>
                  {i ? (
                    <>
                      <span className="flex h-24 items-center justify-center" style={{ background: pa(5), color: hot ? P : pa(70) }}>
                        <Ico d={FILE} size={34} sw={1.9} />
                      </span>
                      <span className="block px-3 pt-[9px]">{l}</span>
                    </>
                  ) : (
                    <>
                      <span className="absolute flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed" style={{ left: 94, top: 28, ...line }}>
                        <Ico d={PLUS} size={20} sw={1.75} />
                      </span>
                      <span className="absolute w-full text-center" style={{ top: 105 }}>
                        {l}
                      </span>
                    </>
                  )}
                </At>
              );
            })}
          </>
        )}
        {step === 3 && (
          <>
            <At x={24} y={159} className="text-[14px] leading-[17px] font-medium">
              Name
            </At>
            <At x={24} y={185} w={718} h={40} className="flex items-center rounded-md border bg-white px-3 text-[14px]" style={{ ...line, boxShadow: INPUT_SHADOW }}>
              {TITLE}
            </At>
            <At x={24} y={245} className="text-[14px] leading-[17px] font-medium">
              Expiry Date (Optional)
            </At>
            <At x={24} y={271} w={718} h={40} t="expiry" className="flex items-center gap-4 rounded-md border px-4 text-[14px]" style={{ ...line, background: f.cal ? '#EEECE8' : '#fff', color: f.date ? K.fg : K.muted }}>
              <Ico d={CAL} sw={1.75} />
              {f.date || 'Select expiry date'}
            </At>
            {f.cal && <Calendar />}
          </>
        )}
        <At x={24} y={footY - 17} w={718} h={1} style={{ background: K.line }} />
        {step > 1 && (
          <FootBtn x={24} y={footY} w={95}>
            <Ico d={BACK} sw={1.75} />
            Back
          </FootBtn>
        )}
        <FootBtn x={step === 3 ? 508 : 584} y={footY} w={81}>
          Cancel
        </FootBtn>
        <FootBtn x={step === 3 ? 602 : 677} y={footY} w={step === 3 ? 140 : 65} primary dim={step < 3 || f.busy} t="submit">
          {step === 3 ? f.busy ? 'Creating...' : 'Create Proposal' : 'Next'}
        </FootBtn>
      </At>
    </>
  );
}

/* ── The document ── */

const COMPANY = 'Brightline Studio';
const CLIENT = 'Bloom Café';
const SUMMARY = `We are pleased to present this proposal to ${CLIENT}. ${COMPANY} specializes in website design and online ordering for local businesses. This proposal outlines how we can help you achieve more online orders through our website redesign.`;
type Sel = 'company' | 'client' | 'summary' | null;
type Doc = { company: string; client: string; summary: string | null; sel: Sel; typing: Sel };
const DOC: Doc = { company: '[Your Company Name]', client: '[Client Name]', summary: null, sel: null, typing: null };
const DOC_END: Doc = { ...DOC, company: COMPANY, client: CLIENT, summary: SUMMARY };

const FORMAT = [Bold, Italic, Underline, Strikethrough, Code, Palette, PaintBucket, Link, MessageCircle];

/** The dark bar over selected text. */
function FormatBar({ x, y }: { x: number; y: number }) {
  return (
    <At x={x - 184} y={y - 48} w={368} h={32} className="z-10 flex rounded-md" style={{ background: '#312E2B', color: '#F2F1ED', boxShadow: '0 10px 15px -3px rgba(0,0,0,.2)', animation: 'svc-fade .15s ease-out' }}>
      {FORMAT.map((I, i) => (
        <span key={i} className="flex flex-1 items-center justify-center" style={{ borderLeft: i ? '1px solid rgba(255,255,255,.14)' : undefined }}>
          <I size={15} strokeWidth={1.9} />
        </span>
      ))}
      <span className="absolute h-2 w-2 rotate-45" style={{ left: 180, bottom: -4, background: '#312E2B' }} />
    </At>
  );
}

const H2 = ({ y, children }: { y: number; children: ReactNode }) => (
  <At x={72} y={y} w={750} className="text-[26px] leading-[33.8px] font-bold tracking-[-.01em]">
    {children}
  </At>
);
const Para = ({ y, children, t }: { y: number; children: ReactNode; t?: string }) => (
  <At x={72} y={y} w={750} t={t} className="text-[16px] leading-[26px]">
    {children}
  </At>
);
const Li = ({ y, n, children }: { y: number; n?: number; children: ReactNode }) => (
  <>
    {n ? (
      <At x={72} y={y + 3} w={19} className="text-right text-[14px] leading-5 font-medium" style={muted}>
        {n}.
      </At>
    ) : (
      <At x={81} y={y + 11} w={6} h={6} className="rounded-full" style={{ background: K.muted }} />
    )}
    <At x={104} y={y} w={718} className="text-[16px] leading-[26px]">
      {children}
    </At>
  </>
);
const Sheet = ({ y, children }: { y: number; children: ReactNode }) => (
  <At x={494} y={y} w={896} h={1056} className="border" style={{ ...line, background: '#FBFAF9', color: INK, boxShadow: '0 2px 8px rgba(0,0,0,.1)' }}>
    {children}
  </At>
);
const PageNo = ({ y, n }: { y: number; n: number }) => (
  <At x={0} y={y} w={894} className="text-center text-[11px] leading-[19px]" style={{ color: '#999' }}>
    Page {n} of 2
  </At>
);

function Editor({ d, y, busy }: { d: Doc; y: number; busy: boolean }) {
  const mark = (k: Sel) => (d.sel === k ? { background: '#C9DDF7' } : undefined);
  const row = d.sel === 'summary' || d.typing === 'summary' ? 272 : 154;
  return (
    <div className="absolute inset-0" style={{ background: K.soft, animation: 'svc-fade .3s ease-out' }}>
      <div className="absolute inset-0" style={scrolled(y)}>
        <Sheet y={150}>
          <At x={72} y={96} w={750} className="text-center text-[28px] leading-[36.4px] font-bold tracking-[-.01em]">
            {TITLE}
          </At>
          {(d.sel || d.typing) && (
            <At x={20} y={row} className="flex gap-2" style={muted}>
              <GripVertical size={16} />
              <Ellipsis size={16} />
            </At>
          )}
          <Para y={148}>
            Prepared by:{' '}
            <span data-t="company" style={mark('company')}>
              {d.company}
              <Caret on={d.typing === 'company'} />
            </span>{' '}
            | Date: [Date] | Prepared for:{' '}
            <span data-t="client" style={mark('client')}>
              {d.client}
              <Caret on={d.typing === 'client'} />
            </span>
          </Para>
          {d.sel === 'company' && <FormatBar x={250} y={151} />}
          {d.sel === 'client' && <FormatBar x={610} y={151} />}
          {d.sel === 'summary' && <FormatBar x={440} y={243} />}
          <H2 y={190}>Executive Summary</H2>
          <Para y={240} t="summary">
            <span style={mark('summary')}>
              {d.summary ?? "We are pleased to present this proposal to [Client Name]. [Your Company Name] specializes in [brief description of your business]. This proposal outlines how we can help you achieve [client's key goal] through our [product/service offering]."}
              <Caret on={d.typing === 'summary'} />
            </span>
          </Para>
          <H2 y={334}>The Problem We Solve</H2>
          <Para y={384}>Based on our understanding of your needs, [Client Name] is currently facing the following challenges:</Para>
          <Li y={452}>[Challenge 1: e.g., inefficient manual processes increasing operational costs]</Li>
          <Li y={490}>[Challenge 2: e.g., lack of visibility into key business metrics]</Li>
          <Li y={528}>[Challenge 3: e.g., difficulty scaling to meet growing customer demand]</Li>
          <H2 y={566}>Our Proposed Solution</H2>
          <Para y={616}>[Describe your product or service and how it directly addresses the client&apos;s challenges. Focus on outcomes and benefits, not just features.]</Para>
          <H2 y={684}>Scope of Work</H2>
          {[1, 2, 3].map((n) => (
            <Li key={n} n={n} y={692 + n * 38}>
              [Deliverable {n}: description and acceptance criteria]
            </Li>
          ))}
          <H2 y={844}>Investment &amp; Pricing</H2>
          <Para y={893}>Package: [Package Name] — $[Amount] / [billing period]</Para>
          <At x={0} y={958} w={894} h={1} style={{ background: K.line, opacity: 0.6 }} />
          <PageNo y={997} n={1} />
        </Sheet>
        <Sheet y={1230}>
          <PageNo y={38} n={2} />
          <At x={0} y={95} w={894} h={1} style={{ background: K.line, opacity: 0.6 }} />
          {[1, 2, 3].map((n) => (
            <Li key={n} y={58 + n * 38}>
              [Included item {n}]
            </Li>
          ))}
          <H2 y={210}>Why Choose Us</H2>
          <Li y={256}>[Differentiator 1: e.g., 10+ years of industry experience]</Li>
          <Li y={294}>[Differentiator 2: e.g., dedicated account manager and 24/7 support]</Li>
          <Li y={332}>[Differentiator 3: e.g., proven results with 200+ satisfied clients]</Li>
          <H2 y={370}>Next Steps</H2>
          <Para y={420}>To move forward, simply review this proposal and sign below. We are available for a call at your convenience to answer any questions. This proposal is valid until [Expiry Date].</Para>
          <Para y={480}>Contact: [Your Name] | [Email] | [Phone]</Para>
        </Sheet>
      </div>
      <At x={288} y={73} w={1312} h={53} className="border-b text-[12px]" style={{ ...line, background: K.bg, ...muted }}>
        <Ico d={BACK} sw={1.9} style={{ position: 'absolute', left: 22, top: 18 }} />
        <At x={52} y={16} className="text-[14px] leading-5 font-semibold">
          {TITLE}
        </At>
        <Ico d={MINUS} size={14} style={{ position: 'absolute', left: 903.5, top: 19 }} />
        <At x={926.5} y={12} w={50.4} h={28} className="flex items-center justify-center rounded border font-medium" style={line}>
          100%
        </At>
        <Ico d={PLUS} size={14} style={{ position: 'absolute', left: 986, top: 19 }} />
        <At x={1011} y={17} className="leading-[18px]">
          2p
        </At>
        <At x={1031.6} y={18} w={1} h={16} style={{ background: K.line }} />
        <Ico d={FULL} size={14} style={{ position: 'absolute', left: 1045.6, top: 19 }} />
        <Ico d={KEYS} size={14} style={{ position: 'absolute', left: 1075.6, top: 19 }} />
        <At x={1104.6} y={10} w={75.3} h={32} t="share" className="flex items-center justify-center gap-1.5 rounded border font-medium" style={line}>
          <Ico d={USER_PLUS} size={14} />
          Share
        </At>
        <At x={1186} y={10} w={busy ? undefined : 72.1} h={32} t="save" className="flex items-center justify-center gap-1.5 rounded-lg px-2.5 font-medium whitespace-nowrap" style={{ background: P, color: K.onPri, ...(busy ? { left: undefined, right: 54, opacity: 0.8 } : {}) }}>
          {busy ? <Spinner size={13} /> : <Ico d={EDIT} />}
          {busy ? 'Saving...' : 'Save'}
        </At>
        <At x={1264} y={10} w={32} h={32} className="flex items-center justify-center rounded border" style={line}>
          <Ellipsis size={16} />
        </At>
      </At>
    </div>
  );
}

/* ── Share Document ── */

type Who = { n: string; e: string; off?: boolean };
const TEAM: Who[] = [
  { n: 'Ava Brooks', e: 'ava@brightline.example' },
  { n: 'Ethan Cole', e: 'ethan@brightline.example' },
  { n: 'Lucas Hart', e: 'lucas@brightline.example' },
  { n: 'Mia Torres', e: 'mia@brightline.example' },
  { n: 'Noah Kim', e: 'noah@brightline.example' },
];
const CLIENTS: Who[] = [
  { n: 'Emma Carter', e: 'emma@bloomcafe.example' },
  { n: 'Sofia Lane', e: 'sofia@lanedental.example' },
  { n: 'Oliver Grant', e: 'oliver@peakfit.example', off: true },
  { n: 'Liam Porter', e: 'liam@porterlaw.example', off: true },
];
const FACE: Record<string, string> = { A: '#DCFCE7', E: '#FEF9C3', L: '#E0E7FF', M: '#EDE9FE', N: '#F3E8FF', S: '#FFEDD5', O: '#FFEDD5' };
const ACCESS = ['Full Access', 'Can Edit', 'View Only', 'Comment Only'];
type Share = { tab: 'Team Member' | 'Client'; pop: boolean; access: string; busy: boolean };
const SHARE: Share = { tab: 'Team Member', pop: false, access: 'View Only', busy: false };

function ShareDialog({ s }: { s: Share }) {
  const client = s.tab === 'Client';
  const h = client ? 477 : 436;
  const top = client ? 211 : 170;
  return (
    <>
      <Overlay />
      <At x={544} y={(956 - h) / 2} w={512} h={h} className="z-40 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' }}>
        <At x={24} y={24} className="text-[20px] leading-5 font-semibold tracking-[-.02em]">
          Share Document
        </At>
        <X data-t="close" size={16} strokeWidth={1.75} className="absolute" style={{ left: 478, top: 16, ...muted }} />
        <At x={24} y={50} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
          Give a team, a team member, or a client access to this document.
        </At>
        {['Team Member', 'Client', 'Team'].map((t, i) => (
          <At key={t} x={24 + i * 154} y={87} w={154} h={34} t={`st-${t}`} className="flex items-center justify-center border-b-2 text-[14px] font-medium" style={{ borderColor: t === s.tab ? P : 'transparent', color: t === s.tab ? P : K.fg }}>
            {t}
          </At>
        ))}
        <At x={24} y={130} w={462} h={32} className="flex items-center gap-2 rounded-md border bg-white px-2.5 text-[14px]" style={{ ...line, ...muted }}>
          <Search size={14} strokeWidth={1.75} />
          {client ? 'Search clients' : 'Search team members'}
        </At>
        {client && (
          <At x={24} y={170} w={462} className="text-[11px] leading-[16.5px]" style={muted}>
            Clients need portal access to open a shared document. Turn it on from the client&apos;s record.
          </At>
        )}
        <At x={24} y={top} w={458} h={h - top - 25} className="overflow-hidden">
          {(client ? CLIENTS : TEAM).map((p, i) => (
            <div key={p.n} className="relative" style={{ height: p.off ? 71.5 : 55, borderTop: i ? `1px solid ${K.line}` : undefined }}>
              <div className="absolute inset-0 flex items-center" style={{ opacity: p.off ? 0.6 : 1 }}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[16px] font-medium" style={{ background: FACE[p.n[0]], color: '#374151' }}>
                  {p.n[0]}
                </span>
                <span className="ml-2 min-w-0 flex-1">
                  <span className="block text-[14px] leading-5 font-medium">{p.n}</span>
                  <span className="block text-[12px] leading-[18px]" style={muted}>
                    {p.e}
                  </span>
                  {p.off && (
                    <span className="block text-[11px] leading-[16.5px] font-medium" style={{ color: '#F59F0A' }}>
                      No portal access
                    </span>
                  )}
                </span>
                <span data-t={i ? undefined : 'access'} className="flex h-8 w-[130px] items-center justify-between rounded-md border bg-white px-3 text-[12px]" style={line}>
                  {client && !i ? s.access : 'View Only'}
                  <ChevronDown size={16} strokeWidth={1.75} style={muted} />
                </span>
                <span data-t={i ? undefined : 'give'} className="ml-1 flex h-8 w-[53px] items-center justify-center rounded text-[12px] font-medium" style={{ background: P, color: K.onPri }}>
                  {client && !i && s.busy ? <Spinner size={13} /> : 'Share'}
                </span>
              </div>
            </div>
          ))}
        </At>
        {s.pop && (
          <At x={295} y={258} w={134} h={130} className="z-10 rounded-md border p-1" style={POP}>
            {ACCESS.map((a) => (
              <span key={a} data-t={`a-${a}`} className="flex h-[30px] items-center gap-2 rounded px-[7px] text-[12px] whitespace-nowrap" style={{ background: a === s.access ? '#EEECE8' : undefined }}>
                <span className="w-4">{a === s.access && <Check size={16} strokeWidth={1.9} />}</span>
                {a}
              </span>
            ))}
          </At>
        )}
      </At>
    </>
  );
}

/* ── The film ── */

type St = { page: 'list' | 'doc'; step: Step | null; f: Form; doc: Doc; y: number; share: Share | null; saving: boolean; toast: string | null };
const START: St = { page: 'list', step: null, f: FORM, doc: DOC, y: 0, share: null, saving: false, toast: null };
const END: St = { ...START, page: 'doc', doc: DOC_END };

export function DocHeroScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<St>(END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<St>) => setS((o) => ({ ...o, ...p }));
  const form = (p: Partial<Form>) => setS((o) => ({ ...o, f: { ...o.f, ...p } }));
  const doc = (p: Partial<Doc>) => setS((o) => ({ ...o, doc: { ...o.doc, ...p } }));
  const share = (p: Partial<Share>) => setS((o) => ({ ...o, share: { ...(o.share ?? SHARE), ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      /** Drags over `id` from its first to its last character. */
      const select = async (id: 'company' | 'client') => {
        const half = id === 'company' ? 84 : 50;
        const a = at(ref.current, id, -half);
        const b = at(ref.current, id, half);
        setCur({ ...a, down: false, shown: true });
        await k.wait(700);
        setCur({ ...a, down: true, shown: true });
        await k.wait(120);
        setCur({ ...b, down: true, shown: true });
        await k.wait(450);
        doc({ sel: id });
        await k.wait(200);
        setCur({ ...b, down: false, shown: true });
        await k.wait(800);
      };
      // The documents page.
      await k.wait(1300);
      // Create a document: type, template, details.
      await click('create');
      set({ step: 1 });
      await k.wait(1000);
      await click('k-Proposal', { hold: 120 });
      form({ hot: 'Proposal' });
      await k.wait(400);
      set({ step: 2, f: FORM });
      await k.wait(1300);
      await click(`tpl-${TITLE}`, { hold: 120 });
      form({ hot: TITLE });
      await k.wait(450);
      set({ step: 3, f: FORM });
      await k.wait(900);
      await click('expiry', { travel: 500, dx: -200 });
      form({ cal: true });
      await k.wait(700);
      await click('day', { travel: 500 });
      form({ cal: false, date: '31 Dec, 2026' });
      await k.wait(700);
      await click('submit', { travel: 500 });
      form({ busy: true });
      await k.wait(900);
      // The document itself: fill in the template.
      set({ page: 'doc', step: null, f: FORM });
      await k.wait(1500);
      await select('company');
      doc({ sel: null, typing: 'company' });
      await k.type((company) => doc({ company }), COMPANY, 45);
      await k.wait(300);
      doc({ typing: null });
      await select('client');
      doc({ sel: null, typing: 'client' });
      await k.type((client) => doc({ client }), CLIENT, 55);
      await k.wait(300);
      doc({ typing: null });
      await click('summary', { travel: 450, dx: -120 });
      doc({ sel: 'summary' });
      await k.wait(800);
      doc({ sel: null, typing: 'summary' });
      await k.type((summary) => doc({ summary }), SUMMARY, 13);
      await k.wait(500);
      doc({ typing: null });
      // Read it through.
      set({ y: 560 });
      await k.wait(1500);
      set({ y: 1120 });
      await k.wait(1700);
      set({ y: 0 });
      await k.wait(1000);
      // Share it with the client.
      await click('share');
      share(SHARE);
      await k.wait(1100);
      await click('st-Client', { travel: 500 });
      share({ tab: 'Client' });
      await k.wait(900);
      await click('access', { travel: 500 });
      share({ pop: true });
      await k.wait(700);
      await click('a-Comment Only', { travel: 450 });
      share({ pop: false, access: 'Comment Only' });
      await k.wait(500);
      await click('give', { travel: 450 });
      share({ busy: true });
      await k.wait(900);
      share({ busy: false });
      await k.wait(350);
      await click('close', { travel: 500 });
      set({ share: null });
      await k.wait(500);
      // Save.
      await click('save', { travel: 600 });
      set({ saving: true });
      await k.wait(900);
      set({ saving: false, toast: 'Changes saved' });
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Documents']} toast={s.toast} cur={cur}>
        {s.page === 'list' ? <DocList /> : <Editor d={s.doc} y={s.y} busy={s.saving} />}
        {s.step && <CreateDialog key={s.step} step={s.step} f={s.f} />}
        {s.share && <ShareDialog key={s.share.tab} s={s.share} />}
      </Stage>
    </div>
  );
}
