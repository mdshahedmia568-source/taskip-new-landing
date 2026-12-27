'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, X } from 'lucide-react';
import { CURSOR_HIDDEN, Caret, at, clickOn, useScript } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { P, Stage, pa, scrolled } from './PortalAppParts';
import { Overlay, POP, cap } from './ProjectAppScreens';
import { useCur, type Click } from './ProjectStepScreens';
import { BACK, FILE, Ico, MINUS, PLUS } from './DocAppScreens';

/*
 * The Forms hero, drawn from the live Taskip app (app.taskip.net, Forms) at a 1600px wide viewport:
 * create a form, click and drag fields onto it, set a field up, save it, and open the public form
 * a client fills in. Names and answers are samples.
 */

const muted: CSSProperties = { color: K.muted };
const line: CSSProperties = { borderColor: K.line };
export const SHADOW = '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)';
const field: CSSProperties = { ...line, background: '#fff', boxShadow: INPUT_SHADOW };

/* ── Icons (Tabler, as in the app) ── */

const CHECK = ['M9 11l3 3l8 -8', 'M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9'];
export const SLIDERS = ['M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 6l8 0', 'M16 6l4 0', 'M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 12l2 0', 'M10 12l10 0', 'M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 18l11 0', 'M19 18l1 0'];
export const PALETTE: [string, string[]][] = [
  ['Phone', ['M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2']],
  ['Email', ['M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z', 'M3 7l9 6l9 -6']],
  ['Name', ['M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0', 'M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2']],
  ['Address', ['M3 7l6 -3l6 3l6 -3v13l-6 3l-6 -3l-6 3v-13', 'M9 4v13', 'M15 7v13']],
  ['Single Line Text', MINUS],
  ['Multiple Line Text', ['M4 6l16 0', 'M4 12l16 0', 'M4 18l12 0']],
  ['Number', ['M3 10l2 -2v8', 'M9 8h3a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 0 -1 1v2a1 1 0 0 0 1 1h3', 'M17 8h2.5a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1 -1.5 1.5h-1.5h1.5a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1 -1.5 1.5h-2.5']],
  ['Radio Group', ['M14 3l-9.371 3.749a1 1 0 0 0 -.629 .928v11.323a1 1 0 0 0 1 1h14a1 1 0 0 0 1 -1v-11a1 1 0 0 0 -1 -1h-14.5', 'M4 12h16', 'M7 12v-2', 'M17 16v.01', 'M13 16v.01']],
  ['Checkbox', CHECK],
  ['Checkbox Multiple', CHECK],
  ['Dropdown', SLIDERS],
  ['File Upload', ['M14 3v4a1 1 0 0 0 1 1h4', 'M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z', 'M12 11v6', 'M9.5 13.5l2.5 -2.5l2.5 2.5']],
  ['Line Divider', MINUS],
  ['Date Picker', ['M11.795 21h-6.795a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v4', 'M18 18m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', 'M15 3v4', 'M7 3v4', 'M3 11h16', 'M18 16.496v1.504l1 1']],
  ['Recaptcha', ['M10 9a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M4 8v-2a2 2 0 0 1 2 -2h2', 'M4 16v2a2 2 0 0 0 2 2h2', 'M16 4h2a2 2 0 0 1 2 2v2', 'M16 20h2a2 2 0 0 0 2 -2v-2', 'M8 16a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2']],
];
export const GRIP = [9, 15].flatMap((x) => [5, 12, 19].map((y) => `M${x} ${y}m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`));
export const DOTS = [5, 12, 19].map((x) => `M${x} 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`);
export const FIND = ['M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', 'M21 21l-6 -6'];
const GRID = [
  [4, 4],
  [14, 4],
  [4, 14],
  [14, 14],
].map(([x, y]) => `M${x} ${y}m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z`);
export const DESKTOP = ['M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10z', 'M7 20h10', 'M9 16v4', 'M15 16v4'];
const DOWN = ['M6 9l6 6l6 -6'];
export const OPEN = ['M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6', 'M11 13l9 -9', 'M15 4h5v5'];
export const GEAR = [
  'M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z',
  'M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0',
];
export const TWO = ['M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z', 'M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1'];
export const TRASH = ['M4 7l16 0', 'M10 11l0 6', 'M14 11l0 6', 'M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12', 'M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3'];
/** The description editor's buttons: x, y, icon. */
export const TEXT_TOOLS: [number, number, string[]][] = [
  [64, 413, ['M7 5h6a3.5 3.5 0 0 1 0 7h-6z', 'M13 12h1a3.5 3.5 0 0 1 0 7h-7v-7']],
  [100, 413, ['M7 20v-16h5.5a4 4 0 0 1 0 9h-5.5']],
  [136, 413, ['M11 5l6 0', 'M7 19l6 0', 'M14 5l-4 14']],
  [172, 413, ['M7 5v5a5 5 0 0 0 10 0v-5', 'M5 19h14']],
  [208, 413, ['M5 12l14 0', 'M16 6.5a4 2 0 0 0 -4 -1.5h-1a3.5 3.5 0 0 0 0 7h2a3.5 3.5 0 0 1 0 7h-1.5a4 2 0 0 1 -4 -1.5']],
  [244, 413, ['M7 8l-4 4l4 4', 'M17 8l4 4l-4 4', 'M14 4l-4 16']],
  [280, 413, ['M4 6l16 0', 'M4 12l10 0', 'M4 18l14 0']],
  [316, 413, ['M4 6l16 0', 'M8 12l8 0', 'M6 18l12 0']],
  [352, 413, ['M4 6l16 0', 'M10 12l10 0', 'M6 18l14 0']],
  [392, 413, ['M9 6l11 0', 'M9 12l11 0', 'M9 18l11 0', 'M5 6l0 .01', 'M5 12l0 .01', 'M5 18l0 .01']],
  [428, 413, ['M11 6h9', 'M11 12h9', 'M12 18h8', 'M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4', 'M6 10v-6l-2 2']],
  [12, 453, ['M9 15l6 -6', 'M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464', 'M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463']],
  [48, 453, ['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0', 'M9 10l.01 0', 'M15 10l.01 0', 'M9.5 15a3.5 3.5 0 0 0 5 0']],
  [84, 453, ['M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5']],
];

