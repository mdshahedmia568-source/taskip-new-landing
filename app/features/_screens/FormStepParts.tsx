'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Check, ChevronDown, ChevronsUpDown, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { P, PagerRow, scrolled } from './PortalAppParts';
import { POP, cap } from './ProjectAppScreens';
import { BACK, EDIT, Ico } from './DocAppScreens';
import {
  ABOUT,
  BuilderBar,
  DEVICE,
  DropFiles,
  FIND,
  GEAR,
  GRIP,
  IMAGES,
  Input,
  Label,
  OPEN,
  Palette,
  SHADOW,
  SLIDERS,
  Select,
  Switch,
  TEXT_TOOLS,
  TITLE,
  TRASH,
  TWO,
  Zone,
  type Device,
} from './FormAppScreens';

/*
 * Parts of the five "How Forms works in Taskip" steps, drawn from the live Taskip app
 * (app.taskip.net, Forms) at a 1600px wide viewport: every field type in the builder, the Phone
 * field's settings, the row and status menus, the submissions, and the Customize page.
 */

const muted: CSSProperties = { color: K.muted };
const line: CSSProperties = { borderColor: K.line };
const white: CSSProperties = { ...line, background: '#fff' };
const pri: CSSProperties = { background: P, color: K.onPri };
const GREEN = '#008E6D';
const ALL_FILES = `${IMAGES}, csv, txt, pdf, doc, docx, xlsx, xls, zip, rar`;

/* ── Icons (Tabler, as in the app) ── */

const SCAN = ['M10 9a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M4 8v-2a2 2 0 0 1 2 -2h2', 'M4 16v2a2 2 0 0 0 2 2h2', 'M16 4h2a2 2 0 0 1 2 2v2', 'M16 20h2a2 2 0 0 0 2 -2v-2', 'M8 16a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2'];
const EDITOR = ['M19 11v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2', 'M13 13l9 3l-4 2l-2 4l-3 -9', 'M3 3l0 .01', 'M7 3l0 .01', 'M11 3l0 .01', 'M15 3l0 .01', 'M3 7l0 .01', 'M3 11l0 .01', 'M3 15l0 .01'];
const EYE = ['M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6'];
const CODE = ['M7 8l-4 4l4 4', 'M17 8l4 4l-4 4', 'M14 4l-4 16'];
const LINK = ['M9 15l6 -6', 'M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464', 'M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463'];
const STACK = ['M3 17l9 5l9 -5v-3l-9 5l-9 -5v-3l9 5l9 -5v-3l-9 5l-9 -5l9 -5l5.418 3.01'];
const DOWNLOAD = ['M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2', 'M7 11l5 5l5 -5', 'M12 4l0 12'];
const SEND = ['M10 14l11 -11', 'M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5'];
const USER_PLUS = ['M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0', 'M16 19h6', 'M19 16v6', 'M6 21v-2a4 4 0 0 1 4 -4h4'];
const HOME = ['M5 12l-2 0l9 -9l9 9l-2 0', 'M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7', 'M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6'];
const NEXT = ['M9 6l6 6l-6 6'];
const PRINT = ['M17 17h2a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-14a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h2', 'M17 9v-4a2 2 0 0 0 -2 -2h-6a2 2 0 0 0 -2 2v4', 'M7 13m0 2a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2z'];
const IMAGE_UP = ['M15 8h.01', 'M12.5 21h-6.5a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v6.5', 'M3 16l5 -5c.928 -.893 2.072 -.893 3 0l4 4', 'M14 14l1 -1c.67 -.644 1.45 -.824 2.182 -.54', 'M16 19h6', 'M19 16v6'];

/* ── Fields ── */

export type Kind = 'Name' | 'Email' | 'Phone' | 'Address' | 'Dropdown' | 'Radio Group' | 'Checkbox' | 'Checkbox Multiple' | 'Single Line Text' | 'Multiple Line Text' | 'Number' | 'Date Picker' | 'File Upload' | 'Recaptcha';
export type Field = { k: Kind; label?: string; optional?: boolean };
export const HEIGHT: Record<Kind, number> = { Name: 96, Email: 106, Phone: 104, Address: 354, Dropdown: 104, 'Radio Group': 106, Checkbox: 50, 'Checkbox Multiple': 104, 'Single Line Text': 106, 'Multiple Line Text': 146, Number: 106, 'Date Picker': 102, 'File Upload': 229, Recaptcha: 32 };

