'use client';

import type { CSSProperties, ReactNode } from 'react';
import { Check, ChevronDown, Circle, CircleQuestionMark, Search, Settings, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { WorkspaceMark } from '../../(homepage)/_mockups/app/ui';
import { At, K } from './ServiceAppScreens';
import { Discord, EASE, P, Stage } from './PortalAppParts';
import { Ico } from './DocAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { PENCIL, PLUS, SEARCH, SEND } from './ChatAppScreens';

/*
 * Emails hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport: the
 * Emails page, its Email Summary card, the reply box with its tone list, and the Link to task
 * dialog. People, addresses and emails are samples.
 */

/* ── Icons the app uses ── */

export const MAIL = ['M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z', 'M3 7l9 6l9 -6'];
const OPENED = ['M3 9l9 6l9 -6l-9 -6l-9 6', 'M21 9v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10', 'M3 19l6 -6', 'M15 13l6 6'];
const INBOX = ['M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z', 'M4 13h3l3 3h4l3 -3h3'];
const STAR = ['M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z'];
const CLOCK = ['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M12 7v5l3 3'];
const ARCHIVE = ['M3 4m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z', 'M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-10', 'M10 12l4 0'];
const TRASH = ['M4 7l16 0', 'M10 11l0 6', 'M14 11l0 6', 'M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12', 'M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3'];
const SPAM = ['M13.5 19h-8.5a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v6', 'M3 7l9 6l9 -6', 'M22 22l-5 -5', 'M17 22l5 -5'];
export const DOWN = ['M6 9l6 6l6 -6'];
export const RIGHT = ['M9 6l6 6l-6 6'];
const FILTER = ['M4 4h16v2.172a2 2 0 0 1 -.586 1.414l-4.414 4.414v7l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227z'];
const UNFILTER = ['M8 4h12v2.172a2 2 0 0 1 -.586 1.414l-3.914 3.914m-.5 3.5v4l-6 2v-8.5l-4.48 -4.928a2 2 0 0 1 -.52 -1.345v-2.227', 'M3 3l18 18'];
const REFRESH = ['M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4', 'M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4'];
const SORT = ['M3 9l4 -4l4 4m-4 -4v14', 'M21 15l-4 4l-4 -4m4 4v-14'];
export const BRAIN = ['M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8', 'M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8', 'M17.5 16a3.5 3.5 0 0 0 0 -7h-.5', 'M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0', 'M6.5 16a3.5 3.5 0 0 1 0 -7h.5', 'M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10'];
const SPARK = ['M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z'];
const TAGS = ['M3 8v4.172a2 2 0 0 0 .586 1.414l5.71 5.71a2.41 2.41 0 0 0 3.408 0l3.592 -3.592a2.41 2.41 0 0 0 0 -3.408l-5.71 -5.71a2 2 0 0 0 -1.414 -.586h-4.172a2 2 0 0 0 -2 2z', 'M18 19l1.592 -1.592a4.82 4.82 0 0 0 0 -6.816l-4.592 -4.592', 'M7 10h-.01'];
const REPLY = ['M9 14l-4 -4l4 -4', 'M5 10h11a4 4 0 1 1 0 8h-1'];
const FORWARD = ['M15 14l4 -4l-4 -4', 'M19 10h-11a4 4 0 1 0 0 8h1'];
const FOLDER = ['M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2'];
const TASK = ['M9.615 20h-2.615a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8', 'M14 19l2 2l4 -4', 'M9 8h4', 'M9 12h2'];
export const CLOSE = ['M18 6l-12 12', 'M6 6l12 12'];
const SPIN = ['M12 3a9 9 0 1 0 9 9'];
const BOLT = ['M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11'];
const WAND = ['M6 21l15 -15l-3 -3l-15 15l3 3', 'M15 6l3 3', 'M9 3a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2', 'M19 13a2 2 0 0 0 2 2a2 2 0 0 0 -2 2a2 2 0 0 0 -2 -2a2 2 0 0 0 2 -2'];

const H1 = ['M4 6v12', 'M12 6v12', 'M11 18h2', 'M3 18h2', 'M4 12h8', 'M3 6h2', 'M11 6h2'];
/** The editor's tools by their left edge from the editor; a number alone is a divider. */
const TOOLS: ([number, string[], string?] | number)[] = [
  [15, ['M7 20v-16h5.5a4 4 0 0 1 0 9h-5.5']],
  [45, ['M19 18v-8l-2 2', ...H1]],
  [75, ['M17 12a2 2 0 1 1 4 0c0 .591 -.417 1.318 -.816 1.858l-3.184 4.143l4 0', ...H1]],
  [105, ['M19 14a2 2 0 1 0 -2 -2', 'M17 16a2 2 0 1 0 2 -2', ...H1]],
  133,
  [146, ['M7 5h6a3.5 3.5 0 0 1 0 7h-6z', 'M13 12h1a3.5 3.5 0 0 1 0 7h-7v-7']],
  [176, ['M11 5l6 0', 'M7 19l6 0', 'M14 5l-4 14']],
  [206, ['M7 5v5a5 5 0 0 0 10 0v-5', 'M5 19h14']],
  [236, ['M5 12l14 0', 'M16 6.5a4 2 0 0 0 -4 -1.5h-1a3.5 3.5 0 0 0 0 7h2a3.5 3.5 0 0 1 0 7h-1.5a4 2 0 0 1 -4 -1.5']],
  264,
  [277, ['M9 6l11 0', 'M9 12l11 0', 'M9 18l11 0', 'M5 6l0 .01', 'M5 12l0 .01', 'M5 18l0 .01']],
  [307, ['M11 6h9', 'M11 12h9', 'M12 18h8', 'M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4', 'M6 10v-6l-2 2']],
  [337, ['M7 8l-4 4l4 4', 'M17 8l4 4l-4 4', 'M14 4l-4 16']],
  365,
  [378, ['M4 6l16 0', 'M4 12l10 0', 'M4 18l14 0']],
  [408, ['M4 6l16 0', 'M8 12l8 0', 'M6 18l12 0']],
  [438, ['M4 6l16 0', 'M10 12l10 0', 'M6 18l14 0']],
  466,
  [479, ['M9 15l6 -6', 'M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464', 'M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463']],
  [509, ['M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0', 'M9 10l.01 0', 'M15 10l.01 0', 'M9.5 15a3.5 3.5 0 0 0 5 0']],
  [539, ['M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5']],
  [569, SPARK, K.info],
  597,
  [608, ['M16 4l4 0l0 4', 'M14 10l6 -6', 'M8 20l-4 0l0 -4', 'M4 20l6 -6', 'M16 20l4 0l0 -4', 'M14 14l6 6', 'M8 4l-4 0l0 4', 'M4 4l6 6']],
];

/* ── Samples ── */

export const BOX = 'hello@brightline.studio';
export type Mail = { who: string; from: string; at: string; subject: string; unread?: boolean; to?: string };
export const EMMA: Mail = { who: 'Emma Davis', from: 'emma@northlane.com', at: '2 minutes ago', subject: 'Homepage approved, launch on January 12', unread: true };
export const LUCAS: Mail = { who: 'Lucas Hart', from: 'lucas@brightline.studio', at: '40 minutes ago', subject: 'Test site is ready to check' };
export const MAILS: Mail[] = [
  EMMA,
  LUCAS,
  { who: 'Harbor Coffee', from: 'team@harborcoffee.co', at: '1 hour ago', subject: 'Can we add two more menu pages?', unread: true },
  { who: 'Olivia Reed', from: 'olivia@brightline.studio', at: '2 hours ago', subject: 'Notes from the Monday call' },
  { who: 'Nina Walsh', from: 'nina@fernandco.com', at: '3 hours ago', subject: 'Quotation signed, thank you!' },
  { who: 'Greenfield Dental Clinic', from: 'office@greenfielddental.com', at: '5 hours ago', subject: 'New photos for the team page', unread: true },
  { who: 'Theo Marsh', from: 'theo@marshlegal.com', at: '18 hours ago', subject: 'Question about invoice INV-0042' },
  { who: 'Atlas Fitness', from: 'hi@atlasfitness.co', at: '20 hours ago', subject: 'Logo files, final version' },
  { who: 'Lakeview Hotel', from: 'marketing@lakeviewhotel.com', at: '22 hours ago', subject: 'Support plan for next year', unread: true },
  { who: 'Hannah Cole', from: 'hannah@colebakery.com', at: '1 day ago', subject: 'Re: Online order form' },
  { who: 'Amir Saleh', from: 'amir@salehstudio.com', at: '1 day ago', subject: 'Friday works for the design review' },
  { who: 'Tessa Grant', from: 'tessa@grantinteriors.com', at: '1 day ago', subject: 'Feedback on the first draft' },
  { who: 'Northlane', from: 'accounts@northlane.com', at: '2 days ago', subject: 'Payment sent for the first milestone' },
  { who: 'Cedar & Pine', from: 'hello@cedarandpine.co', at: '2 days ago', subject: 'We loved the new product page' },
  { who: 'Luna Travel', from: 'info@lunatravel.co', at: '2 days ago', subject: 'Do you also build booking sites?' },
  { who: 'Aria Bennett', from: 'aria@bennettphoto.com', at: '3 days ago', subject: 'Portfolio pictures are in the folder' },
];

const INK: Record<string, string> = { A: '#DCFCE7', E: '#CCFBF1', G: '#DCFCE7', H: '#CCFBF1', L: '#E0E7FF', N: '#EDE9FE', O: '#FFEDD5' };
const Face = ({ who, size = 32 }: { who: string; size?: number }) => (
  <span className="flex shrink-0 items-center justify-center rounded-full text-[12px] leading-[18px] font-medium" style={{ width: size, height: size, background: INK[who[0]] ?? '#FEF3C7', color: '#374151' }}>
    {who[0]}
  </span>
);
export const Spinning = ({ size }: { size: number }) => (
  <span className="flex animate-spin">
    <Ico d={SPIN} size={size} />
  </span>
);

/* ── Menu, folders and the list ── */

const RAIL: [number, string[]][] = [
  [106, ['M21 21l-4.34 -4.34', 'M11 3a8 8 0 1 0 0 16a8 8 0 1 0 0 -16']],
  [150, ['M13 5h8', 'M13 9h5', 'M13 15h8', 'M13 19h5', 'M3 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z', 'M3 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z']],
  [188, MAIL],
  [226, ['M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9', 'M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1']],
  [293, ['M9 4h3l2 2h5a2 2 0 0 1 2 2v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2', 'M17 17v2a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2h2']],
  [333, ['M16.555 3.843l3.602 3.602a2.877 2.877 0 0 1 0 4.069l-2.643 2.643a2.877 2.877 0 0 1 -4.069 0l-.301 -.301l-6.558 6.558a2 2 0 0 1 -1.239 .578l-.175 .008h-1.172a1 1 0 0 1 -.993 -.883l-.007 -.117v-1.172a2 2 0 0 1 .467 -1.284l.119 -.13l.414 -.414h2v-2h2v-2l2.144 -2.144l-.301 -.301a2.877 2.877 0 0 1 0 -4.069l2.643 -2.643a2.877 2.877 0 0 1 4.069 0z', 'M15 9h.01']],
  [373, ['M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1', 'M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M17 10h2a2 2 0 0 1 2 2v1', 'M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0', 'M3 13v-1a2 2 0 0 1 2 -2h2']],
  [413, ['M14 3v4a1 1 0 0 0 1 1h4', 'M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z', 'M9 7l1 0', 'M9 13l6 0', 'M13 17l2 0']],
  [453, ['M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 6l8 0', 'M16 6l4 0', 'M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 12l2 0', 'M10 12l10 0', 'M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 18l11 0', 'M19 18l1 0']],
];

const EMAILS = 2;
export const CONTACTS = 6;
/** The collapsed menu as the live page shows it, laid over the shared one; `on` is the lit row. */
export const Rail = ({ on = EMAILS }: { on?: number | 'settings' }) => (
  <At x={0} y={0} w={72} h={956} className="z-[5]" style={{ background: K.side, color: K.sideText }}>
    <At x={20} y={20}>
      <WorkspaceMark size={32} />
    </At>
    {RAIL.map(([y, d], i) => (
      <At key={y} x={8} y={y - 18} w={56} h={36} t={`rail-${i}`} className="flex items-center justify-center rounded-lg" style={{ background: i === on ? '#fff' : undefined, color: i ? undefined : K.muted }}>
        <Ico d={d} size={i ? 20 : 18} sw={1.8} />
        {i === EMAILS && <span className="absolute h-1.5 w-1.5 rounded-full" style={{ right: 6, top: 6, background: '#EF4444' }} />}
      </At>
    ))}
    <At x={31} y={252} style={muted}>
      <Ico d={PLUS} size={11} />
    </At>
    <At x={0} y={819} w={72} h={1} style={{ background: 'rgba(0,0,0,.07)' }} />
    <At x={8} y={828} w={56} h={40} className="flex items-center justify-center rounded-lg" style={{ background: on === 'settings' ? '#fff' : undefined }}>
      <Settings size={20} strokeWidth={1.8} />
    </At>
    <At x={27} y={881} style={{ color: P }}>
      <CircleQuestionMark size={18} strokeWidth={2} />
    </At>
    <At x={25} y={918}>
      <Discord />
    </At>
  </At>
);

const FOLDERS: [string, string[]][] = [
  ['Inbox', INBOX],
  ['Favorites', STAR],
  ['Sent', SEND],
  ['Drafts', PENCIL],
  ['Outbox', CLOCK],
  ['Archive', ARCHIVE],
  ['Trash', TRASH],
  ['Spam', SPAM],
];

/** `boxes` are the connected mailboxes; the one named by `open` shows its own folders. */
export function Folders({ unread, boxes = [BOX], open }: { unread: number; boxes?: string[]; open?: string | null }) {
  return (
    <At x={72} y={73} w={254.7} h={883} style={{ background: K.soft }}>
      <At x={8} y={12} w={238} h={36} className="flex items-center justify-center gap-2 rounded-md text-[14px] leading-5 font-medium" style={{ background: P, color: K.onPri }}>
        <Ico d={PLUS} />
        Compose
      </At>
      <At x={16} y={72} className="flex items-center gap-1.5 text-[12px] leading-[18px] font-semibold tracking-[.05em] uppercase" style={muted}>
        <Ico d={DOWN} size={14} />
        Folders
      </At>
      {FOLDERS.map(([l, d], i) => (
        <At key={l} x={8} y={98 + i * 33} w={238} h={29} className={`flex items-center gap-2 rounded-md px-2 text-[14px] leading-[21px] ${i ? '' : 'font-medium'}`} style={{ background: i ? undefined : K.bg, color: i ? K.fg : P }}>
          <Ico d={d} size={20} style={{ color: i ? K.muted : P }} />
          <span className="flex-1">{l}</span>
          {!i && (
            <span className="rounded-full px-[9px] text-[11px] leading-[18px] font-semibold" style={{ background: P, color: K.onPri }}>
              {unread}
            </span>
          )}
        </At>
      ))}
      <At x={16} y={374} className="text-[12px] leading-[18px] font-semibold tracking-[.05em] uppercase" style={muted}>
        Mailboxes
      </At>
      <At x={16} y={396} w={230}>
        {boxes.map((b) => (
          <div key={b}>
            <div data-t={`box-${b}`} className="flex h-[31.5px] items-center gap-1.5 text-[13px] leading-[19.5px] font-medium whitespace-nowrap">
              <Ico d={b === open ? DOWN : RIGHT} size={14} style={{ color: K.muted }} />
              {b}
            </div>
            {b === open &&
              FOLDERS.map(([l, d], i) => (
                <div key={l} className="flex h-[31.5px] items-center gap-2 pl-5 text-[13px] leading-[19.5px]" style={{ animation: 'svc-fade .25s ease-out' }}>
                  <Ico d={d} style={{ color: K.muted }} />
                  <span className="flex-1">{l}</span>
                  {!i && (
                    <span className="mr-2 rounded-full px-[7px] text-[11px] leading-[17px] font-semibold" style={{ background: 'rgba(0,179,137,.12)', color: P }}>
                      1
                    </span>
                  )}
                </div>
              ))}
          </div>
        ))}
      </At>
    </At>
  );
}

/** `open` and `read` name emails by subject; `chip` is the filter in use. */
export function List({ open, read = [], unread, total = 20, mails = MAILS, chip }: { open: string; read?: string[]; unread: number; total?: number; mails?: Mail[]; chip?: { l: string; dot?: string } | null }) {
  const down = chip ? 44.5 : 0;
  const tabs: [string, number, string[] | null][] = [
    ['All', total, null],
    ['Read', total - unread, OPENED],
    ['Unread', unread, MAIL],
  ];
  return (
    <At x={326.7} y={73} w={382} h={883} className="overflow-hidden" style={{ background: K.soft }}>
      <At x={12} y={12} w={231} h={36} className="flex items-center gap-3 rounded-md border bg-white px-[11px] text-[14px] leading-5 shadow-sm" style={{ ...line, ...muted }}>
        <Ico d={SEARCH} />
        Search emails...
      </At>
      {[FILTER, REFRESH, SORT].map((d, i) => (
        <At key={i} x={249 + i * 42} y={12} w={36} h={36} t={i ? undefined : 'filter'} className="flex items-center justify-center rounded-md border shadow-sm" style={{ borderColor: chip && !i ? P : K.line, color: chip && !i ? P : undefined, background: K.bg }}>
          <Ico d={d} />
        </At>
      ))}
      {chip && (
        <At x={12} y={48} w={357} h={36.5} className="flex items-center justify-between rounded-md border px-3 text-[11px] leading-[16.5px]" style={{ ...line, animation: 'svc-fade .25s ease-out' }}>
          <span className="flex h-[22.5px] items-center gap-1.5 rounded-full border px-2 font-medium" style={{ ...line, background: K.bg }}>
            {chip.dot && <span className="h-2 w-2 rounded-full" style={{ background: chip.dot }} />}
            {chip.l}
            <Ico d={CLOSE} size={10} style={{ color: K.muted }} />
          </span>
          <span className="flex items-center gap-1" style={muted}>
            <Ico d={UNFILTER} size={12} />
            Reset
          </span>
        </At>
      )}
      <At x={8} y={72 + down} w={365} h={32} className="flex gap-4 border-b text-[12px] leading-[18px]" style={line}>
        {tabs.map(([l, n, d], i) => (
          <span key={l} className={`flex h-8 items-center gap-1.5 border-b-2 ${i ? '' : 'font-semibold'}`} style={{ borderColor: i ? 'transparent' : P, color: i ? K.muted : P }}>
            {d && <Ico d={d} size={14} />}
            {l}
            <span className="rounded-full px-1.5 py-0.5 text-[11px] leading-[11px] font-medium" style={{ background: P, color: K.onPri }}>
              {n}
            </span>
          </span>
        ))}
      </At>
      {mails.map((m, i) => {
        const on = m.subject === open;
        const bold = m.unread && !read.includes(m.subject);
        return (
          <At key={m.subject} x={0} y={104 + down + i * 50.25} t={`mail-${i}`} w={377} h={50.25} className="border-b" style={{ ...line, background: on ? K.bg : undefined, boxShadow: on ? `inset 2px 0 0 ${P}` : undefined }}>
            <At x={on ? 14 : 12} y={7}>
              <Face who={m.who} />
            </At>
            <At x={on ? 54 : 52} y={6} w={on ? 309 : 311} className="flex h-[18px] items-center">
              <span className={`max-w-[120px] shrink-0 truncate text-[14px] leading-[17.5px] ${bold ? 'font-semibold' : ''}`} style={bold ? undefined : muted}>
                {m.who}
              </span>
              <span className="ml-1 min-w-0 flex-1 truncate text-[10px] leading-[15px]" style={muted}>
                {m.to ?? BOX}
              </span>
              <span className="mr-5 ml-2 shrink-0 text-[12px] leading-[18px]" style={muted}>
                {m.at}
              </span>
            </At>
            <At x={on ? 54 : 52} y={26} w={311} className={`truncate text-[13px] leading-[16.25px] ${bold ? 'font-semibold' : ''}`} style={bold ? undefined : muted}>
              {m.subject}
            </At>
          </At>
        );
      })}
    </At>
  );
}

/* ── The open email ── */

const ASKED: [ReactNode, string, string] = [
  <span key="top">
    <strong className="font-semibold">Emma Davis</strong> approved the homepage design and wants to launch on <strong className="font-semibold">January 12</strong>.
  </span>,
  'Add the pricing table before the launch',
  'Send the final invoice this week',
];
const SUMMARY_H = 135.5;
const LOADING_H = 109;

function Summary({ ready, lines }: { ready: boolean; lines?: [ReactNode, string, string] }) {
  const [top, one, two] = lines ?? ASKED;
  return (
    <At x={24} y={60} w={843.3} h={ready ? SUMMARY_H : LOADING_H} className="overflow-hidden rounded-lg border p-3 shadow-sm" style={{ background: K.infoBg, borderColor: 'rgba(60,131,246,.3)', color: K.info, transition: `height .25s ${EASE}`, animation: 'svc-in .25s ease-out' }}>
      <div className="flex items-center gap-1.5 text-[14px] leading-[21px] font-semibold" style={{ height: ready ? 24.5 : 21 }}>
        <Ico d={SPARK} size={14} />
        Email Summary
        <Ico d={DOWN} size={14} />
        <span className="flex-1" />
        {ready && (
          <span data-t="draft" className="flex items-center gap-1 px-2 text-[11px] leading-[16.5px] font-medium">
            <Ico d={PENCIL} size={12} />
            Draft reply
          </span>
        )}
        <span className="mr-[3px]">
          <Ico d={CLOSE} size={14} />
        </span>
      </div>
      {ready ? (
        <div className="mt-2.5 text-[14px] leading-[21px]" style={{ ...muted, animation: 'svc-fade .4s ease-out' }}>
          {top}
          <div className="mt-2 pl-2">•&ensp;{one}</div>
          <div className="mt-1 pl-2">•&ensp;{two}</div>
        </div>
      ) : (
        ['100%', '80%', '60%'].map((w, i) => <div key={w} className="h-3 animate-pulse rounded" style={{ width: w, marginTop: i ? 8 : 10, background: K.infoBg }} />)
      )}
    </At>
  );
}

const ACTIONS: [string, string[], number, number][] = [
  ['Reply', REPLY, 4, 84.1],
  ['Forward', FORWARD, 93.1, 91.2],
  ['Move to', FOLDER, 189.3, 90.1],
  ['Link to task', TASK, 284.4, 109.5],
  ['Delete', TRASH, 398.9, 80.8],
  ['Mark as Unread', MAIL, 484.7, 134.9],
];

const Actions = ({ y }: { y: number }) => (
  <At x={24} y={y} w={625.6} h={40} className="rounded-full border shadow-sm" style={{ ...line, background: K.bg, transition: `top .25s ${EASE}` }}>
    {ACTIONS.map(([l, d, x, w], i) => (
      <At key={l} x={x} y={4} w={w} h={30} t={`act-${l}`} className="flex items-center justify-center gap-1.5 rounded-full text-[12px] leading-[18px] font-medium whitespace-nowrap" style={{ background: i ? undefined : P, color: i === 4 ? K.danger : i ? K.fg : K.onPri }}>
        <Ico d={d} size={14} />
        {l}
        {i > 0 && <span className="absolute h-5 w-px" style={{ left: -3, top: 5, background: K.line }} />}
      </At>
    ))}
  </At>
);

/** One message of the thread; `h` is its height. A closed one is a row with its first words. */
export function Letter({ who, from, to, at, h, fresh, closed, t, children }: { who: string; from: string; to: string; at: string; h: number; fresh?: boolean; closed?: boolean; t?: string; children: ReactNode }) {
  return (
    <div data-t={t} className="relative mb-[13px] rounded-lg border" style={{ ...line, height: closed ? 80 : h, background: K.bg, transition: `height .3s ${EASE}`, animation: fresh ? 'svc-in .35s ease-out' : undefined }}>
      <At x={14} y={closed ? 23 : 13}>
        <Face who={who} />
      </At>
      <At x={56} y={10} className="text-[14px] leading-5 font-medium whitespace-nowrap">
        {who}
      </At>
      <At x={56} y={30} className="text-[12px] leading-[18px] whitespace-nowrap" style={muted}>
        {from} → {to}
      </At>
      <At x={600} y={closed ? 31 : 21} w={197} className="text-right text-[11px] leading-[16.5px]" style={muted}>
        {at}
      </At>
      <At x={807} y={closed ? 31 : 21} className={closed ? '' : 'rotate-180'} style={muted}>
        <Ico d={DOWN} />
      </At>
      {closed ? (
        <At x={56} y={50} w={681} className="truncate text-[12px] leading-[18px]" style={muted}>
          {children}
        </At>
      ) : (
        <At x={14} y={62} w={809} h={h - 78} className="rounded-sm bg-white px-6 py-4 text-[14px] leading-[21px] whitespace-pre-wrap" style={{ animation: 'svc-fade .3s ease-out' }}>
          {children}
        </At>
      )}
    </div>
  );
}

export const ASK = `Hi Noah,

The new homepage looks great and our team has approved it. We want to launch on January 12.

Two things before we go live:
1. Please add the pricing table under the features section.
2. Please send the final invoice this week, so we can pay it before the launch.

Can you confirm the date?

Thanks,
Emma Davis
Northlane`;
export const READY = `Hi Noah,

The test site is ready. Please check the pages on your phone too.

Lucas`;
const ROUGH = 'jan 12 works. pricing table tomorrow, invoice today.';
const POLISHED = `Hi Emma,

Thank you, January 12 works! We will add the pricing table tomorrow and send the final invoice today.

Talk soon,
Noah`;

const TONES = ['Professional', 'Friendly', 'Formal', 'Casual', 'Concise'];

export type Reply = Pick<St, 'focus' | 'text' | 'nice' | 'busy' | 'tones' | 'tone' | 'hot'>;
/** `extra` is a list that opens over the box. */
export function ReplyBox({ s, to = EMMA, extra }: { s: Reply; to?: Mail; extra?: ReactNode }) {
  const row = (y: number, h: number, l: string, children: ReactNode) => (
    <At x={0} y={y} w={837.3} h={h} className="flex items-center gap-2 border-b px-4 text-[14px] leading-5" style={line}>
      <span className="font-medium" style={muted}>
        {l}
      </span>
      {children}
    </At>
  );
  const dim: CSSProperties = { opacity: s.text ? 1 : 0.5 };
  return (
    <div className="relative h-[455px] rounded-lg border" style={{ ...line, background: K.bg, animation: 'svc-in .3s ease-out' }}>
      <At x={0} y={0} w={837.3} h={41} className="flex items-center justify-between rounded-t-lg border-b px-4 text-[14px] leading-5 font-medium" style={{ ...line, background: K.soft }}>
        Reply
        <Ico d={CLOSE} size={20} style={{ color: K.muted }} />
      </At>
      {row(
        41,
        37,
        'From:',
        <>
          <span className="flex-1">Gmail &lt;{BOX}&gt;</span>
          <ChevronDown size={16} style={muted} />
        </>,
      )}
      {row(
        78,
        45,
        'To:',
        <>
          <span className="flex h-7 items-center gap-2 rounded-full px-2" style={{ background: K.soft }}>
            <Face who={to.who} size={20} />
            {to.who}
          </span>
          <span className="flex-1" />
          <span data-t="quick" className="-mt-4 flex items-center gap-1.5" style={muted}>
            <Ico d={BOLT} size={14} />
            Quick Reply
          </span>
          {['CC', 'BCC'].map((l) => (
            <span key={l} className="-mt-4 -mr-2 ml-2 text-[12px] font-medium" style={{ color: P }}>
              {l}
            </span>
          ))}
        </>,
      )}
      {row(123, 57, 'Subject:', `Re: ${to.subject}`)}
      <At x={16} y={192} w={805.3} h={167} t="editor" className="rounded-md border" style={line}>
        <At x={0} y={0} w={803.3} h={45} className="rounded-t-md border-b" style={{ ...line, background: K.soft }}>
          {TOOLS.map((t) =>
            typeof t === 'number' ? (
              <span key={t} className="absolute h-6 w-px" style={{ left: t - 1, top: 10, background: K.line }} />
            ) : (
              <span key={t[0]} className="absolute" style={{ left: t[0] - 1, top: 14, color: t[2] ?? K.muted }}>
                <Ico d={t[1]} />
              </span>
            ),
          )}
        </At>
        <At x={0} y={45} w={803.3} h={119} className="overflow-hidden px-2.5 pt-2 text-[14px] leading-[17.5px] whitespace-pre-wrap" style={{ opacity: s.busy ? 0.5 : 1, transition: 'opacity .2s' }}>
          <span key={s.nice ? 'nice' : 'rough'} style={{ animation: s.nice ? 'svc-fade .4s ease-out' : undefined }}>
            {s.text}
          </span>
          {s.focus && <Caret />}
          {!s.text && <span style={muted}>Write your reply...</span>}
        </At>
        <span className="absolute h-1 w-12 rounded-full" style={{ left: 378, bottom: 2, background: K.line }} />
      </At>
      <At x={400} y={361} w={417} className="text-right text-[12px] leading-[18px]" style={muted}>
        {s.text.length} / 5000 characters
      </At>
      <At x={16} y={401} w={125.3} h={40} t="send" className="flex items-center rounded-lg text-[14px] leading-5 font-medium" style={{ background: P, color: K.onPri }}>
        <span className="flex h-10 w-[91px] items-center gap-2 border-r pl-4" style={{ borderColor: 'rgba(255,255,255,.2)' }}>
          <span className="flex items-center gap-2" style={dim}>
            <Ico d={SEND} />
            Send
          </span>
        </span>
        <span className="flex flex-1 justify-center">
          <Ico d={DOWN} size={14} />
        </span>
      </At>
      <At x={612.9} y={411} t="rewrite" className="flex items-center gap-1.5 text-[14px] leading-5 font-medium" style={{ color: P, opacity: s.text && !s.busy ? 1 : 0.5 }}>
        {s.busy ? <Spinning size={16} /> : <Ico d={WAND} />}
        Rewrite
      </At>
      <At x={693.3} y={403} w={128} h={36} t="tone" className="flex items-center justify-between rounded-md border px-3 text-[14px] leading-5" style={line}>
        {s.tone}
        <ChevronDown size={16} style={{ opacity: 0.5 }} />
      </At>
      {s.tones && (
        <At x={693.3} y={229} w={131.4} h={170} className="z-10 rounded-md border bg-white p-1 text-[14px] leading-5 shadow-md" style={{ ...line, animation: 'svc-pop .15s ease-out' }}>
          {TONES.map((l) => (
            <span key={l} data-t={`tone-${l}`} className="flex h-8 items-center rounded pl-8" style={{ background: l === (s.hot ?? s.tone) ? '#EEECE8' : undefined }}>
              {l === s.tone && <Check size={16} className="absolute left-3" />}
              {l}
            </span>
          ))}
        </At>
      )}
      {extra}
    </div>
  );
}

export const ASK_H = 388;
const SENT_H = 230;

function Reader({ s }: { s: St }) {
  const mail = s.open ? EMMA : LUCAS;
  return (
    // The page keeps the reply box, then the sent reply, at the bottom of the window.
    <Pane mail={mail} sum={s.sum} full={24 + (s.open ? ASK_H : 206) + (s.reply ? 13 + 455 : 0) + (s.sent ? 13 + SENT_H : 0) + 24}>
      <Letter who={mail.who} from={mail.from} to={BOX} at={mail.at} h={s.open ? ASK_H : 206}>
        {s.open ? ASK : READY}
      </Letter>
      {s.sent && (
        <Letter who="Noah Kim" from={BOX} to={EMMA.from} at="Just now" h={SENT_H} fresh>
          {POLISHED}
        </Letter>
      )}
      {s.reply && <ReplyBox s={s} />}
    </Pane>
  );
}

/** The open email: its header over the thread. `full` is the thread's height, kept scrolled to its end. */
export function Pane({ mail, sum: state = null, lines, full, children }: { mail: Mail; sum?: St['sum']; lines?: [ReactNode, string, string]; full: number; children: ReactNode }) {
  const sum = state ? (state === 'ready' ? SUMMARY_H : LOADING_H) + 16 : 0;
  const head = 116.5 + sum;
  const y = Math.max(0, full - (883 - head));
  return (
    <At x={708.7} y={73} w={891.3} h={883} className="overflow-hidden" style={{ background: K.bg }}>
      <At key={mail.subject} x={24} y={head} w={839.3} className="pt-6" style={{ transition: `top .25s ${EASE}`, animation: 'svc-fade .25s ease-out' }}>
        <div style={{ transform: `translateY(${-y}px)`, transition: `transform .55s ${EASE}` }}>
          {children}
        </div>
      </At>
      <At x={0} y={0} w={891.3} h={head} className="border-b" style={{ ...line, background: K.bg, transition: `height .25s ${EASE}` }}>
        <At x={24} y={16} className="text-[16px] leading-6 font-semibold whitespace-nowrap">
          {mail.subject}
        </At>
        <At x={624.3} y={12} w={32} h={32} className="flex items-center justify-center rounded-full border" style={{ background: K.infoBg, borderColor: 'rgba(60,131,246,.2)', color: K.info }}>
          <Ico d={BRAIN} />
        </At>
        <At x={668.3} y={14} w={111} h={28} t="summary" className="flex items-center justify-center gap-2 rounded-lg border text-[14px] leading-[14px]" style={{ borderColor: P, color: P, opacity: state === 'loading' ? 0.5 : 1 }}>
          {state === 'loading' ? <Spinning size={14} /> : <Ico d={SPARK} size={14} />}
          Summary
        </At>
        {[STAR, TAGS].map((d, i) => (
          <At key={i} x={797.3 + i * 44} y={18} t={i ? 'tags' : undefined}>
            <Ico d={d} size={20} />
          </At>
        ))}
        {state && <Summary ready={state === 'ready'} lines={lines} />}
        <Actions y={60 + sum} />
      </At>
    </At>
  );
}

/* ── Link to task ── */

const PROJECT = 'Northlane Website';
const PROJECTS: [string, string][] = [
  ['Brand Identity', ''],
  [PROJECT, 'Emma Davis'],
  ['Lakeview Support Plan', ''],
  ['Harbor Coffee Menu', 'Harbor Coffee'],
];

function LinkTask({ s }: { s: St }) {
  const field = (y: number, l: string, value: string, set: boolean, t?: string) => (
    <>
      <At x={24} y={y - 20} className="text-[14px] leading-[14px] font-medium">
        {l}
      </At>
      <At x={24} y={y} w={398} h={40} t={t} className="flex items-center justify-between rounded-md border px-4 text-[14px] leading-5" style={{ ...line, background: t && s.picking ? '#EEECE8' : '#fff', color: set ? K.fg : K.muted }}>
        {value}
        <ChevronDown size={16} style={{ color: K.fg, opacity: 0.5 }} />
      </At>
    </>
  );
  const fresh = s.tab === 'New task';
  const radio = (y: number, l: string, on: boolean) => (
    <At x={24} y={y} className="flex items-center gap-2 text-[14px] leading-[14px] whitespace-nowrap">
      <span className="flex h-4 w-4 items-center justify-center rounded-full border" style={{ borderColor: P, color: P }}>
        {on && <Circle size={10} fill="currentColor" />}
      </span>
      {l}
    </At>
  );
  return (
    <>
      <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.4)', animation: 'svc-fade .2s ease-out' }} />
      <At x={576} y={148} w={448} h={660} className="z-30 rounded-lg border shadow-lg" style={{ ...line, background: K.bg, animation: 'svc-pop .2s ease-out' }}>
        <X size={16} className="absolute" style={{ left: 414, top: 16, opacity: 0.7 }} />
        <At x={24} y={24} className="text-[20px] leading-5 font-semibold">
          Link to task
        </At>
        <At x={24} y={50} w={398} className="text-[14px] leading-5" style={muted}>
          The whole thread, including later replies, is attached to the task.
        </At>
        {['Existing task', 'New task'].map((l, i) => (
          <At key={l} x={40 + i * 183} y={125} w={183} h={34} t={`tab-${l}`} className="flex items-center justify-center border-b-2 text-[14px] leading-5 font-medium" style={{ borderColor: l === s.tab ? P : 'transparent', color: l === s.tab ? P : K.fg }}>
            {l}
          </At>
        ))}
        <At x={24} y={190} className="text-[12px] leading-[18px] font-medium">
          Client{' '}
          <span className="font-normal" style={muted}>
            (optional)
          </span>
        </At>
        <At x={297.8} y={186} w={124.2} h={26} className="flex items-center rounded-md p-0.5 text-[12px] leading-[18px] font-medium" style={{ background: K.soft }}>
          <span className="flex h-[22px] w-[49px] items-center justify-center rounded shadow-sm" style={{ background: K.bg }}>
            Client
          </span>
          <span className="flex-1 text-center" style={muted}>
            Company
          </span>
        </At>
        <At x={24} y={218} w={398} h={40} className="flex items-center justify-between rounded-md border bg-white px-4 text-[14px] leading-5" style={{ ...line, ...muted }}>
          All clients
          <ChevronDown size={16} style={{ color: K.fg, opacity: 0.5 }} />
        </At>
        {field(294, 'Project', s.project || 'Select a project', !!s.project, 'project')}
        {fresh ? (
          <>
            <At x={24} y={350} className="text-[14px] leading-[14px] font-medium">
              Task title
            </At>
            <At x={24} y={370} w={398} h={40} className="flex items-center rounded-md border bg-white px-3 text-[14px] leading-5 shadow-sm" style={line}>
              {EMMA.subject}
            </At>
          </>
        ) : (
          <div style={{ opacity: 0.5 }}>{field(370, 'Task', 'Select a task', false)}</div>
        )}
        <At x={24} y={430} className="text-[14px] leading-[14px] font-medium">
          Store in the task
        </At>
        {radio(452, 'Incoming emails and my replies', true)}
        {radio(476, 'Incoming emails only', false)}
        <At x={24} y={512} t="keep" w={16} h={16} className="flex items-center justify-center rounded border" style={{ borderColor: s.keep ? P : K.line, background: s.keep ? P : undefined, color: K.onPri }}>
          {s.keep && <Check size={14} />}
        </At>
        <At x={48} y={511} w={374} className="text-[14px] leading-5">
          Keep adding new emails from this thread to the task
          <div className="mt-0.5 text-[12px] leading-[18px]" style={muted}>
            Each new incoming email and its attachments are saved in the task when it arrives.
          </div>
        </At>
        <At x={24} y={594} w={398} h={40} className="flex justify-end gap-2 text-[14px] leading-5 font-medium">
          <span className="flex h-10 items-center rounded-md border bg-white px-4" style={line}>
            Cancel
          </span>
          <span data-t="link" className="flex h-10 items-center rounded-md px-4" style={{ background: P, color: K.onPri, opacity: s.project ? 1 : 0.5 }}>
            {fresh ? 'Create and link' : 'Link'}
          </span>
        </At>
        {s.picking && (
          <At x={24} y={338} w={398} className="z-10 rounded-md border bg-white pb-1 text-[14px] leading-5 shadow-md" style={{ ...line, animation: 'svc-pop .15s ease-out' }}>
            <span className="mb-1 flex h-[49px] items-center gap-2 border-b pl-6" style={{ ...line, ...muted }}>
              <Search size={16} style={{ color: K.fg, opacity: 0.5 }} />
              Search projects
            </span>
            {PROJECTS.map(([l, sub], i) => (
              <span key={l} data-t={`pick-${l}`} className="mx-1 block rounded px-2 py-1.5" style={{ background: (s.hot ? s.hot === l : !i) ? '#EEECE8' : undefined }}>
                {l}
                {sub && (
                  <span className="block text-[12px] leading-[18px]" style={muted}>
                    {sub}
                  </span>
                )}
              </span>
            ))}
          </At>
        )}
      </At>
    </>
  );
}