/* ── The form list ── */

export type FormRow = [name: string, submissions: number, created: string];
const ROWS: FormRow[] = [
  ['New Client Intake', 24, '18-Dec-2026, 10:24:16'],
  ['Website Project Brief', 17, '09-Dec-2026, 03:41:52'],
  ['Customer Feedback', 32, '27-Nov-2026, 11:08:30'],
  ['Job Application', 8, '05-Nov-2026, 05:34:07'],
  ['Discovery Call Request', 13, '21-Oct-2026, 09:15:44'],
];
const Box = () => <span className="block h-4 w-4 rounded border" style={line} />;

export function FormList({ rows = ROWS, q = '', typing }: { rows?: FormRow[]; q?: string; typing?: boolean }) {
  const end = 229 + rows.length * 44 + 28;
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={308} y={93} className="text-[24px] leading-8 font-semibold">
        Forms
      </At>
      <At x={308} y={147} w={236} h={32} t="search" className="flex items-center gap-2 rounded-[7px] border px-2 text-[13px]" style={{ ...line, ...muted }}>
        <Ico d={FIND} size={14} />
        <span style={{ color: q ? K.fg : undefined }}>
          {q || (typing ? '' : 'Search forms...')}
          <Caret on={!!typing} />
        </span>
      </At>
      <At x={1458.3} y={147} w={121.7} h={32} t="create" className="flex items-center justify-center gap-1.5 rounded-[7px] text-[13px] font-medium" style={{ background: P, color: K.onPri }}>
        <Ico d={PLUS} size={15} />
        Create Form
      </At>
      <At x={308} y={193} w={1272} h={36} className="border-b" style={line}>
        <At x={12} y={8}>
          <Box />
        </At>
        {(
          [
            ['Name', 56],
            ['Submissions', 379],
            ['Status', 600],
            ['Created At', 828],
            ['Action', 1216],
          ] as [string, number][]
        ).map(([l, x]) => (
          <At key={l} x={x} y={10} className={cap} style={muted}>
            {l}
          </At>
        ))}
      </At>
      {rows.map(([n, c, d], i) => (
        <At key={n} x={308} y={229 + i * 44} w={1272} h={44} className={`text-[14px] leading-5 ${i < rows.length - 1 ? 'border-b' : ''}`} style={line}>
          <At x={12} y={12}>
            <Box />
          </At>
          <At x={56} y={12} className="font-semibold whitespace-nowrap" style={muted}>
            {n}
          </At>
          <At x={379} y={12}>{c}</At>
          <At x={600} y={8} w={82} h={28} t={`status-${i}`} className="flex items-center justify-between rounded px-2 text-[12px] font-medium" style={{ background: K.okBg, color: K.ok }}>
            Publish
            <Ico d={DOWN} />
          </At>
          <At x={828} y={12} className="whitespace-nowrap">
            {d}
          </At>
          <At x={1220} y={14} t={`more-${i}`}>
            <Ico d={DOTS} />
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
        <At x={1030.7} y={10} w={53.3} h={28} className="flex items-center justify-between rounded-md border bg-white px-2 font-medium" style={{ ...line, color: K.fg }}>
          10
          <ChevronDown size={16} strokeWidth={1.75} />
        </At>
        {[ChevronsLeft, ChevronLeft, null, ChevronRight, ChevronsRight].map((I, i) => (
          <At key={i} x={1100 + i * 32} y={10} w={28} h={28} className={`flex items-center justify-center rounded-md font-semibold ${I ? 'border' : ''}`} style={{ ...line, background: I ? undefined : K.soft, color: I ? K.muted : K.fg }}>
            {I ? <I size={14} strokeWidth={1.75} /> : 1}
          </At>
        ))}
      </At>
    </div>
  );
}

/* ── Create form ── */

function Dialog({ title, h, children }: { title: string; h: number; children: ReactNode }) {
  return (
    <At x={544} y={(956 - h) / 2} w={512} h={h} className="z-40 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: SHADOW, animation: 'svc-pop .2s ease-out' }}>
      <At x={24} y={24} className="text-[20px] leading-5 font-semibold tracking-[-.02em] whitespace-nowrap">
        {title}
      </At>
      {children}
      <X size={16} strokeWidth={1.75} className="absolute" style={{ left: 478, top: 16, ...muted }} />
    </At>
  );
}

const StartDialog = ({ hot }: { hot: boolean }) => (
  <Dialog title="How would you like to start?" h={244}>
    {(
      [
        ['Start from scratch', 'Build your form field by field', FILE],
        ['Use a template', 'Start from 56 pre-built forms', GRID],
      ] as [string, string, string[]][]
    ).map(([l, d, icon], i) => (
      <At key={l} x={24 + i * 237} y={68} w={225} h={142} t={`start-${i}`} className="flex flex-col items-center rounded-lg border pt-5 transition-colors" style={{ borderColor: hot && !i ? P : K.line }}>
        <span className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ background: K.soft, ...muted }}>
          <Ico d={icon} size={24} />
        </span>
        <span className="mt-3 text-[14px] leading-5 font-semibold">{l}</span>
        <span className="mt-0.5 text-[12px] leading-[18px]" style={muted}>
          {d}
        </span>
      </At>
    ))}
  </Dialog>
);