/** The phone input before a country is picked: a handset and a globe. */
function PhoneInput({ x, y, w, divided = true }: { x: number; y: number; w: number; divided?: boolean }) {
  return (
    <At x={x} y={y} w={w} h={38} className="rounded-[5px] border" style={line}>
      <svg className="absolute" style={{ left: 0, top: 10 }} width={24} height={16} viewBox="0 0 75 50" fill="none" stroke="currentColor" strokeWidth={2} strokeMiterlimit={10}>
        <path d="M47.2,36.1C48.1,36,49,36,50,36c7.4,0,14,1.7,18.5,4.3M68.6,9.6C64.2,12.3,57.5,14,50,14c-7.4,0-14-1.7-18.5-4.3M26 25H74M50 1V49M46.3,48.7c1.2,0.2,2.5,0.3,3.7,0.3c13.3,0,24-10.7,24-24S63.3,1,50,1S26,11.7,26,25c0,2,0.3,3.9,0.7,5.8M46.8,48.2c1,0.6,2.1,0.8,3.2,0.8c6.6,0,12-10.7,12-24S56.6,1,50,1S38,11.7,38,25c0,1.4,0.1,2.7,0.2,4" />
        <path stroke="none" fill="currentColor" d="M12.4,17.9c2.9-2.9,5.4-4.8,0.3-11.2S4.1,5.2,1.3,8.1C-2,11.4,1.1,23.5,13.1,35.6s24.3,15.2,27.5,11.9c2.8-2.8,7.8-6.3,1.4-11.5s-8.3-2.6-11.2,0.3c-2,2-7.2-2.2-11.7-6.7S10.4,19.9,12.4,17.9z" />
      </svg>
      <ChevronDown size={9} strokeWidth={2} className="absolute" style={{ left: 28, top: 15, opacity: 0.6 }} />
      {divided && <At x={45} y={0} w={1} h={36} style={{ background: K.line }} />}
      <At x={51} y={6} w={w - 53} h={24} style={{ background: '#fff' }} />
    </At>
  );
}

const Area = ({ x, y, w, children }: { x: number; y: number; w: number; children: ReactNode }) => (
  <At x={x} y={y} w={w} h={80} className="rounded-md border px-3 py-2 text-[14px] leading-5" style={{ ...white, ...muted }}>
    {children}
  </At>
);
const Pick = ({ x, y, w, children }: { x: number; y: number; w: number; children: ReactNode }) => (
  <At x={x} y={y} w={w} h={40} className="flex items-center justify-between rounded-md border px-3 text-[14px]" style={white}>
    {children}
    <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
  </At>
);
const Tick = ({ y, on, round, children }: { y: number; on?: boolean; round?: boolean; children: ReactNode }) => (
  <At x={16} y={y} className="flex h-4 items-center gap-2 text-[14px] leading-none font-medium whitespace-nowrap">
    <span className={`flex h-4 w-4 items-center justify-center border ${round ? 'rounded-full' : 'rounded'}`} style={{ ...line, background: on ? P : undefined, color: K.onPri }}>
      {on && <Check size={14} strokeWidth={2} />}
    </span>
    {children}
  </At>
);

/** What is inside a field's frame. `w` is the frame's width. */
export function Inner({ f, w }: { f: Field; w: number }) {
  const { k } = f;
  const full = w - 34;
  const half = (full - 16) / 2;
  const right = 32 + half;
  const req = !f.optional;
  const label = f.label ?? (k === 'Checkbox Multiple' ? 'Checkbox' : k);
  const at = (y: number) => (
    <Label x={16} y={y} req={req}>
      {label}
    </Label>
  );
  switch (k) {
    case 'Name':
      return (
        <>
          <Label x={16} y={15} req>
            First Name
          </Label>
          <Input x={16} y={38} w={half} ph="enter first name" />
          <Label x={right} y={15} req>
            Last Name
          </Label>
          <Input x={right} y={38} w={half} ph="enter last name" />
        </>
      );
    case 'Address':
      return (
        <>
          <Label x={16} y={20} req>
            Country
          </Label>
          <Pick x={16} y={40} w={full}>
            select country
          </Pick>
          <Label x={16} y={92} req>
            State
          </Label>
          <Pick x={16} y={112} w={half}>
            select state
          </Pick>
          <Label x={right} y={92} req>
            City
          </Label>
          <Pick x={right} y={112} w={half}>
            select city
          </Pick>
          <Label x={16} y={164} req>
            Address
          </Label>
          <Area x={16} y={184} w={full}>
            enter address
          </Area>
          <Label x={16} y={276} req>
            Zip/Postal Code
          </Label>
          <Input x={16} y={296} w={full} ph="enter zip/postal code" />
        </>
      );
    case 'Radio Group':
    case 'Checkbox Multiple':
      return (
        <>
          {at(14)}
          {['hello', 'Hi'].map((o, i) => (
            <Tick key={o} y={k === 'Radio Group' ? 46 + i * 26 : 46 + i * 24} round={k === 'Radio Group'}>
              {o}
            </Tick>
          ))}
        </>
      );
    case 'Checkbox':
      return (
        <Tick y={16} on>
          Checkbox
          <span style={{ color: K.danger }}>*</span>
        </Tick>
      );
    case 'Recaptcha':
      return null;
    default:
      return (
        <>
          {at(20)}
          {k === 'Email' && <Input x={16} y={48} w={full} ph="enter your email address" />}
          {k === 'Single Line Text' && <Input x={16} y={48} w={full} ph="enter text" />}
          {k === 'Number' && <Input x={16} y={48} w={full} ph="enter number" />}
          {k === 'Phone' && <PhoneInput x={16} y={48} w={full} />}
          {k === 'Dropdown' && <Select x={16} y={48} w={full} ph="Select..." />}
          {k === 'Multiple Line Text' && (
            <Area x={16} y={48} w={full}>
              enter text
            </Area>
          )}
          {k === 'Date Picker' && (
            <At x={16} y={48} w={full} h={36} className="flex items-center gap-2.5 rounded-md border px-3 text-[14px] font-medium" style={{ ...line, ...muted }}>
              <svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.2}>
                <rect x="1" y="2" width="13" height="12" rx="2" />
                <path d="M5 1v2M10 1v2M1 5h13" />
              </svg>
              select date
            </At>
          )}
          {k === 'File Upload' && <DropFiles x={16} y={48} w={full} />}
        </>
      );
  }
}

