'use client';

import '@fontsource/allura/latin-400.css';
import type { CSSProperties, ReactNode } from 'react';
import { Check, ChevronDown, Ellipsis, FileUp, X } from 'lucide-react';
import { Caret, Spinner } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { P, pa } from './PortalAppParts';
import { Overlay, POP } from './ProjectAppScreens';
import { BACK, CAL, EDIT, FILE, FULL, FootBtn, Ico, KEYS, MINUS, PLUS, Steps, TEMPLATE } from './DocAppScreens';

/*
 * Parts of the document signing screens, drawn from the live Taskip app (app.taskip.net, Documents)
 * at a 1600px wide viewport: the create dialog for signature documents, the field editor, Manage
 * Signers, Send Document, the signature panel, Finish, the activity log and the public document
 * page. People, emails and IP addresses are samples.
 */

const muted: CSSProperties = { color: K.muted };
const line: CSSProperties = { borderColor: K.line };
const SHADOW = '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)';
const SCRIPT = "'Allura', cursive";

/* ── Icons (Tabler, as in the app) ── */

const SIGN = ['M3 17c3.333 -3.333 5 -6 5 -8c0 -3 -1 -3 -2 -3s-2.032 1.085 -2 3c.034 2.048 1.658 4.877 2.5 6c1.5 2 2.5 2.5 3.5 1l2 -3c.333 2.667 1.333 4 3 4c.53 0 2.639 -2 3 -2c.517 0 1.517 .667 3 2'];
const NOSIGN = ['M14 3v4a1 1 0 0 0 1 1h4', 'M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z', 'M9 17h6', 'M9 13h6'];
const USER = ['M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0', 'M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2'];
const USERS = ['M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', 'M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2', 'M16 3.13a4 4 0 0 1 0 7.75', 'M21 21v-2a4 4 0 0 0 -3 -3.85'];
const USER_ADD = ['M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0', 'M16 19h6', 'M19 16v6', 'M6 21v-2a4 4 0 0 1 4 -4h4'];
const BOOK = ['M20 6v12a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2z', 'M10 16h6', 'M13 11m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 8h3', 'M4 12h3', 'M4 16h3'];
const UPLOAD = ['M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2', 'M7 9l5 -5l5 5', 'M12 4l0 12'];
const DOWNLOAD = ['M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2', 'M7 11l5 5l5 -5', 'M12 4l0 12'];
const EYE = ['M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6'];
const SEND = ['M10 14l11 -11', 'M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5'];
const DONE = ['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0', 'M9 12l2 2l4 -4'];
const HISTORY = ['M12 8l0 4l2 2', 'M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5'];
const PANEL = ['M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z', 'M9 4l0 16'];
const TRASH = ['M4 7l16 0', 'M10 11l0 6', 'M14 11l0 6', 'M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12', 'M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3'];
const PRINT = ['M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2', 'M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4', 'M7 13m0 2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z'];
const COPY = ['M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z', 'M4 4l0 .01', 'M8 4l0 .01', 'M12 4l0 .01', 'M16 4l0 .01', 'M4 8l0 .01', 'M4 12l0 .01', 'M4 16l0 .01'];
const SELECT = ['M19 11v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2', 'M13 13l9 3l-4 2l-2 4l-3 -9', 'M3 3l0 .01', 'M7 3l0 .01', 'M11 3l0 .01', 'M15 3l0 .01', 'M3 7l0 .01', 'M3 11l0 .01', 'M3 15l0 .01'];
const FILE_ADD = ['M14 3v4a1 1 0 0 0 1 1h4', 'M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z', 'M12 11l0 6', 'M9 14l6 0'];
const TWO = ['M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z', 'M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1'];
const CERT = ['M15 15m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0', 'M13 17.5v4.5l2 -1.5l2 1.5v-4.5', 'M10 19h-5a2 2 0 0 1 -2 -2v-10c0 -1.1 .9 -2 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -1 1.73', 'M6 9l12 0', 'M6 12l3 0', 'M6 15l2 0'];
const PAGE_TOP = ['M14 3v4a1 1 0 0 0 1 1h4', 'M5 12v-7a2 2 0 0 1 2 -2h7l5 5v4'];
const PDF = [...PAGE_TOP, 'M5 18h1.5a1.5 1.5 0 0 0 0 -3h-1.5v6', 'M17 18h2', 'M20 15h-3v6', 'M11 15v6h1a2 2 0 0 0 2 -2v-2a2 2 0 0 0 -2 -2h-1z'];
const DOCX = [...PAGE_TOP, 'M5 15v6h1a2 2 0 0 0 2 -2v-2a2 2 0 0 0 -2 -2h-1z', 'M20 16.5a1.5 1.5 0 0 0 -3 0v3a1.5 1.5 0 0 0 3 0', 'M12.5 15a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1 -3 0v-3a1.5 1.5 0 0 1 1.5 -1.5z'];
const EXPORT = ['M14 3v4a1 1 0 0 0 1 1h4', 'M11.5 21h-4.5a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v5m-5 6h7m-3 -3l3 3l-3 3'];