export const Label = ({ x, y, children, req }: { x: number; y: number; children: ReactNode; req?: boolean }) => (
  <At x={x} y={y} className="text-[14px] leading-[17px] font-medium whitespace-nowrap">
    {children}
    {req && <span style={{ color: K.danger }}> *</span>}
  </At>
);
/** A text input: its value, or its placeholder. */
export function Input({ x, y, w, v, ph = '', on, t }: { x: number; y: number; w: number; v?: string; ph?: string; on?: boolean; t?: string }) {
  return (
    <At x={x} y={y} w={w} h={40} t={t} className="flex items-center overflow-hidden rounded-md border px-3 text-[14px] whitespace-nowrap" style={{ ...field, color: v ? K.fg : K.muted }}>
      {v || (on ? '' : ph)}
      <Caret on={!!on} />
    </At>
  );
}

export const TITLE = 'Client Project Brief';
export const ABOUT = 'Tell us about your project.';

const NewDialog = ({ title, about, on }: { title: string; about: string; on: string | null }) => (
  <Dialog title="Create New Form" h={564}>
    <Label x={24} y={80} req>
      Title
    </Label>
    <Input x={24} y={108} w={462} v={title} ph="Enter form title" on={on === 'title'} t="title" />
    <Label x={24} y={168}>Description</Label>
    <At x={24} y={196} w={462} h={286} t="about" className="rounded-lg border" style={line}>
      <At x={0} y={0} w={460} h={200} className="border-b px-6 pt-6 text-[14px] leading-5" style={{ ...line, color: about ? K.fg : K.muted }}>
        {about || (on === 'about' ? '' : 'Enter description...')}
        <Caret on={on === 'about'} />
      </At>
      <At x={12} y={204} w={40} h={40} className="flex items-center gap-1 rounded-md bg-white text-[14px]">
        H6
        <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.5 }} />
      </At>
      <At x={92} y={208} w={32} h={32} className="rounded-md" style={{ background: K.soft }} />
      {TEXT_TOOLS.map(([x, y, d]) => (
        <Ico key={d[0] + x} d={d} style={{ position: 'absolute', left: x, top: y - 197 }} />
      ))}
    </At>
    <At x={318.7} y={498} w={80.5} h={40} className="flex items-center justify-center rounded-md border bg-white text-[14px] font-medium" style={line}>
      Cancel
    </At>
    <At x={407.1} y={498} w={78.9} h={40} t="submit" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
      Submit
    </At>
  </Dialog>
);

/* ── The builder ── */