/** Where each field starts, and the canvas height they need. */
export function flow(fields: Field[]) {
  const tops: number[] = [];
  let y = 64;
  for (const f of fields) {
    tops.push(y);
    y += HEIGHT[f.k] + 16;
  }
  return { tops, h: Math.max(815, y + 32) };
}

function Canvas({ fields, device, scroll, held, tools }: { fields: Field[]; device: Device; scroll: number; held?: Kind | null; tools?: Kind | null }) {
  const { tops, h } = flow(fields);
  const phone = device === 'Mobile';
  return (
    <div className="absolute inset-0" style={scrolled(scroll)}>
      <At key={device} x={phone ? 616.5 : 296} y={24} w={phone ? 375 : 1016} h={h} className="rounded-md" style={{ background: K.bg, animation: 'svc-fade .25s ease-out' }}>
        {!fields.length && (
          <Zone x={24} y={24} w={968} h={76}>
            Drop field here
          </Zone>
        )}
        {fields.map((f, i) => {
          // On a phone the Phone field is a little wider than the rest, and sits over its handle.
          const wide = phone && f.k === 'Phone';
          const w = phone ? (wide ? 302 : 281) : 921;
          return (
            <div key={f.k} className="absolute" style={{ left: 0, top: 0, transform: `translateY(${tops[i]}px)`, transition: 'transform 220ms ease', zIndex: held === f.k ? 1 : undefined }}>
              <div style={{ animation: 'svc-fade .2s ease-out' }}>
                {!wide && (
                  <At x={phone ? 30 : 32} y={0} t={`hold-${f.k}`} style={muted}>
                    <Ico d={GRIP} size={20} />
                  </At>
                )}
                {f.k === 'Recaptcha' ? (
                  <At x={64} y={0} className="flex items-center gap-3 text-[16px] leading-6 font-semibold">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md" style={{ background: K.soft }}>
                      <Ico d={SCAN} />
                    </span>
                    Recaptcha
                  </At>
                ) : (
                  <At x={phone ? (wide ? 44 : 62) : 63} y={0} w={w} h={HEIGHT[f.k]} t={`box-${f.k}`} className="rounded border" style={line}>
                    <Inner f={f} w={w} />
                  </At>
                )}
                {tools === f.k && (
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
          );
        })}
      </At>
    </div>
  );
}

/** Field Settings of the Phone field. */
function PhoneSettings({ required }: { required: boolean }) {
  return (
    <At x={8} y={24} w={264} h={552} className="rounded-lg text-[14px] leading-5 font-medium" style={{ background: K.soft, animation: 'svc-fade .2s ease-out' }}>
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
        Phone
      </At>
      <Label x={16} y={182} req>
        Label
      </Label>
      <Input x={16} y={210} w={228} v="Phone" />
      <Label x={16} y={282} req>
        Required
      </Label>
      <At x={102.8} y={282} w={44} h={24} t="required">
        <Switch x={0} y={0} on={required} />
      </At>
      <Label x={16} y={316} req>
        Default Country
      </Label>
      <At x={16} y={340} w={228} h={40} className="flex items-center justify-between rounded-md border px-4" style={white}>
        Select country...
        <ChevronsUpDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
      </At>
      <Label x={16} y={400}>Info Text</Label>
      <Input x={16} y={428} w={228} ph="enter info text" />
      <At x={16} y={500} w={70.9} h={36} t="f-submit" className="flex items-center justify-center rounded-md" style={pri}>
        Submit
      </At>
      <At x={94.9} y={500} w={72.5} h={36} className="flex items-center justify-center rounded-md border" style={white}>
        Cancel
      </At>
    </At>
  );
}

export type Build = { fields: Field[]; hot?: Kind | null; held?: Kind | null; tools?: Kind | null; device?: Device; scroll?: number; menu?: Device | 'open' | null; set?: { required: boolean } | null };

export function FormBuilder({ b }: { b: Build }) {
  const device = b.device ?? 'Desktop';
  return (
    <div className="absolute inset-0">
      <At x={288} y={146} w={1312} h={810} className="overflow-hidden" style={{ background: K.soft }}>
        <Canvas fields={b.fields} device={device} scroll={b.scroll ?? 0} held={b.held} tools={b.tools} />
        <At x={0} y={0} w={280} h={810} className="overflow-hidden" style={{ background: K.bg }}>
          {b.set ? <PhoneSettings required={b.set.required} /> : <Palette hot={b.hot ?? null} scroll={0} />}
        </At>
      </At>
      <BuilderBar device={device} />
      {b.menu && (
        <At x={1208} y={133} w={150} h={126} className="z-20 rounded-md border p-2 text-[14px] font-medium" style={{ ...POP, ...muted }}>
          {(Object.keys(DEVICE) as Device[]).map((d) => (
            <span key={d} data-t={`d-${d}`} className="flex h-9 items-center gap-2 rounded px-2" style={{ background: b.menu === d ? '#EEECE8' : undefined }}>
              <Ico d={DEVICE[d]} />
              {d}
            </span>
          ))}
        </At>
      )}
    </div>
  );
}

/* ── Menus of the form list ── */

const ITEMS: [string, string[]][] = [
  ['Rename', EDIT],
  ['Editor', EDITOR],
  ['Customize', SLIDERS],
  ['Preview', EYE],
  ['Embed Code', CODE],
  ['Copy Url', LINK],
  ['Duplicate', TWO],
  ['Submissions', STACK],
];
/** The menu behind a row's dots. `row` counts from 0. */
export function FormMenu({ row = 0, hot }: { row?: number; hot?: string | null }) {
  const item = (l: string, d: string[], y: number) => (
    <At key={l} x={4} y={y} w={125} h={32} t={`m-${l}`} className={`flex items-center gap-2 rounded px-2 whitespace-nowrap ${l === 'Delete' ? 'font-medium' : ''}`} style={{ background: hot === l ? '#EEECE8' : undefined }}>
      <Ico d={d} />
      {l}
    </At>
  );
  return (
    <At x={1413} y={267 + row * 44} w={135.3} h={307} className="z-20 rounded-md border text-[14px] leading-5" style={POP}>
      {ITEMS.map(([l, d], i) => item(l, d, 4 + i * 32))}
      <At x={0} y={264} w={133.3} h={1} style={{ background: K.soft }} />
      {item('Delete', TRASH, 269)}
    </At>
  );
}

export const StatusMenu = ({ row = 0 }: { row?: number }) => (
  <At x={874} y={281 + row * 44} w={150} h={66} className="z-20 rounded-md border text-[14px] leading-5 font-medium" style={POP}>
    {['Unpublish', 'Publish'].map((l, i) => (
      <At key={l} x={8} y={8 + i * 28} t={`st-${l}`} className="flex items-center gap-2">
        <span className="flex h-4 w-4 items-center justify-center rounded-full border" style={{ borderColor: P }}>
          {i === 1 && <span className="h-2.5 w-2.5 rounded-full" style={{ background: P }} />}
        </span>
        {l}
      </At>
    ))}
  </At>
);

/* ── Submissions ── */

export type Entry = { id: string; first: string; last: string; email: string; phone: string; type: string; file: string; ip: string; country: string; browser: string; device: string; os: string; on: string };
export const ENTRIES: Entry[] = [
  { id: '3266841027395', first: 'Emma', last: 'Carter', email: 'emma@bloomcafe.example', phone: '+12025550143', type: 'Website', file: 'brand-guide.pdf', ip: '198.51.100.17', country: 'United States', browser: 'Chrome', device: 'Desktop', os: 'Windows', on: '24-Dec-2026 04:42:18' },
  { id: '3266792514068', first: 'Oliver', last: 'Hayes', email: 'oliver@northpeak.example', phone: '+12025550178', type: 'Branding', file: 'logo-files.zip', ip: '203.0.113.52', country: 'United States', browser: 'Safari', device: 'Desktop', os: 'Mac OS', on: '23-Dec-2026 11:05:41' },
  { id: '3266718390427', first: 'Sofia', last: 'Reyes', email: 'sofia@lumenyoga.example', phone: '+12025550116', type: 'Website', file: 'homepage-notes.docx', ip: '192.0.2.88', country: 'United States', browser: 'Chrome', device: 'Mobile', os: 'Android', on: '22-Dec-2026 09:27:03' },
  { id: '3266650172984', first: 'Liam', last: 'Foster', email: 'liam@fosterbuild.example', phone: '+12025550191', type: 'Branding', file: 'moodboard.pdf', ip: '198.51.100.64', country: 'United States', browser: 'Chrome', device: 'Desktop', os: 'Windows', on: '21-Dec-2026 02:16:55' },
];
const COLS: [string, number, number, (e: Entry) => string][] = [
  ['Id', 0, 148.6, (e) => `# ${e.id}`],
  ['First Name', 148.6, 105, (e) => e.first],
  ['Last Name', 253.6, 105, (e) => e.last],
  ['Email', 358.6, 210, (e) => e.email],
  ['Phone', 568.6, 130, (e) => e.phone],
  ['Project Type', 698.6, 120, (e) => e.type],
  ['Brand Files', 818.6, 168, (e) => e.file],
  ['Ip', 986.6, 124, (e) => e.ip],
];

export function Submissions({ title = TITLE }: { title?: string }) {
  const end = 203 + ENTRIES.length * 44 + 31;
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={288} y={73} w={32} h={32} className="flex items-center justify-center rounded-[7px] border" style={{ ...line, ...muted }}>
        <Ico d={BACK} />
      </At>
      <At x={332} y={73} className="text-[24px] leading-8 font-semibold whitespace-nowrap">
        Submissions{' '}
        <span className="font-normal" style={muted}>
          {title}
        </span>
      </At>
      <At x={288} y={127} w={236} h={32} className="flex items-center gap-2 rounded-[7px] border px-2 text-[13px]" style={{ ...line, ...muted }}>
        <Ico d={FIND} size={14} />
        Search submission...
      </At>
      <At x={1449.3} y={127} w={150.7} h={32} t="csv" className="flex items-center justify-center gap-1.5 rounded-[7px] border text-[13px] font-medium" style={line}>
        <Ico d={DOWNLOAD} />
        Download as Csv
      </At>
      <At x={288} y={169} w={1312} h={34} className="border-b" style={line}>
        {COLS.map(([l, x]) => (
          <At key={l} x={x + 12} y={9} className={cap} style={muted}>
            {l}
          </At>
        ))}
        <At x={1118} y={9} className={cap} style={muted}>
          Action
        </At>
      </At>
      {ENTRIES.map((e, i) => (
        <At key={e.id} x={288} y={203 + i * 44} w={1312} h={44} className={`text-[14px] leading-5 ${i < ENTRIES.length - 1 ? 'border-b' : ''}`} style={{ ...line, ...muted }}>
          {COLS.map(([l, x, w, get], c) => (
            <At key={l} x={x} y={0} w={w} h={43} className="truncate border-r px-3 pt-3" style={{ ...line, color: c === 0 || l === 'Brand Files' ? P : K.muted, fontWeight: c ? 400 : 500 }}>
              {get(e)}
            </At>
          ))}
          {[SEND, EYE, EDIT, USER_PLUS, TRASH].map((d, j) => (
            <At key={j} x={1118 + j * 38} y={7} w={30} h={30} t={j === 1 ? `view-${i}` : undefined} className="flex items-center justify-center rounded border" style={j === 4 ? { background: '#EF4444', borderColor: '#EF4444', color: K.onPri } : { borderColor: j === 3 ? K.soft : K.line, background: j === 3 ? K.soft : undefined, color: K.fg }}>
              <Ico d={d} />
            </At>
          ))}
        </At>
      ))}
      <At x={288} y={end} w={1312} h={1} style={{ background: K.line }} />
      <PagerRow x={288} y={end} n={ENTRIES.length} />
    </div>
  );
}

export function SubmissionPage({ e }: { e: Entry }) {
  const data: [string, string][] = [
    ['First Name', e.first],
    ['Last Name', e.last],
    ['Email', e.email],
    ['Phone', e.phone],
    ['Project Type', e.type],
    ['Brand Files', e.file],
  ];
  const info: [string, string, boolean?][] = [
    ['User IP:', e.ip, true],
    ['Country:', e.country, true],
    ['Browser:', e.browser],
    ['Device:', e.device],
    ['Os:', e.os],
    ['Submitted On:', e.on],
  ];
  const rule = (y: number) => <At x={16} y={y} w={378.2} h={1} style={{ background: K.line }} />;
  return (
    <div className="absolute inset-0 text-[16px] leading-6" style={{ animation: 'svc-fade .3s ease-out' }}>
      <At x={312} y={112} w={32} h={32} t="back" className="flex items-center justify-center rounded-lg border" style={{ ...line, ...muted, boxShadow: INPUT_SHADOW }}>
        <Ico d={BACK} size={15} />
      </At>
      <At x={356} y={97} className="flex items-center gap-2 text-[14px] leading-5 whitespace-nowrap">
        <span className="flex items-center gap-2" style={muted}>
          <Ico d={HOME} size={20} />
          Home
          <Ico d={NEXT} size={20} />
        </span>
        Forms
        <Ico d={NEXT} />
        {TITLE}
        <Ico d={NEXT} /># {e.id}
      </At>
      <At x={1365.1} y={107} w={210.9} h={40} className="flex items-center justify-center gap-4 rounded-md border text-[14px] font-medium" style={white}>
        <Ico d={PRINT} />
        Print This Submission
      </At>
      <At x={312} y={177} w={811.8} h={645} className="rounded-md border" style={line}>
        <At x={16} y={16} className="text-[20px] leading-7 font-medium" style={muted}>
          Form Data
        </At>
        {data.map(([l, v], i) => (
          <At key={l} x={16} y={68 + i * 81} w={777.8} h={65} t={`d-${l}`} className={i < data.length - 1 ? 'border-b' : ''} style={{ ...line, ...muted }}>
            <span className="block font-semibold">{l}</span>
            <span className="mt-2 block" style={{ color: l === 'Brand Files' ? GREEN : undefined }}>
              {v}
            </span>
          </At>
        ))}
      </At>
      <At x={1163.8} y={177} w={412.2} h={645} className="rounded-md border" style={line}>
        <At x={32} y={35} w={173.1} h={35} className="flex items-center justify-center border border-b-2 text-[14px] font-medium" style={{ ...line, color: P }}>
          Submission Details
        </At>
        <At x={205.1} y={35} w={173.1} h={34} className="flex items-center justify-center border text-[14px] font-medium" style={line}>
          Notes
        </At>
        <At x={16} y={80} w={378.2} h={547} className="rounded-lg" style={{ background: '#FBFAF9' }} />
        <At x={16} y={96} className="text-[20px] leading-7 font-medium" style={muted}>
          Submission Info
        </At>
        <At x={16} y={148} className="font-semibold" style={muted}>
          ID:
        </At>
        <At x={142} y={148}>#{e.id}</At>
        {rule(188)}
        <At x={16} y={205} className="font-semibold" style={muted}>
          Status:
        </At>
        <At x={142} y={205} w={180} h={40} className="flex items-center justify-between rounded-md border px-3 text-[14px]" style={{ ...white, ...muted }}>
          Select a status
          <ChevronDown size={16} strokeWidth={2} style={{ opacity: 0.5 }} />
        </At>
        <At x={142} y={249} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
          You can add status from settings page
        </At>
        {info.map(([l, v, link], i) => (
          <div key={l}>
            {rule(285 + i * 57)}
            <At x={16} y={302 + i * 57} className="font-semibold whitespace-nowrap" style={muted}>
              {l}
            </At>
            <At x={142} y={302 + i * 57} className="whitespace-nowrap" style={{ color: link ? GREEN : undefined }}>
              {v}
            </At>
          </div>
        ))}
      </At>
    </div>
  );
}

/* ── Customize ── */

export type Look = { message: string; to: string[]; draft: string; focus: 'message' | 'to' | null; btn: string; bg: string; scroll: number };
export const LOOK: Look = { message: 'Thanks for contact us, we will reach out to you as soon as possible', to: [], draft: '', focus: null, btn: '#0F172A', bg: '#E2E8F0', scroll: 0 };
/** As far as the page scrolls in this window. */
export const LOOK_END = 661;

const Swatch = ({ y, l, c, t }: { y: number; l: string; c: string; t?: string }) => (
  <>
    <Label x={338} y={y - 2}>{l}</Label>
    <At x={338} y={y + 22} w={50} h={30} t={t} className="rounded-lg border-2 transition-colors" style={{ ...line, background: c, boxShadow: SHADOW }} />
  </>
);

export function CustomizePage({ v }: { v: Look }) {
  return (
    <div className="absolute inset-0" style={{ animation: 'svc-fade .3s ease-out' }}>
      <div className="absolute inset-0" style={scrolled(v.scroll)}>
        <At x={288} y={146} w={1312} h={1471} style={{ background: K.soft }} />
        <At x={288} y={146} w={542.5} h={1471} style={{ background: K.bg }} />
        <At x={288} y={73} w={1312} h={73} className="border-b text-[14px] font-medium" style={{ ...line, background: K.bg }}>
          <At x={50} y={16} w={95} h={40} className="flex items-center gap-2 rounded-md border px-4" style={line}>
            <Ico d={BACK} size={20} />
            Back
          </At>
          <At x={161} y={24} className="text-[16px] leading-6 font-normal whitespace-nowrap" style={{ color: GREEN }}>
            {TITLE}
          </At>
          <At x={1142.7} y={16} w={109.3} h={40} className="flex items-center justify-center gap-2 rounded-md" style={pri}>
            <Ico d={OPEN} />
            Preview
          </At>
        </At>

        <Label x={338} y={200} req>
          Title
        </Label>
        <Input x={338} y={228} w={442.5} v={TITLE} />
        <Label x={338} y={288}>Description</Label>
        <At x={338} y={316} w={442.5} h={206} className="rounded-lg border" style={line}>
          <At x={0} y={0} w={440.5} h={120} className="border-b px-6 pt-[22px] text-[14px] leading-[21px]" style={line}>
            {ABOUT}
          </At>
          <At x={12} y={124} w={40} h={40} className="flex items-center gap-1 rounded-md bg-white text-[14px]">
            H6
            <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.5 }} />
          </At>
          <At x={56} y={128} w={32} h={32} className="rounded-md" style={{ background: '#EEECE8' }} />
          {[1, 0, 2, 3, 4, 5, 9, 10, 11, 12].map((n, i) => (
            <Ico key={n} d={TEXT_TOOLS[n][2]} style={{ position: 'absolute', left: 64 + i * 36, top: 136 }} />
          ))}
          <Ico d={IMAGE_UP} style={{ position: 'absolute', left: 12, top: 176 }} />
        </At>
        <Label x={338} y={542} req>
          Button Text
        </Label>
        <Input x={338} y={570} w={442.5} v="Submit" />
        <Label x={338} y={630} req>
          Submit Message
        </Label>
        <At x={338} y={658} w={442.5} h={80} t="message" className="rounded-md border px-3 py-2 text-[14px] leading-5" style={white}>
          {v.message}
          <Caret on={v.focus === 'message'} />
        </At>
        <At x={338} y={754} className="text-[14px] leading-5 font-medium" style={muted}>
          Recipients
        </At>
        <At x={338} y={778} w={442.5} h={46} t="to" className="flex items-center gap-2 rounded-md border px-2 text-[14px] leading-5" style={line}>
          {v.to.map((m) => (
            <span key={m} className="flex h-7 items-center gap-1 rounded-md px-2 whitespace-nowrap" style={{ background: K.infoBg, animation: 'svc-fade .15s ease-out' }}>
              {m}
              <X size={14} strokeWidth={2} />
            </span>
          ))}
          <span className="flex h-7 flex-1 items-center bg-white pl-1 whitespace-nowrap" style={{ color: v.draft ? K.fg : '#9CA3AF' }}>
            {v.draft || (v.focus === 'to' || v.to.length ? '' : 'Enter email addresses...')}
            <Caret on={v.focus === 'to'} />
          </span>
        </At>
        <At x={338} y={828} w={442.5} className="text-[14px] leading-5" style={muted}>
          Enter multiple email addresses (press Enter, Tab, or comma after each email)
        </At>
        <Label x={338} y={887}>Show Header Part</Label>
        <Switch x={467.1} y={884} on />
        <Label x={338} y={922}>Cover Image</Label>
        <DropFiles x={338} y={946} w={442.5} h={181} note="640x160 image size is recommended" />
        <Label x={338} y={1146} req>
          Redirect after submit form
        </Label>
        <Switch x={531.5} y={1143} />
        <Swatch y={1183} l="Button Color" c="#FFFFFF" />
        <Swatch y={1251} l="Button Background Color" c={v.btn} t="c-btn" />
        <Swatch y={1319} l="Button Hover Color" c="#FFFFFF" />
        <Swatch y={1387} l="Button Hover Background Color" c="#4B515E" />
        <Swatch y={1455} l="Background Color" c={v.bg} t="c-bg" />
        <At x={338} y={1523} w={160} h={44} t="save" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={pri}>
          Save Changes
        </At>

        {/* The form as clients will see it. */}
        <At x={892.8} y={170} w={651} h={968} className="transition-colors duration-300" style={{ background: v.bg }}>
          <At x={44} y={56} className="text-[24px] leading-8 font-semibold" style={muted}>
            {TITLE}
          </At>
          <At x={44} y={96} className="text-[14px] leading-[21px]">
            {ABOUT}
          </At>
          <Label x={44} y={175} req>
            First Name
          </Label>
          <Input x={44} y={199} w={273.5} ph="enter first name" />
          <Label x={333.5} y={175} req>
            Last Name
          </Label>
          <Input x={333.5} y={199} w={273.5} ph="enter last name" />
          <Label x={44} y={259} req>
            Email
          </Label>
          <Input x={44} y={287} w={563} ph="enter your email address" />
          <Label x={44} y={347} req>
            Phone
          </Label>
          <PhoneInput x={44} y={375} w={563} divided={false} />
          <Label x={44} y={433} req>
            Project Type
          </Label>
          <Select x={44} y={461} w={563} ph="Select..." />
          <Label x={44} y={519} req>
            Brand Files
          </Label>
          <DropFiles x={44} y={547} w={563} h={181} types={ALL_FILES} className="capitalize" />
          <At x={44} y={744} w={81.6} h={38} className="flex items-center justify-center rounded-md border text-[14px] font-semibold text-white transition-colors duration-300" style={{ ...line, background: v.btn }}>
            Submit
          </At>
          <At x={262.9} y={838} className="flex items-center gap-2 text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
            Powered by
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Taskip" width={50} height={15} />
          </At>
        </At>
      </div>
    </div>
  );
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
function hsv(hex: string) {
  const [r, g, b] = rgb(hex).map((n) => n / 255);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s: max ? d / max : 0, v: max };
}