const FIELDS = {
  Signature: SIGN,
  Initials: ['M3 16v-6a2 2 0 1 1 4 0v6', 'M3 13h4', 'M10 8v6a2 2 0 1 0 4 0v-1a2 2 0 1 0 -4 0v1', 'M20.732 12a2 2 0 0 0 -3.732 1v1a2 2 0 0 0 3.726 1.01'],
  Input: ['M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4', 'M13.5 6.5l4 4'],
  Email: ['M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z', 'M3 7l9 6l9 -6'],
  Date: ['M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z', 'M16 3v4', 'M8 3v4', 'M4 11h16', 'M11 15h1', 'M12 15v3'],
  Dropdown: ['M6 9l6 6l6 -6'],
  Radio: ['M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0', 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0'],
  Checkbox: ['M9 11l3 3l8 -8', 'M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9'],
  Textarea: NOSIGN,
  Attachment: ['M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5'],
  Stamp: ['M21 17.85h-18c0 -4.05 1.421 -4.05 3.79 -4.05c5.21 0 1.21 -4.59 1.21 -6.8a4 4 0 1 1 8 0c0 2.21 -4 6.8 1.21 6.8c2.369 0 3.79 0 3.79 4.05z', 'M5 21h14'],
  'Signed Date': ['M11.5 21h-5.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6', 'M16 3v4', 'M8 3v4', 'M4 11h16', 'M15 19l2 2l4 -4'],
};
export type Kind = keyof typeof FIELDS;

/* ── Sample people ── */

export const GREEN = '#10B981';
export const VIOLET = '#8B5CF6';
export type Signer = { n: string; e: string; c: string; badge?: 'Myself' | 'Prefill by me' };
export const ME: Signer = { n: 'Noah Kim', e: 'noah@brightline.example', c: GREEN, badge: 'Myself' };
export const EMMA: Signer = { n: 'Emma Carter', e: 'emma@bloomcafe.example', c: VIOLET };

/* ── Dialogs ── */

function Dialog({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <>
      <Overlay />
      <At x={(1600 - w) / 2} y={(956 - h) / 2} w={w} h={h} className="z-40 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: SHADOW, animation: 'svc-pop .2s ease-out' }}>
        {children}
        <X data-t="close" size={16} strokeWidth={1.75} className="absolute" style={{ left: w - 34, top: 16, ...muted }} />
      </At>
    </>
  );
}
const Head = ({ children, sub }: { children: ReactNode; sub?: string }) => (
  <>
    <At x={24} y={24} className="text-[20px] leading-5 font-semibold tracking-[-.02em] whitespace-nowrap">
      {children}
    </At>
    {sub && (
      <At x={24} y={50} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
        {sub}
      </At>
    )}
  </>
);
const Tick = ({ on }: { on?: boolean }) => (
  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border" style={{ borderColor: on ? P : K.line, background: on ? P : undefined, color: '#fff' }}>
    {on && <Check size={12} strokeWidth={2.6} />}
  </span>
);

/* ── Create Document, for a document that needs a signature ── */

const CONTRACTS = [
  'Contract: Website Development Agreement',
  'Contract: Software Development Services Agreement',
  'Contract: API Integration Contract',
  'Contract: E-Commerce Development Agreement',
  'Contract: SaaS Platform Development Contract',
  'Contract: CRM/ERP System Development Agreement',
];
const SOWS = ['Create New', 'SOW: Design and Development One', 'SOW: Mobile App Development One', 'SOW: Digital Marketing Campaign', 'SOW: Brand Identity & Graphic Design', 'SOW: Software Maintenance & Support', 'SOW: E-commerce Website Development', 'SOW: Content Writing & Blog Strategy', 'SOW: SEO Audit & Optimization'];
export const PICKED = CONTRACTS[0];

export type Create = { step: 1 | 2 | 3; kind?: boolean; sign?: boolean; who?: boolean; tab: 'Upload PDF' | 'Use Template'; busy?: boolean; q: string; typing?: boolean; pick?: boolean; name: string };
export const CREATE: Create = { step: 1, tab: 'Upload PDF', q: '', name: '' };

function Choice({ x, y, l, d, icon, hot }: { x: number; y: number; l: string; d: string; icon: string[]; hot?: boolean }) {
  return (
    <At x={x} y={y} w={351} h={136} t={`k-${l}`} className="flex flex-col items-center rounded-lg border pt-6 transition-colors" style={{ borderColor: hot ? P : K.line, background: hot ? pa(5) : undefined }}>
      <Ico d={icon} size={32} sw={1.9} style={{ color: hot ? P : K.muted }} />
      <span className="mt-3 text-[14px] leading-5 font-semibold">{l}</span>
      <span className="mt-1 text-[12px] leading-[18px]" style={muted}>
        {d}
      </span>
    </At>
  );
}
const Ask = ({ y, children }: { y: number; children: ReactNode }) => (
  <At x={24} y={y} className="text-[14px] leading-5 font-medium" style={muted}>
    {children}
  </At>
);

export function CreateSignable({ f }: { f: Create }) {
  const tpl = f.tab === 'Use Template';
  const h = f.step === 1 ? (f.sign ? 760 : f.kind ? 580 : 392) : f.step === 2 ? (tpl ? 796 : 525) : 412;
  const footY = h - 67;
  const last = f.step === 3;
  return (
    <Dialog w={768} h={h}>
      <Head>{{ 1: 'What would you like to create?', 2: 'How would you like to start?', 3: 'Almost there!' }[f.step]}</Head>
      <Steps step={f.step} />
      {f.step === 1 && (
        <>
          <Choice x={24} y={155} l="Document" d="Create a standard document, SOW, or contract" icon={FILE} hot={f.kind} />
          <Choice x={391} y={155} l="Proposal" d="Create a proposal for your client" icon={NOSIGN} />
          {f.kind && (
            <>
              <Ask y={307}>Does this require a signature?</Ask>
              <Choice x={24} y={343} l="Send for Signature" d="This document requires a signature" icon={SIGN} hot={f.sign} />
              <Choice x={391} y={343} l="No Signature" d="Just a regular document, no signing needed" icon={FILE} />
            </>
          )}
          {f.sign && (
            <>
              <Ask y={495}>Who will sign?</Ask>
              <Choice x={24} y={523} l="Sign Myself" d="I will sign this document myself" icon={USER} />
              <Choice x={391} y={523} l="Send to Others" d="Send this document for others to sign" icon={USERS} hot={f.who} />
            </>
          )}
        </>
      )}
      {f.step === 2 && (
        <>
          <At x={24} y={155} w={718} h={39} className="border-b" style={line} />
          {(
            [
              ['Upload PDF', 24, 132.8, UPLOAD],
              ['Use Template', 164.8, 145.5, TEMPLATE],
            ] as const
          ).map(([l, x, w, icon]) => (
            <At key={l} x={x} y={155} w={w} h={39} t={`tab-${l}`} className="flex items-center justify-center gap-2 border-b-2 text-[14px] font-medium" style={{ borderColor: l === f.tab ? P : 'transparent', color: l === f.tab ? P : K.muted }}>
              <Ico d={icon} sw={1.8} />
              {l}
            </At>
          ))}
          {!tpl && (
            <At x={24} y={218} w={718} h={206} className="flex flex-col items-center rounded-lg border-2 border-dashed" style={{ ...line, background: K.soft }}>
              <span className="mt-12" style={muted}>
                {f.busy ? <Spinner size={44} /> : <Ico d={UPLOAD} size={48} />}
              </span>
              <span className="mt-4 text-[14px] leading-5 font-medium">
                Drag Your Files Here{' '}
                <span data-t="browse" className="font-semibold" style={{ color: P }}>
                  Browse
                </span>
              </span>
              <span className="mt-1 text-[12px] leading-[18px]" style={muted}>
                Upload a PDF file (max 50MB)
              </span>
            </At>
          )}
          {tpl && (
            <>
              <At x={24} y={210} w={718} h={40} t="tsearch" className="flex items-center rounded-md border bg-white px-3 text-[14px]" style={{ ...line, color: f.q ? K.fg : K.muted, boxShadow: INPUT_SHADOW }}>
                {f.q || (f.typing ? '' : 'Search templates...')}
                <Caret on={!!f.typing} />
              </At>
              <At x={24} y={262} className="text-[14px] leading-5" style={muted}>
                Start from a template, or start with a blank document
              </At>
              <At x={24} y={294} w={718} h={401} className="overflow-hidden">
                {(f.q ? CONTRACTS : SOWS).map((l, i) => {
                  const hot = f.pick && l === PICKED;
                  const blank = l === 'Create New';
                  return (
                    <At key={l} x={(i % 3) * 239.3} y={Math.floor(i / 3) * 169} w={227.3} h={157} t={`tpl-${l}`} className="overflow-hidden rounded-lg border text-[12px] leading-[19.5px] font-medium transition-colors" style={{ borderColor: hot ? P : K.line, boxShadow: hot ? '0 4px 6px -1px rgba(0,0,0,.1)' : undefined }}>
                      <span className="flex h-24 items-center justify-center" style={blank ? { paddingTop: 20 } : { background: pa(5), color: hot ? P : pa(70) }}>
                        {blank ? (
                          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed" style={line}>
                            <Ico d={PLUS} size={20} sw={1.75} />
                          </span>
                        ) : (
                          <Ico d={FILE} size={34} sw={1.9} />
                        )}
                      </span>
                      <span className={`block px-3 ${blank ? 'pt-5 text-center' : 'pt-[10px]'}`}>{l}</span>
                    </At>
                  );
                })}
              </At>
            </>
          )}
        </>
      )}
      {last && (
        <>
          <At x={24} y={159} className="text-[14px] leading-[17px] font-medium">
            Name
          </At>
          <At x={24} y={185} w={718} h={40} className="flex items-center rounded-md border bg-white px-3 text-[14px]" style={{ ...line, boxShadow: INPUT_SHADOW }}>
            {f.name}
          </At>
          <At x={24} y={245} className="text-[14px] leading-[17px] font-medium">
            Expiry Date (Optional)
          </At>
          <At x={24} y={271} w={718} h={40} className="flex items-center gap-4 rounded-md border bg-white px-4 text-[14px]" style={{ ...line, ...muted }}>
            <Ico d={CAL} sw={1.75} />
            Select expiry date
          </At>
        </>
      )}
      <At x={24} y={footY - 17} w={718} h={1} style={{ background: K.line }} />
      {f.step > 1 && (
        <FootBtn x={24} y={footY} w={95}>
          <Ico d={BACK} sw={1.75} />
          Back
        </FootBtn>
      )}
      <FootBtn x={last ? 498 : 584} y={footY} w={81}>
        Cancel
      </FootBtn>
      <FootBtn x={last ? 591 : 677} y={footY} w={last ? 151 : 65} primary dim={!last || f.busy} t="submit">
        {last ? (f.busy ? 'Creating...' : 'Create Document') : 'Next'}
      </FootBtn>
    </Dialog>
  );
}

/* ── The documents ── */

export const AGREEMENT = 'Website Redesign Agreement';
/** The uploaded PDF, in points: bold, size, baseline from the top, text. */
const PDF_LINES: [boolean, number, number, string][] = [
  [true, 22, 72, AGREEMENT],
  [false, 11, 102, 'This Agreement is made between Brightline Studio (the "Agency") and Bloom Café (the "Client").'],
  [true, 14, 137, '1. Scope of Work'],
  [false, 11, 157, 'The Agency will redesign and build the Client website, including the home page, menu,'],
  [false, 11, 172, 'online booking and contact pages.'],
  [true, 14, 202, '2. Fees and Payment'],
  [false, 11, 222, 'The Client will pay 50% on signing and 50% on launch.'],
  [true, 14, 252, '3. Agreement and Signatures'],
  [false, 11, 272, 'By signing below, both parties agree to the terms of this Agreement.'],
  [false, 11, 362, 'Date: ______________________'],
];

/** A page of the PDF; `k` is px per point. */
function PdfText({ k, by = 'Client' }: { k: number; by?: string }) {
  return (
    <>
      {[...PDF_LINES, [false, 11, 322, `${by} Signature: ______________________`] as const].map(([b, z, y, t]) => (
        <At key={t} x={72 * k} y={k * (y - 0.8465 * z)} className="leading-none whitespace-nowrap" style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: z * k, fontWeight: b ? 700 : 400, color: '#000' }}>
          {t}
        </At>
      ))}
    </>
  );
}