type Kind = 'Name' | 'Email' | 'Dropdown' | 'File Upload';
const HEIGHT: Record<Kind, number> = { Name: 96, Email: 106, Dropdown: 104, 'File Upload': 229 };
type Settings = { label: string; a: string; b: string; on: 'label' | 'a' | 'b' | null; scroll: number };
const DEFAULTS: Settings = { label: 'Dropdown', a: 'hello', b: 'Hi', on: null, scroll: 0 };
type Drag = { x: number; y: number; over: boolean };

const Photos = () => (
  <svg width={70} height={51} viewBox="0 0 70 51" strokeWidth={2} style={{ stroke: P, fill: pa(10), filter: 'drop-shadow(0 1px 1px rgba(0,0,0,.05))' }}>
    <path d="M6.05172 8.74695L17.2131 6.88672V40.7392L12.3018 41.7731C9.01306 42.4655 5.79705 40.3218 5.17081 37.0198L1.14319 15.7833C0.515988 12.4762 2.73148 9.30032 6.05172 8.74695Z" />
    <path d="M63.9483 8.74695L52.7869 6.88672V40.7392L57.6982 41.7731C60.9869 42.4655 64.203 40.3218 64.8292 37.0198L68.8568 15.7833C69.484 12.4762 67.2685 9.30032 63.9483 8.74695Z" />
    <rect x="17.0656" y="1" width="35.8689" height="42.7541" rx="5" style={{ fill: K.bg }} />
    <rect x="17.0656" y="1" width="35.8689" height="42.7541" rx="5" stroke="none" />
    <path d="M38.9825 33.0898C39.7832 34.011 41.2151 34.0063 42.0099 33.0801L47.2452 26.9766L52.9347 33.0986V38.7549C52.9345 41.5161 50.6959 43.7547 47.9347 43.7549H22.0656C19.3042 43.7549 17.0657 41.5162 17.0656 38.7549V35.2939L29.4728 22.1455L38.9825 33.0898Z" />
    <circle cx="39.5902" cy="14.3436" r="4.16393" />
  </svg>
);

export const IMAGES = 'jpg, jpeg, png, gif, svg, webp, bmp';
export const DropFiles = ({ x, y, w, h = 163, max = 300, types = IMAGES, note, className = '' }: { x: number; y: number; w: number; h?: number; max?: number; types?: string; note?: string; className?: string }) => (
  <At x={x} y={y} w={w} h={h} className={`flex flex-col items-center rounded-lg border-2 border-dashed px-6 pt-6 text-center text-[12px] leading-[18px] ${className}`} style={{ ...line, background: K.soft, ...muted }}>
    <Photos />
    <span className="text-[16px] leading-6 font-medium" style={{ color: 'rgba(49,46,43,.9)' }}>
      Drop your files or <span style={{ color: P }}>Browse</span>
    </span>
    <span>Click to upload file &amp; should be under {max} MB</span>
    {note && <span>{note}</span>}
    <span>Allowed File Types: {types}</span>
  </At>
);

export function Select({ x, y, w, v, ph, focus, t }: { x: number; y: number; w: number; v?: string; ph: string; focus?: boolean; t?: string }) {
  return (
    <At x={x} y={y} w={w} h={38} t={t} className="flex items-center rounded border bg-white pl-2.5 text-[16px]" style={{ borderColor: focus ? '#2684FF' : '#CCCCCC', boxShadow: focus ? '0 0 0 1px #2684FF' : undefined, color: v ? K.fg : '#808080' }}>
      <span className="flex-1">{v || ph}</span>
      <span className="h-5 w-px" style={{ background: '#CCCCCC' }} />
      <svg width={20} height={20} viewBox="0 0 20 20" className="mx-2" fill={focus ? '#666666' : '#CCCCCC'}>
        <path d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z" />
      </svg>
    </At>
  );
}

export function Palette({ hot, scroll }: { hot: string | null; scroll: number }) {
  return (
    <div className="absolute inset-0" style={scrolled(scroll)}>
      <At x={8} y={24} w={264} h={796} className="rounded-lg text-[14px] leading-5 font-medium" style={{ background: K.soft }}>
        <At x={16} y={16} w={232}>
          Click an element to add it to your form:
        </At>
        {PALETTE.map(([l, d], i) => (
          <At key={l} x={16} y={72 + i * 48} w={204} h={36} t={`el-${l}`} className="flex items-center gap-2 rounded-md border px-3 transition-colors" style={{ background: K.bg, borderColor: hot === l ? pa(50) : K.line }}>
            <Ico d={d} />
            {l}
            <span data-t={`grip-${l}`} className="absolute" style={{ left: 211, top: 7, ...muted }}>
              <Ico d={GRIP} size={20} />
            </span>
          </At>
        ))}
      </At>
    </div>
  );
}