/** The colour picker under (or above) a swatch. `hex` is what is typed so far. */
export function ColorPicker({ y, c, hex }: { y: number; c: string; hex: string }) {
  const { h, s, v } = hsv(c);
  const box: CSSProperties = { boxShadow: 'inset 0 0 0 1px #ccc' };
  return (
    <At x={244} y={y} w={238} h={234} className="z-20 rounded-md bg-white" style={{ boxShadow: SHADOW, animation: 'svc-in .18s ease-out' }}>
      <At x={20} y={0} w={218} h={234} className="rounded bg-white text-[11px] leading-[16.5px]" style={{ boxShadow: '0 0 0 1px rgba(0,0,0,.15), 0 8px 16px rgba(0,0,0,.15)' }}>
        <At x={10} y={10} w={198} h={150} style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${h} 100% 50%)` }}>
          <At x={198 * s - 4} y={150 * (1 - v) - 4} w={8} h={8} className="rounded-full border-[1.5px] border-white" style={{ boxShadow: '0 0 1px 1px rgba(0,0,0,.3)', transition: 'left .3s, top .3s' }} />
        </At>
        <At x={10} y={164} w={170} h={10} style={{ background: 'linear-gradient(to right, #f00, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00)' }}>
          <At x={(h / 360) * 170 - 2} y={1} w={4} h={8} className="rounded-[1px] bg-white" style={{ boxShadow: '0 0 2px rgba(0,0,0,.6)', transition: 'left .3s' }} />
        </At>
        <At x={10} y={178} w={170} h={10} style={{ background: `linear-gradient(to right, transparent, ${c}), repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 0 0 / 10px 10px` }}>
          <At x={165} y={1} w={4} h={8} className="rounded-[1px] bg-white" style={{ boxShadow: '0 0 2px rgba(0,0,0,.6)' }} />
        </At>
        <At x={184} y={164} w={24} h={24} className="rounded-sm" style={{ background: c, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.15), inset 0 0 4px rgba(0,0,0,.25)' }} />
        {[hex, ...rgb(c).map(String), '100'].map((n, i) => (
          <At key={i} x={i ? 74 + (i - 1) * 34.8 : 10} y={196} w={i ? 29.8 : 58} h={36} className="text-center" style={{ color: '#999' }}>
            <span data-t={i ? undefined : 'hex'} className="flex h-[20.5px] items-center overflow-hidden px-[3px]" style={{ ...box, color: '#666' }}>
              {n}
              <Caret on={!i} />
            </span>
            {['Hex', 'R', 'G', 'B', 'A'][i]}
          </At>
        ))}
      </At>
    </At>
  );
}