/** The first page of the contract template. */
export function Contract({ title, sel, typing, plain }: { title: string; sel?: boolean; typing?: boolean; plain?: boolean }) {
  const h = 'leading-[1.3] font-bold tracking-[-.01em]';
  const heavy: CSSProperties = plain ? { fontWeight: 900 } : {};
  return (
    <div className="absolute text-[16px] leading-[26px]" style={{ left: plain ? 64 : 72, right: plain ? 64 : 72, top: plain ? 112 : 96, color: '#1F1D1B', fontFamily: plain ? "'Segoe UI', 'Noto Sans', sans-serif" : undefined }}>
      <div className={`text-[26px] ${h}`} style={heavy}>
        <span data-t="heading" style={sel ? { background: '#C9DDF7' } : undefined}>
          {title}
          <Caret on={!!typing} />
        </span>
      </div>
      <div className={`mt-[22px] mb-2 text-[24px] ${h}`} style={heavy}>
        1. Introduction
      </div>
      <p className="mb-[3px]">This Mobile App Development Contract (the &quot;Agreement&quot;) is made and entered into by and between the Client and the Developer as of the Effective Date. This Agreement outlines the scope, responsibilities, deliverables, and payment terms for the design, development, and delivery of a mobile application.</p>
      <p className="mb-[3px]">The Client desires to engage the Developer for the purpose of designing and building a custom mobile application tailored to their specific business needs. The Developer has represented that they have the necessary experience, resources, and technical expertise to complete the project in accordance with the Client’s requirements and industry best practices.</p>
      <p>By entering into this Agreement, both parties affirm their commitment to fostering transparent communication, collaborative planning, and efficient execution throughout the mobile application development lifecycle.</p>
      <div className={`mt-[22px] mb-2 text-[24px] ${h}`} style={heavy}>
        2. Project Scope
      </div>
      <p className="mb-[3px]">The Developer shall design, develop, and deploy a fully functional mobile application for the Client. The application shall be compatible with both iOS and Android platforms and will include both front-end and back-end components as required.</p>
      <p className="mb-[3px]">The scope includes initial planning, wireframing, UI/UX design, backend development, API integration, testing, and deployment to app stores. Maintenance, support, or future upgrades are not included unless explicitly agreed upon in a separate agreement.</p>
      {['Platform Compatibility: iOS and Android (latest 2 major versions)', 'Core Features: User authentication, push notifications, dashboard, settings', 'Admin Panel: Basic control panel for managing users and content'].map((t) => (
        <p key={t} className="mb-[2px]">
          •&nbsp; {t}
        </p>
      ))}
    </div>
  );
}