/* ── The film ── */

type St = {
  open: boolean;
  sum: 'loading' | 'ready' | null;
  reply: boolean;
  focus: boolean;
  text: string;
  nice: boolean;
  busy: boolean;
  tones: boolean;
  tone: string;
  hot: string | null;
  sent: boolean;
  dialog: boolean;
  tab: string;
  picking: boolean;
  project: string;
  keep: boolean;
  toast: string | null;
};
const START: St = { open: false, sum: null, reply: false, focus: false, text: '', nice: false, busy: false, tones: false, tone: 'Professional', hot: null, sent: false, dialog: false, tab: 'Existing task', picking: false, project: '', keep: false, toast: null };
const END: St = { ...START, open: true, sum: 'ready', sent: true };

export function EmailHeroScreen() {
  const { ref, s, cur } = useFilm<St>(START, END, async (t, set) => {
    const { k, click } = t;
    await k.wait(1200);
    // A client's email, and what it asks for in short.
    await click('mail-0', { travel: 900 });
    set({ open: true });
    await k.wait(1300);
    await click('summary', { travel: 850 });
    set({ sum: 'loading' });
    await k.wait(1400);
    set({ sum: 'ready' });
    await k.wait(2600);
    // A quick answer, rewritten in a friendly tone.
    await click('act-Reply', { travel: 700 });
    set({ reply: true });
    await k.wait(1000);
    await click('editor', { travel: 650, dx: -250, dy: 10 });
    set({ focus: true });
    await k.type((text) => set({ text }), ROUGH, 38);
    await k.wait(400);
    set({ focus: false });
    await click('tone', { travel: 800 });
    set({ tones: true });
    await k.wait(500);
    await choose(t, 'tone-Friendly', () => set({ hot: 'Friendly' }));
    set({ tones: false, hot: null, tone: 'Friendly' });
    await k.wait(350);
    await click('rewrite', { travel: 500 });
    set({ busy: true });
    await k.wait(1300);
    set({ busy: false, nice: true, text: POLISHED });
    await k.wait(2200);
    await click('send', { travel: 800, dx: -20 });
    set({ reply: false, sent: true });
    await k.wait(1900);
    // The thread becomes a task in the client's project.
    await click('act-Link to task', { travel: 800 });
    set({ dialog: true });
    await k.wait(900);
    await click('tab-New task', { travel: 600 });
    set({ tab: 'New task' });
    await k.wait(500);
    await click('project', { travel: 550 });
    set({ picking: true });
    await k.wait(600);
    await choose(t, `pick-${PROJECT}`, () => set({ hot: PROJECT }));
    set({ picking: false, hot: null, project: PROJECT });
    await k.wait(400);
    await click('keep', { travel: 600 });
    set({ keep: true });
    await k.wait(600);
    await click('link', { travel: 650 });
    set({ dialog: false, toast: 'Email linked to task' });
    await k.wait(3000);
  });
  const unread = s.open ? 4 : 5;
  return (
    <div ref={ref}>
      <Stage shell="settings" active="Emails" crumbs={['Emails']} toast={s.toast} cur={cur}>
        <Rail />
        <Folders unread={unread} />
        <List open={(s.open ? EMMA : LUCAS).subject} read={s.open ? [EMMA.subject] : []} unread={unread} />
        <Reader s={s} />
        {s.dialog && <LinkTask s={s} />}
      </Stage>
    </div>
  );
}