export const Switch = ({ x, y, on }: { x: number; y: number; on?: boolean }) => (
  <At x={x} y={y} w={44} h={24} className="rounded-full" style={{ background: on ? P : K.line }}>
    <At x={on ? 22 : 2} y={2} w={20} h={20} className="rounded-full" style={{ background: K.bg, boxShadow: SHADOW }} />
  </At>
);

function FieldSettings({ f }: { f: Settings }) {
  const pri: CSSProperties = { background: P, color: K.onPri };
  return (
    <div className="absolute inset-0" style={scrolled(f.scroll)}>
      <At x={8} y={24} w={264} h={828} className="rounded-lg text-[14px] leading-5 font-medium" style={{ background: K.soft, animation: 'svc-fade .2s ease-out' }}>
        <At x={16} y={24} className="font-semibold">
          Field Settings
        </At>
        <At x={162.9} y={16} w={85.1} h={36} className="flex items-center justify-center gap-3 rounded-md" style={pri}>
          <Ico d={BACK} />
          Back
        </At>
        <At x={16} y={84} w={232} h={42} className="rounded-md" style={{ background: K.bg }}>
          <At x={4} y={4} w={112} h={34} className="flex items-center justify-center rounded" style={pri}>
            General
          </At>
          <At x={116} y={5} w={112} h={32} className="flex items-center justify-center">
            Advance
          </At>
        </At>
        <At x={16} y={142} className="font-normal uppercase" style={muted}>
          Dropdown
        </At>
        <Label x={16} y={182} req>
          Label
        </Label>
        <Input x={16} y={210} w={228} v={f.label} on={f.on === 'label'} t="f-label" />
        <Label x={16} y={270}>Placeholder</Label>
        <Input x={16} y={298} w={228} v="Select Dropdown" />
        <Label x={16} y={370} req>
          Required
        </Label>
        <Switch x={102.8} y={370} on />
        <Label x={16} y={422} req>
          Multi Select
        </Label>
        <Switch x={121.9} y={422} />
        <Label x={16} y={462}>Info Text</Label>
        <Input x={16} y={490} w={228} ph="enter info text" />
        <Label x={16} y={545}>Dropdown Item(s)</Label>
        {(['a', 'b'] as const).map((k, i) => (
          <div key={k}>
            <Input x={16} y={568 + i * 48} w={132} v={f[k]} ph="enter item info" on={f.on === k} t={`f-${k}`} />
            {[PLUS, MINUS].map((d, j) => (
              <At key={j} x={156 + j * 48} y={568 + i * 48} w={40} h={36} className="flex items-center justify-center rounded-md" style={pri}>
                <Ico d={d} />
              </At>
            ))}
          </div>
        ))}
        <Label x={16} y={676}>Default Select</Label>
        <At x={16} y={704} w={228} h={40} className="flex items-center justify-between rounded-md border bg-white px-3 font-normal" style={line}>
          -- select default value --
          <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.5 }} />
        </At>
        <At x={16} y={776} w={70.9} h={36} t="f-submit" className="flex items-center justify-center rounded-md" style={pri}>
          Submit
        </At>
        <At x={94.9} y={776} w={72.5} h={36} className="flex items-center justify-center rounded-md border bg-white" style={line}>
          Cancel
        </At>
      </At>
    </div>
  );
}

export const Zone = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <At x={x} y={y} w={w} h={h} className="flex items-center justify-center rounded border-2 border-dashed text-[16px]" style={{ background: '#DFFFF8', borderColor: '#00F4BB', ...muted }}>
    {children}
  </At>
);