/** The template in the text editor, before its fields are placed. */
export function TextEditor({ title, heading, sel, typing, busy }: { title: string; heading: string; sel?: boolean; typing?: boolean; busy?: boolean }) {
  return (
    <div className="absolute inset-0" style={{ background: K.soft, animation: 'svc-fade .3s ease-out' }}>
      <At x={496} y={160} w={896} h={1056} className="border" style={{ ...line, background: '#FBFAF9', boxShadow: '0 2px 8px rgba(0,0,0,.1)' }}>
        <Contract title={heading} sel={sel} typing={typing} />
      </At>
      <At x={288} y={73} w={1312} h={63} className="border-b" style={{ ...line, background: K.bg, ...muted }}>
        <Ico d={BACK} sw={1.9} style={{ position: 'absolute', left: 22, top: 23 }} />
        <At x={48} y={21} className="text-[14px] leading-5 font-semibold">
          {title}
        </At>
        <At x={1146} y={10} w={150} h={42} t="savechanges" className="flex items-center justify-center gap-2 rounded-lg text-[14px] font-medium" style={{ background: P, color: K.onPri, opacity: busy ? 0.8 : 1 }}>
          {busy ? <Spinner size={15} /> : <Ico d={EDIT} />}
          {busy ? 'Saving...' : 'Save changes'}
        </At>
      </At>
    </div>
  );
}

/* ── The field editor ── */

export type Field = { kind: Kind; x: number; y: number; c: string; v?: string };
/** Where the fields go on the PDF page. */
export const SPOT = { Signature: { x: 214, y: 394 }, Date: { x: 141, y: 451 }, Checkbox: { x: 96, y: 508 } };
export const spot = (kind: keyof typeof SPOT, c: string, v?: string): Field => ({ kind, ...SPOT[kind], c, v });

export function FieldBox({ f, hot, dim }: { f: Field; hot?: boolean; dim?: boolean }) {
  const ink = f.kind === 'Signature' && f.v;
  return (
    <At x={f.x} y={f.y} h={ink ? 40 : 34} t={`f-${f.kind}`} className="flex items-center gap-1.5 rounded border-2 border-dashed px-2.5 text-[12px] font-medium whitespace-nowrap" style={{ borderColor: f.c, background: `${f.c}15`, color: f.c, opacity: dim ? 0.65 : 1, animation: 'svc-fade .15s ease-out' }}>
      {ink ? (
        <span className="px-1 text-[21px]" style={{ fontFamily: SCRIPT, color: '#000' }}>
          {f.v}
        </span>
      ) : (
        <>
          <Ico d={FIELDS[f.kind]} />
          {f.v ?? f.kind}
          {!f.v && (
            <span className="font-bold" style={{ color: K.danger }}>
              *
            </span>
          )}
        </>
      )}
      {!dim && <X size={12} strokeWidth={2.2} className="ml-1.5" style={{ color: K.danger, opacity: hot ? 1 : 0 }} />}
    </At>
  );
}

const Chip = ({ k, c, style }: { k: Kind; c: string; style?: CSSProperties }) => (
  <span className="flex h-full w-full items-center rounded-lg border px-3 text-[12px] leading-[18px] font-medium" style={{ borderColor: `${c}50`, background: `${c}10`, ...style }}>
    <Ico d={COPY} size={12} sw={1.8} style={muted} />
    <span className={k === 'Signed Date' ? 'flex-1 text-center' : 'ml-1.5 flex-1'}>{k}</span>
    <Ico d={FIELDS[k]} style={{ color: c }} />
  </span>
);

type Main = 'Prefill & Send' | 'Save & Send' | 'Finish' | 'Activities';
const MAIN: Record<Main, string[]> = { 'Prefill & Send': SEND, 'Save & Send': SEND, Finish: DONE, Activities: HISTORY };
export type Drag = { kind: Kind; x: number; y: number };

export function SignEditor({ title = AGREEMENT, main, signers = [], sel = 0, self, fields = [], by, drag, hot, contract, onEdit, children }: { title?: string; main: Main; signers?: Signer[]; sel?: number; self?: boolean; fields?: Field[]; by?: string; drag?: Drag | null; hot?: Kind; contract?: string; onEdit?: boolean; children?: ReactNode }) {
  const done = main === 'Activities';
  const c = signers[sel]?.c ?? GREEN;
  const head = self ? 44 : 58;
  const fieldsY = 126 + head + 20 + signers.length * 70 + 16;
  const btn = 'flex h-8 items-center justify-center rounded border text-[12px] font-medium whitespace-nowrap';
  return (
    <div className="absolute inset-0" style={{ background: contract ? K.soft : '#525659', animation: 'svc-fade .3s ease-out' }}>
      <At x={done ? 496 : 346} y={150} w={896} h={1159} className="rounded-t-sm bg-white">
        {contract ? <Contract title={contract} plain /> : <PdfText k={4 / 3} by={by} />}
        {fields.map((f) => (
          <FieldBox key={f.kind} f={f} hot={hot === f.kind} dim={done} />
        ))}
        {children}
      </At>
      <At x={300} y={138} w={24} h={24} className="flex items-center justify-center rounded-full border" style={{ ...line, background: K.bg, ...muted }}>
        <Ico d={PANEL} size={14} />
      </At>
      {/* Toolbar */}
      <At x={288} y={73} w={1312} h={53} className="border-b text-[12px]" style={{ ...line, background: K.bg, ...muted }}>
        <Ico d={BACK} sw={1.9} style={{ position: 'absolute', left: 22, top: 18 }} />
        <At x={52} y={16} className="text-[14px] leading-5 font-semibold">
          {title}
        </At>
        <div className="absolute flex h-8 items-center" style={{ right: 16, top: 10 }}>
          <Ico d={MINUS} size={14} />
          <span className="mx-[9px] flex h-7 w-[50px] items-center justify-center rounded border font-medium" style={line}>
            100%
          </span>
          <Ico d={PLUS} size={14} />
          {contract && <span className="ml-[11px]">6p</span>}
          <span className="mx-[13px] h-4 w-px" style={{ background: K.line }} />
          <Ico d={FULL} size={14} />
          {contract && <Ico d={KEYS} size={14} style={{ marginLeft: 16 }} />}
          <span className={`${btn} mr-1.5 ml-[15px] gap-1.5 px-2.5`} style={line}>
            <Ico d={EYE} size={14} />
            View As
          </span>
          {onEdit && (
            <span className={`${btn} mr-1.5 gap-1.5 rounded-lg px-2.5`} style={{ background: P, borderColor: 'transparent', color: K.onPri }}>
              <Ico d={EDIT} />
              Edit
            </span>
          )}
          <span data-t="main" className={`${btn} mr-1.5 gap-1.5 rounded-lg px-2.5`} style={{ background: P, borderColor: 'transparent', color: K.onPri }}>
            <Ico d={MAIN[main]} />
            {main}
          </span>
          <span data-t="dots" className={`${btn} w-8`} style={line}>
            <Ellipsis size={16} />
          </span>
        </div>
      </At>
      {/* Signers and fields */}
      {!done && (
        <At x={1300} y={126} w={300} h={830} className="border-l" style={{ ...line, background: K.soft }}>
          <At x={0} y={0} w={299} h={head} className="flex items-center justify-between px-4 text-[14px] font-medium" style={{ background: K.bg }}>
            Signers
            {!self && (
              <span data-t="manage" className="flex h-[34px] w-[104px] items-center justify-center gap-3 rounded-lg" style={{ background: P, color: K.onPri }}>
                <Ico d={PLUS} size={14} />
                Manage
              </span>
            )}
          </At>
          {signers.map((s, i) => (
            <At key={i} x={16} y={head + 20 + i * 70} w={267} h={62} t={`signer-${i}`} className="flex items-center gap-3 rounded-lg pr-3 pl-[11px]" style={{ background: `${s.c}${i === sel ? '30' : '18'}`, borderLeft: `4px solid ${s.c}`, boxShadow: i === sel ? `0 0 0 2px ${s.c}` : undefined, transition: 'background .2s, box-shadow .2s' }}>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-medium text-white" style={{ background: s.c }}>
                {s.n ? s.n[0] : '?'}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-[14px] leading-5 font-medium">
                  {s.n}
                  {s.badge && (
                    <span className="flex h-3.5 items-center rounded-full px-1.5 text-[10px] font-semibold" style={s.badge === 'Myself' ? { background: P, color: K.onPri } : { background: '#F59F0A', color: '#0F172A' }}>
                      {s.badge}
                    </span>
                  )}
                </span>
                <span className="block truncate text-[12px] leading-[18px]">{s.e}</span>
              </span>
            </At>
          ))}
          <At x={0} y={fieldsY - 126} w={299} h={54} className="flex items-center border-y px-4 text-[14px] font-semibold" style={{ ...line, background: K.bg }}>
            Standard Fields
          </At>
          {(Object.keys(FIELDS) as Kind[]).map((k, i) => (
            <At key={k} x={16 + (i % 2) * 137.5} y={fieldsY - 126 + 74 + Math.floor(i / 2) * 52} w={129.5} h={i > 9 ? 62 : 44} t={`chip-${k}`}>
              <Chip k={k} c={c} />
            </At>
          ))}
        </At>
      )}
      {drag && (
        <div className="absolute z-20" style={{ left: 0, top: 0, width: 129.5, height: 44, opacity: 0.8, transform: `translate(${drag.x}px, ${drag.y}px)`, transition: 'transform 650ms cubic-bezier(.45,.05,.25,1)' }}>
          <Chip k={drag.kind} c={c} style={{ background: `color-mix(in srgb, ${c} 10%, white)` }} />
        </div>
      )}
    </div>
  );
}

/* ── Manage Signers ── */

export function ManageSigners({ signers, menu, focus }: { signers: Signer[]; menu?: boolean; focus?: 'e' | 'n' | null }) {
  const add = 130 + signers.length * 84 + 8;
  return (
    <Dialog w={672} h={184 + signers.length * 84}>
      <Head sub="Add, edit or remove signers for this document">Manage Signers</Head>
      <At x={24} y={94} className="flex h-5 items-center gap-2 text-[14px]" style={muted}>
        <Tick />
        Send In Order
      </At>
      {signers.map((s, i) => {
        const edit = !s.badge;
        const box = (x: number, w: number, k: 'e' | 'n', ph: string) => (
          <At x={x} y={15} w={w} h={40} t={edit ? `in-${k}` : undefined} className="flex items-center overflow-hidden rounded-md border px-3 text-[14px] whitespace-nowrap" style={{ ...line, background: K.bg, color: s[k] ? K.fg : K.muted, opacity: edit ? 1 : 0.55, boxShadow: INPUT_SHADOW }}>
            {s[k] || (edit && focus === k ? '' : ph)}
            <Caret on={edit && focus === k} />
          </At>
        );
        return (
          <At key={i} x={24} y={130 + i * 84} w={622} h={72} className="rounded-lg" style={{ background: K.soft, borderLeft: `3px solid ${s.c}` }}>
            <Ico d={SELECT} style={{ position: 'absolute', left: 20, top: 28, ...muted }} />
            {box(48, 185.5, 'e', 'Email Address')}
            {box(245.5, 185.5, 'n', 'Name')}
            <At x={443} y={15} w={120} h={40} className="flex items-center justify-between rounded-md border px-3 text-[14px]" style={{ ...line, background: K.bg }}>
              Signer
              <ChevronDown size={16} strokeWidth={1.75} style={muted} />
            </At>
            <Ico d={TRASH} style={{ position: 'absolute', left: 581, top: 28, color: K.danger }} />
          </At>
        );
      })}
      <At x={24} y={add} t="add" className="flex h-5 items-center gap-1.5 text-[14px] font-medium" style={{ color: P }}>
        <Ico d={PLUS} />
        Add Recipients
      </At>
      <At x={158.6} y={add} className="flex h-5 items-center gap-1.5 text-[14px] font-medium" style={{ color: P, opacity: 0.4 }}>
        <Ico d={PLUS} />
        Add Myself
      </At>
      {menu && (
        <At x={24} y={add + 24} w={224} h={118} className="z-10 rounded-md border p-1" style={POP}>
          {(
            [
              ['From Clients', BOOK],
              ['From Team', USERS],
              ['Outside Participant', USER_ADD],
            ] as const
          ).map(([l, icon]) => (
            <span key={l} data-t={`add-${l}`} className="flex h-9 items-center gap-2 px-3 text-[14px]">
              <Ico d={icon} sw={1.75} style={muted} />
              {l}
            </span>
          ))}
        </At>
      )}
    </Dialog>
  );
}