function Canvas({ fields, label, over, tools }: { fields: Kind[]; label: string; over: boolean; tools: boolean }) {
  /** A dragged field opens a gap above the last one. */
  const gapAt = over ? fields.length - 1 : -1;
  const tops = fields.map((_, i) => 64 + fields.slice(0, i).reduce((n, f) => n + HEIGHT[f] + 16, 0));
  const top = (i: number) => tops[i] + (over && i >= gapAt ? 68 : 0);
  return (
    <At x={296} y={24} w={1016} h={815} className="rounded-md" style={{ background: K.bg }}>
      {!fields.length && (
        <Zone x={24} y={24} w={968} h={76}>
          Drop field here
        </Zone>
      )}
      {over && <Zone x={32} y={tops[gapAt]} w={952} h={52} />}
      {fields.map((k, i) => (
        <div key={k} className="absolute" style={{ left: 0, top: 0, transform: `translateY(${top(i)}px)`, transition: 'transform 220ms ease' }}>
          <div style={{ animation: 'svc-fade .2s ease-out' }}>
            <At x={32} y={0} style={muted}>
              <Ico d={GRIP} size={20} />
            </At>
            <At x={63} y={0} w={921} h={HEIGHT[k]} t={`box-${k}`} className="rounded border" style={line}>
              {k === 'Name' && (
                <>
                  <Label x={16} y={15} req>
                    First Name
                  </Label>
                  <Input x={16} y={38} w={435} ph="enter first name" />
                  <Label x={468} y={15} req>
                    Last Name
                  </Label>
                  <Input x={468} y={38} w={435} ph="enter last name" />
                </>
              )}
              {k !== 'Name' && (
                <Label x={16} y={20} req>
                  {k === 'Dropdown' ? label : k}
                </Label>
              )}
              {k === 'Email' && <Input x={16} y={48} w={887} ph="enter your email address" />}
              {k === 'Dropdown' && <Select x={16} y={48} w={887} ph="Select..." />}
              {k === 'File Upload' && <DropFiles x={16} y={48} w={887} />}
            </At>
            {k === 'Dropdown' && tools && (
              <At x={456} y={-50} w={104} h={40} className="z-10 flex items-center gap-2 rounded-md px-2" style={{ background: K.bg, boxShadow: '0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)', animation: 'svc-fade .15s ease-out' }}>
                {[GEAR, TWO, TRASH].map((d, j) => (
                  <span key={j} data-t={j ? undefined : 'gear'} className="flex h-6 w-6 items-center justify-center rounded-md" style={{ background: K.soft }}>
                    <Ico d={d} />
                  </span>
                ))}
              </At>
            )}
          </div>
        </div>
      ))}
    </At>
  );
}

export const DEVICE = {
  Desktop: DESKTOP,
  Tablet: ['M5 4a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1v-16z', 'M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0'],
  Mobile: ['M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14z', 'M11 4h2', 'M12 17v.01'],
};
export type Device = keyof typeof DEVICE;
const DEVICE_W: Record<Device, number> = { Desktop: 145.4, Tablet: 134, Mobile: 135 };

/** The bar over the builder: back, the form's name, the preview size and save. */
export function BuilderBar({ device = 'Desktop' }: { device?: Device }) {
  return (
    <At x={288} y={73} w={1312} h={73} className="border-b text-[14px] font-medium" style={{ ...line, background: K.bg }}>
      <At x={50} y={16} w={95} h={40} className="flex items-center gap-2 rounded-md border px-4" style={line}>
        <Ico d={BACK} size={20} />
        Back
      </At>
      <At x={161} y={24} className="text-[16px] leading-6 font-normal whitespace-nowrap" style={{ color: '#008E6D' }}>
        {TITLE}
      </At>
      <At x={1067.9 - DEVICE_W[device]} y={16} w={DEVICE_W[device]} h={40} t="device" className="flex items-center justify-between rounded-md border bg-white px-4" style={{ ...line, ...muted }}>
        <span className="flex items-center gap-2">
          <Ico d={DEVICE[device]} />
          {device}
        </span>
        <Ico d={DOWN} />
      </At>
      <At x={1084} y={16} w={178} h={40} className="flex overflow-hidden rounded-md" style={{ background: P, color: K.onPri }}>
        <span data-t="save" className="flex w-32 items-center justify-center">
          Save Changes
        </span>
        <span className="w-0.5" style={{ background: '#00F4BB' }} />
        <span data-t="more" className="flex w-12 items-center justify-center">
          <Ico d={DOWN} />
        </span>
      </At>
    </At>
  );
}

function Builder({ s }: { s: S }) {
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={288} y={146} w={1312} h={810} className="overflow-hidden" style={{ background: K.soft }}>
        <At x={0} y={0} w={280} h={810} className="overflow-hidden" style={{ background: K.bg }}>
          {s.set ? <FieldSettings f={s.set} /> : <Palette hot={s.hot} scroll={s.saved ? 50 : 0} />}
        </At>
        <Canvas fields={s.fields} label={s.label} over={!!s.drag?.over} tools={s.tools} />
      </At>
      <BuilderBar />
      {s.menu && (
        <At x={1408} y={133} w={142.4} h={90} className="z-20 rounded-md border p-2 text-[14px] font-medium" style={{ ...POP, ...muted }}>
          <span data-t="preview" className="flex h-9 items-center gap-2 rounded p-2 whitespace-nowrap" style={{ background: s.menu === 'hot' ? '#EEECE8' : undefined }}>
            <Ico d={OPEN} />
            Live Preview
          </span>
          <span className="flex h-9 items-center gap-2 p-2">
            <Ico d={SLIDERS} size={20} />
            Customize
          </span>
        </At>
      )}
      {s.drag && (
        <div className="absolute z-20 flex h-14 w-[232px] items-center gap-3 rounded-md px-2 text-[16px] font-semibold" style={{ left: 0, top: 0, background: K.bg, boxShadow: SHADOW, transform: `translate(${s.drag.x - 222}px, ${s.drag.y - 18}px)`, transition: 'transform 650ms cubic-bezier(.45,.05,.25,1)' }}>
          <span className="flex h-10 w-10 items-center justify-center rounded-md" style={{ background: K.soft }}>
            <Ico d={SLIDERS} size={24} />
          </span>
          Dropdown
        </div>
      )}
    </div>
  );
}