/* ── Send Document ── */

export function SendDialog({ busy }: { busy?: boolean }) {
  const label = 'text-[14px] leading-5 font-medium';
  return (
    <Dialog w={672} h={533}>
      <Head sub="Review and send document to signers. you won't be able to edit after sending.">Send Document</Head>
      <At x={24} y={94} className="flex h-5 items-center gap-2 text-[14px]" style={muted}>
        <Tick />
        Send In Order
      </At>
      <At x={24} y={130} className={label}>
        These people are involved.
      </At>
      {[ME, EMMA].map((s, i) => (
        <At key={s.e} x={24 + i * 315} y={158} w={307} h={32} className="flex items-center rounded px-3 text-[14px]" style={{ background: K.soft }}>
          {s.e}
        </At>
      ))}
      <At x={24} y={198} w={307} h={34} className="flex items-center gap-1 rounded border px-3 text-[14px] font-medium" style={{ borderColor: pa(40), color: P }}>
        <Ico d={PLUS} size={14} />
        Add anyone to receive a copy
      </At>
      <At x={24} y={248} className={label}>
        From:
      </At>
      <At x={24} y={276} w={622} h={40} className="flex items-center justify-between rounded-md border px-3 text-[14px]" style={{ ...line, background: K.soft }}>
        {ME.e}
        <ChevronDown size={16} strokeWidth={1.75} style={muted} />
      </At>
      <At x={24} y={332} className={label}>
        Message to signees
      </At>
      <At x={24} y={360} w={622} h={80} className="rounded-md border px-3 py-2 text-[14px] leading-5" style={{ ...line, background: K.soft }}>
        Please sign this at your earliest convenience. Thanks.
      </At>
      <At x={24} y={456} w={622} h={1} style={{ background: K.line }} />
      <FootBtn x={412.5} y={465} w={80.5}>
        Cancel
      </FootBtn>
      <FootBtn x={505} y={465} w={141} primary dim={busy} t="send">
        {busy ? <Spinner size={15} /> : 'Send Document'}
      </FootBtn>
    </Dialog>
  );
}

/* ── Signing ── */

export function SignatureSettings({ x, y }: { x: number; y: number }) {
  return (
    <At x={x} y={y} w={288} h={131} className="z-10 rounded-md border" style={POP}>
      <At x={12} y={12} w={262} h={29} className="flex gap-2 border-b text-[14px] leading-5 font-semibold" style={line}>
        <Ico d={SIGN} style={{ color: GREEN, marginTop: 2 }} />
        Signature Settings
      </At>
      <At x={12} y={53} w={262} h={64} t="addsign" className="flex items-center justify-center gap-2.5 rounded border-2 border-dashed text-[14px] font-medium" style={{ borderColor: `${GREEN}80`, color: GREEN }}>
        <Ico d={SIGN} size={20} />
        Add Signature
      </At>
    </At>
  );
}

export type Pad = { tab: 'Type' | 'Draw' | 'Upload'; name: string; drawn: boolean };
const PAD_H = { Type: 200, Draw: 160, Upload: 220 };

/** The panel where a signer types, draws or uploads a signature. */
export function SignaturePad({ p }: { p: Pad }) {
  const h = PAD_H[p.tab];
  const ready = p.tab === 'Type' || (p.tab === 'Draw' && p.drawn);
  return (
    <>
      <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.6)', animation: 'svc-fade .2s ease-out' }} />
      <At x={1100} y={0} w={500} h={956} className="z-40" style={{ background: K.bg, boxShadow: SHADOW, animation: 'svc-fade .25s ease-out' }}>
        <At x={25} y={24} className="text-[20px] leading-7 font-semibold">
          Signature
        </At>
        <At x={25} y={60} className="text-[14px] leading-5" style={muted}>
          Secure and legally binding e-signatures.
        </At>
        <At x={25} y={139} w={447} h={2} style={{ background: K.line }} />
        {(
          [
            ['Type', 25, 57.2],
            ['Draw', 82.2, 59],
            ['Upload', 141.2, 71.8],
          ] as const
        ).map(([l, x, w]) => (
          <At key={l} x={x} y={107} w={w} h={34} t={`pad-${l}`} className="flex items-center justify-center border-b-2 text-[14px] font-medium" style={{ borderColor: l === p.tab ? P : 'transparent', color: l === p.tab ? P : K.fg }}>
            {l}
          </At>
        ))}
        <At x={25} y={157} w={447} h={h} t="pad" className="rounded-md border" style={{ ...line, background: K.soft }}>
          {p.tab === 'Type' && (
            <>
              <At x={16} y={16} w={150} h={28} className="flex items-center justify-between rounded border px-2" style={{ ...line, background: K.bg }}>
                <span className="text-[14px]" style={{ fontFamily: SCRIPT }}>
                  Allura
                </span>
                <ChevronDown size={16} strokeWidth={1.75} style={muted} />
              </At>
              <At x={32} y={69} w={381} h={60} className="flex items-center justify-center text-[40px] whitespace-nowrap" style={{ fontFamily: SCRIPT }}>
                {p.name}
              </At>
            </>
          )}
          {p.tab === 'Draw' && (
            <svg width={445} height={158} viewBox="0 0 445 158" fill="none" stroke="#000" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" className="rounded-md" style={{ background: '#F4F4F5' }}>
              <path pathLength={1} strokeDasharray="1 1" strokeDashoffset={p.drawn ? 0 : 1} style={{ transition: p.drawn ? 'stroke-dashoffset 1.3s ease-in-out' : undefined, opacity: p.drawn ? 1 : 0 }} d="M128 58c-18-14-42 2-34 16 5 8 18 6 22 4-16 2-32 14-26 28 6 12 30 6 40-12 4-8 8-14 12-14 6 0-6 24-2 24 5 0 10-24 17-24 6 0-6 24-1 24 6 0 11-24 18-24 6 0-6 24 0 24 7 0 10-24 18-24 6 0-6 24-1 24 6 0 11-22 20-24 8-1 10 4 4 6-10 2-18 18-9 20 9 1 16-18 16-24-2 8-8 22 0 23 14 2 40-60 58-58 10 2-2 18-12 22 M282 54c-24-4-44 28-32 48 8 12 26 2 34-10 4-6 10-10 14-10-10-2-20 18-12 22 8 2 16-14 16-22-2 10-6 20 0 22 6 0 10-22 16-22 4 0 2 6 8 4" />
            </svg>
          )}
          {p.tab === 'Upload' && (
            <div className="flex flex-col items-center pt-[60px]">
              <span className="flex h-[43px] w-[43px] items-center justify-center rounded-md border" style={{ ...line, background: K.bg }}>
                <FileUp size={22} strokeWidth={2} />
              </span>
              <span className="mt-2 text-[14px] leading-5 font-semibold" style={muted}>
                Drag a file
              </span>
              <span className="mt-1.5 text-[12px] leading-[18px]" style={muted}>
                Click to upload or drag and drop and 200px*200px
              </span>
            </div>
          )}
        </At>
        <At x={25} y={169 + h} w={447} className="text-[14px] leading-5" style={muted}>
          To learn more about Taskip e-sign uses information. Please See our <span style={{ color: P }}>Privacy Policy</span>
        </At>
        <FootBtn x={25} y={233 + h} w={80.5}>
          Cancel
        </FootBtn>
        <FootBtn x={316} y={233 + h} w={156} primary dim={!ready} t="confirm">
          Confirm Signature
        </FootBtn>
      </At>
    </>
  );
}

export function FinishDialog({ busy }: { busy?: boolean }) {
  return (
    <>
      <Overlay />
      <At x={544} y={377} w={512} h={202} className="z-40 rounded-lg border" style={{ ...line, background: K.bg, boxShadow: SHADOW, animation: 'svc-pop .2s ease-out' }}>
        <At x={24} y={24} className="text-[20px] leading-7 font-semibold">
          Finish &amp; Complete Document
        </At>
        <At x={24} y={60} w={462} className="text-[14px] leading-5" style={muted}>
          This will mark the document as completed, generate a signed copy and certificate, and send a confirmation email to you. This action cannot be undone.
        </At>
        <At x={294} y={136} w={80.5} h={40} className="flex items-center justify-center rounded-md border bg-white text-[14px] font-medium" style={line}>
          Cancel
        </At>
        <At x={382} y={136} w={104} h={40} t="yes" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri, opacity: busy ? 0.8 : 1 }}>
          {busy ? <Spinner size={15} /> : 'Yes, Finish'}
        </At>
      </At>
    </>
  );
}

/* ── Activity log ── */

export type Event = { at: string; type: 'done' | 'signed' | 'created'; who?: Signer; ip?: string };

export function Activities({ doc, events }: { doc: string; events: Event[] }) {
  return (
    <Dialog w={576} h={138 + events.length * 78}>
      <Head>Document Activities</Head>
      <At x={24} y={80} className="text-[14px] leading-[17px] font-medium">
        TODAY
      </At>
      {events.map((e, i) => (
        <At key={i} x={24} y={112 + i * 78} w={526} h={78} t={`ev-${i}`}>
          <At x={0} y={0} className="text-[12px] leading-[22px] whitespace-nowrap" style={muted}>
            {e.at}
          </At>
          <At x={62} y={6} w={10} h={10} className="rounded-full" style={e.type === 'created' ? { border: `2px solid ${K.line}` } : { background: P }} />
          {i < events.length - 1 && <At x={66.5} y={16} h={40} className="border-l border-dashed" style={line} />}
          <At x={84} y={0} w={28} h={28} className="flex items-center justify-center rounded-md border" style={{ ...line, color: e.type === 'done' ? P : K.ok }}>
            <Ico d={e.type === 'done' ? DONE : e.type === 'signed' ? SIGN : FILE_ADD} />
          </At>
          <At x={124} y={1} w={402} className="text-[14px] leading-5">
            {e.type === 'done' && `All signers have signed document '${doc}'.`}
            {e.type === 'signed' && `Signer '${e.who?.n}' signed the document.`}
            {e.type === 'created' && `Document '${doc}' was created.`}
            <span className="mt-0.5 block text-[12px] leading-[19px]" style={muted}>
              {e.type === 'done' && 'Document signing process completed — all signers have signed.'}
              {e.type === 'signed' && (
                <>
                  Signer {e.who?.e} signed the document.
                  <span className="block">
                    {e.who?.e} · IP: {e.ip}
                  </span>
                </>
              )}
              {e.type === 'created' && 'A new document has been created.'}
            </span>
          </At>
        </At>
      ))}
    </Dialog>
  );
}

/* ── Menus ── */

const Item = ({ l, icon, c, ic, hot }: { l: string; icon: string[]; c?: string; ic?: string; hot?: boolean }) => (
  <span data-t={`m-${l}`} className="flex h-8 items-center gap-4 rounded px-2 text-[14px] whitespace-nowrap" style={{ color: c, background: hot ? '#EEECE8' : undefined }}>
    <Ico d={icon} style={{ color: ic ?? c }} />
    {l}
  </span>
);
const Rule = () => <span className="my-1 block h-px" style={{ background: K.line }} />;