/* ── The public form ── */

type Answers = { first: string; last: string; email: string; type: string; on: string | null };
const EMPTY: Answers = { first: '', last: '', email: '', type: '', on: null };
const FILLED: Answers = { first: 'Emma', last: 'Carter', email: 'emma@bloomcafe.example', type: 'Website', on: null };

function PublicForm({ a }: { a: Answers }) {
  return (
    <div className="absolute inset-0" style={{ background: '#E2E8F0', animation: 'svc-fade .3s ease-out' }}>
      <At x={475} y={24} w={650} h={158} className="rounded-md text-[14px]" style={{ background: K.bg }}>
        <At x={20} y={32} className="text-[24px] leading-8 font-semibold">
          {TITLE}
        </At>
        <At x={20} y={72} className="leading-[21px]">
          {ABOUT}
        </At>
        <At x={20} y={109} w={610} h={1} style={{ background: K.line }} />
        <At x={20} y={122} className="leading-5" style={{ color: K.danger }}>
          * Indicates required question
        </At>
      </At>
      <At x={475} y={194} w={650} h={649} className="rounded-md" style={{ background: K.bg }}>
        <Label x={20} y={36} req>
          First Name
        </Label>
        <Input x={20} y={64} w={297} v={a.first} ph="enter first name" on={a.on === 'first'} t="a-first" />
        <Label x={333} y={36} req>
          Last Name
        </Label>
        <Input x={333} y={64} w={297} v={a.last} ph="enter last name" on={a.on === 'last'} t="a-last" />
        <Label x={20} y={124} req>
          Email
        </Label>
        <Input x={20} y={152} w={610} v={a.email} ph="enter your email address" on={a.on === 'email'} t="a-email" />
        <Label x={20} y={212} req>
          Project Type
        </Label>
        <Select x={20} y={240} w={610} v={a.type} ph="Select Dropdown" focus={a.on === 'type' || a.on === 'open'} t="a-type" />
        <Label x={20} y={298} req>
          File Upload
        </Label>
        <DropFiles x={20} y={326} w={610} />
        <At x={20} y={505} w={81.6} h={38} t="a-submit" className="flex items-center justify-center rounded-md border text-[14px] font-semibold text-white" style={{ ...line, background: P }}>
          Submit
        </At>
        <At x={262} y={599} className="flex items-center gap-2 text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
          Powered by
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Taskip" width={50} height={15} />
        </At>
        {a.on === 'open' && (
          <At x={20} y={286} w={610} h={88} className="z-10 rounded bg-white py-1 text-[16px] leading-6" style={{ boxShadow: '0 0 0 1px rgba(0,0,0,.1), 0 4px 11px rgba(0,0,0,.1)' }}>
            {['Website', 'Branding'].map((o, i) => (
              <span key={o} data-t={`o-${o}`} className="block px-3 py-2" style={{ background: i ? undefined : '#DEEBFF' }}>
                {o}
              </span>
            ))}
          </At>
        )}
      </At>
    </div>
  );
}

/* ── The film ── */

type S = {
  page: 'list' | 'builder' | 'public';
  dialog: 'start' | 'picked' | 'new' | null;
  title: string;
  about: string;
  on: string | null;
  fields: Kind[];
  hot: string | null;
  drag: Drag | null;
  tools: boolean;
  set: Settings | null;
  label: string;
  saved: boolean;
  menu: 'open' | 'hot' | null;
  answers: Answers;
  toast: string | null;
};
const START: S = { page: 'list', dialog: null, title: '', about: '', on: null, fields: [], hot: null, drag: null, tools: false, set: null, label: 'Dropdown', saved: false, menu: null, answers: EMPTY, toast: null };
/** The still frame: the finished form in the builder. */
const END: S = { ...START, page: 'builder', fields: ['Name', 'Email', 'Dropdown', 'File Upload'], label: 'Project Type' };