/** The "…" menu of a signed document. */
export const DocMenu = ({ hot }: { hot?: string }) => (
  <At x={1376} y={119} w={208} h={275} className="z-20 rounded-md border p-1" style={POP}>
    <Item l="Export as PDF" icon={PDF} ic={K.danger} />
    <Item l="Export as DOCX" icon={DOCX} ic={K.info} />
    <Item l="Export as Markdown" icon={EXPORT} ic={K.muted} />
    <Item l="Print" icon={PRINT} ic={K.muted} />
    <Rule />
    <Item l="Download PDF" icon={DOWNLOAD} hot={hot === 'Download PDF'} />
    <Item l="Download Certificate" icon={CERT} hot={hot === 'Download Certificate'} />
    <Item l="Duplicate" icon={TWO} />
    <Item l="Delete" icon={TRASH} c={K.danger} />
  </At>
);

/** The "…" menu of a document that is not signed yet. */
export const DraftMenu = ({ hot }: { hot?: string }) => (
  <At x={1416} y={119} w={168} h={74} className="z-20 rounded-md border p-1" style={POP}>
    <Item l="Duplicate" icon={TWO} hot={hot === 'Duplicate'} />
    <Item l="Delete" icon={TRASH} c={K.danger} />
  </At>
);

export const RowMenu = ({ y }: { y: number }) => (
  <At x={1358} y={y} w={154} h={149} className="z-20 rounded-md border p-1" style={POP}>
    <Item l="Edit" icon={EYE} />
    <Item l="Rename" icon={EDIT} />
    <Item l="View Activities" icon={HISTORY} />
    <Rule />
    <Item l="Delete" icon={TRASH} c={K.danger} />
  </At>
);

const Picker = ({ y, l, v, t }: { y: number; l: string; v: string; t?: string }) => (
  <>
    <At x={16} y={y} className="text-[12px] leading-[15px]" style={muted}>
      {l}
    </At>
    <At x={16} y={y + 22} w={266} h={36} t={t} className="flex items-center justify-between rounded-md border px-3 text-[14px]" style={{ ...line, background: K.bg }}>
      {v}
      <ChevronDown size={16} strokeWidth={1.75} style={muted} />
    </At>
  </>
);
export function FilterPanel({ v, open }: { v: string; open?: boolean }) {
  return (
    <At x={982} y={182} w={300} h={337} className="z-20 rounded-md border" style={POP}>
      <At x={16} y={16} className="text-[12px] leading-[18px] font-semibold tracking-[.02em] uppercase" style={muted}>
        Filters
      </At>
      <Picker y={52} l="Type" v="All types" />
      <Picker y={128} l="Status" v="All statuses" />
      <Picker y={204} l="Signature" v={v} t="sig" />
      <At x={16} y={274} w={266} h={1} style={{ background: K.line }} />
      <At x={16} y={283} w={266} h={36} t="apply" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
        Apply Filters
      </At>
      {open && (
        <At x={16} y={266} w={268} h={106} className="z-10 rounded-md border p-1" style={POP}>
          {['All', 'Signable', 'Non Signable'].map((o) => (
            <span key={o} data-t={`o-${o}`} className="flex h-8 items-center gap-2.5 rounded px-2 text-[14px]" style={{ background: o === v ? '#EEECE8' : undefined }}>
              <span className="w-4">{o === v && <Check size={16} strokeWidth={1.9} />}</span>
              {o}
            </span>
          ))}
        </At>
      )}
    </At>
  );
}

/* ── The public page the client opens ── */

const K2 = 896 / 612;
export type Signed = { sign?: string; date?: boolean; check?: boolean };

export function PublicDoc({ s }: { s: Signed }) {
  const f = 1.098;
  const place = (k: keyof typeof SPOT): CSSProperties => ({ position: 'absolute', left: SPOT[k].x * f, top: SPOT[k].y * f });
  const open = (k: keyof typeof SPOT) => <FieldBox f={{ kind: k, x: SPOT[k].x * f, y: SPOT[k].y * f, c: VIOLET }} />;
  return (
    <div className="absolute inset-0" style={{ background: '#525659', animation: 'svc-fade .3s ease-out' }}>
      <At x={476} y={83} w={896} h={1159} className="rounded bg-white">
        <PdfText k={K2} />
        {s.sign ? (
          <span className="text-[34px] leading-none whitespace-nowrap" style={{ ...place('Signature'), marginTop: 6, fontFamily: SCRIPT, color: '#000' }}>
            {s.sign}
          </span>
        ) : (
          open('Signature')
        )}
        {s.date ? (
          <span className="flex items-center gap-2" style={place('Date')}>
            <span className="flex h-[42px] w-[224px] items-center gap-2.5 rounded-lg border px-3.5 text-[14px] font-medium" style={{ ...line, background: K.bg }}>
              <Ico d={CAL} sw={1.75} style={muted} />
              Dec 24, 2026
            </span>
            <b className="text-[12px]" style={{ color: K.danger }}>
              *
            </b>
          </span>
        ) : (
          open('Date')
        )}
        {s.check ? (
          <span className="flex h-[34px] items-center gap-2 text-[12px]" style={{ ...place('Checkbox'), color: VIOLET }}>
            <span className="flex h-4 w-4 items-center justify-center rounded text-white" style={{ background: VIOLET }}>
              <Check size={13} strokeWidth={2.2} />
            </span>
            Checkbox
            <b style={{ color: K.danger }}>*</b>
          </span>
        ) : (
          open('Checkbox')
        )}
      </At>
      <At x={0} y={59} w={250} h={897} style={{ background: K.bg }}>
        <At x={32} y={16} className="text-[14px] leading-[22px] font-medium" style={muted}>
          1
        </At>
        <At x={50} y={16} w={183} h={238} className="overflow-hidden rounded border-2 bg-white" style={{ borderColor: P }}>
          <PdfText k={179 / 612} />
        </At>
      </At>
      <At x={0} y={0} w={1600} h={59} className="flex items-center justify-between border-b px-6 text-[14px]" style={{ ...line, background: K.bg }}>
        <span className="font-semibold">{AGREEMENT}</span>
        <span className="flex items-center" style={muted}>
          <Ico d={MINUS} />
          <span className="mx-3 flex h-[34px] w-16 items-center justify-center rounded-md border font-medium" style={line}>
            100%
          </span>
          <Ico d={PLUS} />
          <span className="mx-4 h-5 w-px" style={{ background: K.line }} />
          <Ico d={FULL} />
          <span className="mx-4 h-5 w-px" style={{ background: K.line }} />
          <Ico d={DOWNLOAD} />
          <Ico d={PRINT} style={{ marginLeft: 20 }} />
        </span>
        <span />
      </At>
    </div>
  );
}