export function FormHeroScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<S>(END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S>) => setS((o) => ({ ...o, ...p }));
  const conf = (p: Partial<Settings>) => setS((o) => ({ ...o, set: { ...(o.set ?? DEFAULTS), ...p } }));
  const answer = (p: Partial<Answers>) => setS((o) => ({ ...o, answers: { ...o.answers, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(900);
      // Name the form.
      await click('create');
      set({ dialog: 'start' });
      await k.wait(900);
      await click('start-0', { hold: 120 });
      set({ dialog: 'picked' });
      await k.wait(300);
      set({ dialog: 'new' });
      await k.wait(600);
      await click('title', { travel: 500 });
      set({ on: 'title' });
      await k.type((title) => set({ title }), TITLE, 45);
      await click('about', { travel: 450, dy: -90 });
      set({ on: 'about' });
      await k.type((about) => set({ about }), ABOUT, 32);
      set({ on: null });
      await click('submit', { travel: 600 });
      set({ page: 'builder', dialog: null, toast: 'Form created successfully' });
      await k.wait(1500);
      // Click fields to add them.
      for (const f of ['Name', 'Email', 'File Upload'] as const) {
        await click(`el-${f}`, { travel: 600 });
        setS((o) => ({ ...o, toast: null, hot: f, fields: [...o.fields, f] }));
        await k.wait(550);
      }
      // Drag one in between.
      const a = at(ref.current, 'grip-Dropdown');
      setCur({ ...a, down: false, shown: true });
      set({ hot: null });
      await k.wait(700);
      setCur({ ...a, down: true, shown: true });
      set({ drag: { ...a, over: false } });
      await k.wait(200);
      const b = { x: 1080, y: 486 };
      setCur({ ...b, down: true, shown: true });
      set({ drag: { ...b, over: false } });
      await k.wait(420);
      set({ drag: { ...b, over: true } });
      await k.wait(850);
      setCur({ ...b, down: false, shown: true });
      set({ drag: null, fields: END.fields, tools: true });
      await k.wait(800);
      // Set it up.
      await click('gear', { travel: 500 });
      conf({});
      await k.wait(900);
      await click('f-label', { travel: 650 });
      conf({ on: 'label', label: '' });
      set({ tools: false });
      await k.type((label) => conf({ label }), 'Project Type', 50);
      await click('f-a', { travel: 550 });
      conf({ on: 'a', a: '' });
      await k.type((v) => conf({ a: v }), 'Website', 55);
      await click('f-b', { travel: 350 });
      conf({ on: 'b', b: '' });
      await k.type((v) => conf({ b: v }), 'Branding', 55);
      conf({ on: null, scroll: 82 });
      await k.wait(850);
      await click('f-submit', { travel: 450 });
      set({ set: null, saved: true, label: 'Project Type', toast: 'Settings Changed' });
      await k.wait(1500);
      await click('save', { travel: 750 });
      set({ toast: 'Form fields save successfully' });
      await k.wait(1700);
      // The form a client gets.
      await click('more', { travel: 400 });
      set({ menu: 'open', toast: null });
      await k.wait(550);
      setCur({ ...at(ref.current, 'preview'), down: false, shown: true });
      await k.wait(500);
      set({ menu: 'hot' });
      await k.wait(300);
      await click('preview', { travel: 50 });
      setCur(CURSOR_HIDDEN);
      set({ page: 'public', menu: null });
      await k.wait(1400);
      await click('a-first');
      answer({ on: 'first' });
      await k.type((first) => answer({ first }), FILLED.first, 70);
      await click('a-last', { travel: 400 });
      answer({ on: 'last' });
      await k.type((last) => answer({ last }), FILLED.last, 60);
      await click('a-email', { travel: 400 });
      answer({ on: 'email' });
      await k.type((email) => answer({ email }), FILLED.email, 35);
      await click('a-type', { travel: 400 });
      answer({ on: 'open' });
      await k.wait(700);
      await click('o-Website', { travel: 400, dx: -200 });
      answer({ on: 'type', type: FILLED.type });
      await k.wait(700);
      setCur({ ...at(ref.current, 'a-submit'), down: false, shown: true });
      await k.wait(2200);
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
  const pub = s.page === 'public';
  return (
    <div ref={ref}>
      <Stage shell={pub ? 'bare' : 'team'} crumbs={['Forms']} toast={s.toast} cur={cur}>
        {s.page === 'list' && <FormList />}
        {s.page === 'builder' && <Builder s={s} />}
        {pub && <PublicForm a={s.answers} />}
        {s.dialog && <Overlay />}
        {(s.dialog === 'start' || s.dialog === 'picked') && <StartDialog hot={s.dialog === 'picked'} />}
        {s.dialog === 'new' && <NewDialog title={s.title} about={s.about} on={s.on} />}
      </Stage>
    </div>
  );
}
