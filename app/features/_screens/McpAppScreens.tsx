'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { ArrowUp, Check, ChevronDown, ChevronRight, Copy, MessageCircle, PanelLeft, Plus, RotateCcw, Search, SlidersHorizontal, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { Caret, Spinner } from '../../(homepage)/_mockups/kit';
import { ClaudeCodeIcon, ClaudeIcon, CursorIcon, OpenAIIcon, VSCodeIcon } from '../mcp-server/_components/brandIcons';
import { At, K } from './ServiceAppScreens';
import { P, SettingsNav, Stage, pa } from './PortalAppParts';
import { Ico } from './DocAppScreens';
import { Rail } from './EmailAppScreens';
import { FIELD } from './EmbedAppScreens';
import { line, muted } from './ProfitAppScreens';
import { useFilm } from './ProfitStepScreens';
import { Dots, Invoices } from './TaspiAppScreens';

/*
 * MCP Server hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport: the
 * AI & MCP settings, the two steps of "Set Up MCP" for Claude, and the invoice list at the end.
 * Claude's own window in between is a drawing. People, the invoice and the chat are samples.
 */

export const LINK = ['M9 15l6 -6', 'M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464', 'M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463'];
export const INFO = ['M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0', 'M12 9h.01', 'M11 12h1v4h1'];
const CLICK = ['M3 12l3 0', 'M12 3l0 3', 'M7.8 7.8l-2.2 -2.2', 'M16.2 7.8l2.2 -2.2', 'M7.8 16.2l-2.2 2.2', 'M12 12l9 3l-4 2l-2 4l-3 -9'];
const SPARKLES = [
  'M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z',
];
const ROBOT = ['M6 4m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z', 'M12 2v2', 'M9 12v9', 'M15 12v9', 'M5 16l4 -2', 'M15 14l4 2', 'M9 18h6', 'M10 8v.01', 'M14 8v.01'];
const REFRESH = ['M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4', 'M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4'];
const TRASH = ['M4 7l16 0', 'M10 11l0 6', 'M14 11l0 6', 'M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12', 'M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3'];
export const EXTERNAL = ['M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6', 'M11 13l9 -9', 'M15 4h5v5'];
export const COPY = [
  'M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z',
  'M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1',
];
const GEAR = [
  'M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z',
  'M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0',
];
const WARN = ['M12 9v4', 'M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z', 'M12 16h.01'];

const BLUE_BG = 'rgba(60,131,246,.1)';
const BLUE = '#175DCF';
export const AMBER = '#9B5208';
export const MCP_URL = 'https://mcp.taskip.net/mcp';
export const solid = { background: P, color: K.onPri };
export const outline = { borderColor: FIELD, background: '#fff' };

/* ── Settings: AI & MCP ── */

/** The mark of an app in the table and the client list. */
const icon = (app: string, size: number) => {
  const c = size === 16 ? 'h-4 w-4' : 'h-5 w-5';
  if (app === 'ChatGPT') return <OpenAIIcon className={c} />;
  if (app === 'Claude' || app === 'Claude Desktop') return <ClaudeIcon className={c} />;
  if (app === 'Claude Code (CLI)') return <ClaudeCodeIcon className={c} />;
  if (app === 'VS Code') return <VSCodeIcon className={c} />;
  if (app === 'Cursor IDE') return <CursorIcon className={c} />;
  return <Ico d={GEAR} size={size} />;
};

export const Header = ({ tab }: { tab: 'keys' | 'mcp' }) => (
  <>
    <At x={484} y={93} className="text-[24px] leading-7 font-semibold">
      AI &amp; MCP
    </At>
    <At x={484} y={125} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
      Connect AI assistants like Claude, ChatGPT and Cursor to your workspace.
    </At>
    <At x={484} y={161} w={960} h={40} className="flex border-b text-[14px]" style={line}>
      {(
        [
          ['keys', 'AI Keys'],
          ['mcp', 'MCP Server'],
        ] as const
      ).map(([id, l]) => (
        <span key={id} data-t={`tab-${id}`} className="mr-1 flex h-10 items-center border-b-2 px-3" style={{ borderColor: tab === id ? P : 'transparent', color: tab === id ? K.fg : K.muted, fontWeight: tab === id ? 600 : 400 }}>
          {l}
        </span>
      ))}
    </At>
  </>
);

const Field = ({ x, y, w, label, children, ph }: { x: number; y: number; w: number; label: string; children: ReactNode; ph?: boolean }) => (
  <>
    <At x={x} y={y - 26} className="text-[14px] leading-5 font-medium whitespace-nowrap">
      {label}
    </At>
    <At x={x} y={y} w={w} h={40} className="flex items-center justify-between rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: FIELD, ...(ph ? muted : {}) }}>
      {children}
    </At>
  </>
);

/** The tab the settings open on. */
const Keys = () => (
  <>
    <At x={484} y={221} w={960} h={318} className="overflow-hidden rounded-md border bg-white" style={line}>
      <div className="flex h-[55px] items-center gap-2 border-b px-6 text-[14px]" style={{ borderColor: 'rgba(245,159,10,.2)', background: 'rgba(245,159,10,.1)', color: AMBER }}>
        <Ico d={WARN} />
        Knowledge base embedding for the AI assistant still uses Taskip&apos;s own key and will still deduct AI credits.
      </div>
    </At>
    <At x={509} y={302} w={240}>
      <div className="text-[16px] leading-6 font-semibold">Use your own AI key</div>
      <div className="mt-0.5 text-[14px] leading-5" style={muted}>
        Bring your own OpenAI or DeepSeek key to run AI features on your own account.
      </div>
    </At>
    <Field x={789} y={328} w={305} label="Provider">
      OpenAI
      <ChevronDown size={16} style={{ opacity: 0.5 }} />
    </Field>
    <Field x={1114} y={328} w={305} label="Model (optional)" ph>
      gpt-5-mini
    </Field>
    <Field x={789} y={414} w={630} label="API key" ph>
      sk-...
    </Field>
    <At x={789} y={474} w={65} h={40} className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: K.soft, ...muted }}>
      Save
    </At>
  </>
);

const Th = ({ x, children }: { x: number; children: string }) => (
  <At x={x} y={598} className="text-[10.5px] leading-5 font-medium tracking-[.06em] uppercase" style={muted}>
    {children}
  </At>
);

export type App = { app: string; on: string; last: string; secret?: string };

/** The MCP Server tab. The table's columns move with its widest row, as on the live page. */
export const Server = ({ rows }: { rows: App[] }) => {
  const tall = 40 + rows.reduce((n, r) => n + (r.secret ? 91 : 44), 0);
  const cols = rows.some((r) => r.secret) ? [919.9, 1115.5] : rows.some((r) => r.app.length > 12) ? [706.7, 985] : rows.length > 1 ? [672, 963.8] : [690.2, 975];
  return (
  <>
    <At x={484} y={221} w={960} h={rows.length ? 386 + tall : 638} className="rounded-md border bg-white" style={line} />
    <At x={509} y={242} className="text-[16px] leading-6 font-semibold">
      AI assistants
    </At>
    <At x={509} y={268} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
      Connect assistants like Claude, ChatGPT and Cursor to your workspace.
    </At>
    <At x={1161} y={248} w={133.5} h={28} className="flex items-center justify-center gap-2 rounded-full border text-[12px] font-medium whitespace-nowrap" style={outline}>
      <Ico d={INFO} />
      View MCP Docs
    </At>
    <At x={1306.5} y={242} w={112.5} h={40} t="setup" className="flex items-center justify-center rounded-md text-[14px] font-medium whitespace-nowrap" style={solid}>
      Set Up MCP
    </At>

    <At x={509} y={304} w={910} h={262} className="rounded-md" style={{ background: K.soft }} />
    <At x={529} y={324} w={36} h={36} className="flex items-center justify-center rounded-full" style={{ background: BLUE_BG, color: BLUE }}>
      <Ico d={LINK} />
    </At>
    <At x={577} y={324} className="text-[16px] leading-6 font-semibold">
      What is MCP?
    </At>
    <At x={1347} y={328} className="flex gap-4" style={muted}>
      <Ico d={['M6 15l6 -6l6 6']} />
      <Ico d={['M18 6l-12 12', 'M6 6l12 12']} />
    </At>
    <At x={577} y={364} w={822} className="text-[14px] leading-5" style={muted}>
      MCP (Model Context Protocol) lets AI assistants like Claude, ChatGPT, and Cursor directly interact with Taskip. Instead of clicking through menus, you simply tell the AI what you want in plain English.
    </At>
    <At x={529} y={433} w={415} h={100} className="rounded-md border bg-white p-4" style={{ ...line, ...muted }}>
      <div className="flex items-center gap-1.5 text-[12px] leading-[18px] font-semibold tracking-[.025em]">
        <Ico d={CLICK} size={14} />
        WITHOUT MCP
      </div>
      <div className="mt-2 text-[14px] leading-5">Open Invoices → Click Create → Select client → Add line items → Set due date → Save → Send</div>
    </At>
    <At x={956} y={475} style={muted}>
      <Ico d={['M5 12l14 0', 'M13 18l6 -6', 'M13 6l6 6']} />
    </At>
    <At x={984} y={420} w={415} h={126} className="rounded-md border p-4" style={{ background: 'rgba(33,196,93,.05)', borderColor: 'rgba(33,196,93,.3)' }}>
      <div className="flex items-center gap-1.5 text-[12px] leading-[18px] font-semibold tracking-[.025em]" style={{ color: '#126E34' }}>
        <Ico d={SPARKLES} size={14} />
        WITH MCP
      </div>
      <div className="mt-2 h-[66px] rounded-md border bg-white p-3 text-[14px] leading-5 italic" style={line}>
        &quot;Create an invoice for Acme Corp for last month&apos;s design work and send it to their billing contact&quot;
      </div>
    </At>

    {rows.length ? (
      <>
        <At x={509} y={586} w={910} h={tall} className="rounded-md border" style={line} />
        <At x={510} y={591} w={908} h={34} className="border-b" style={{ borderColor: 'rgba(228,226,221,.6)' }} />
        <Th x={522}>Connected Apps</Th>
        <Th x={cols[0]}>Connected On</Th>
        <Th x={cols[1]}>Last Activity</Th>
        <Th x={1356}>Actions</Th>
        <At x={510} y={625} w={908}>
          {rows.map((r, i) => {
            const h = r.secret ? 91 : 44;
            return (
              <div key={r.app} className={`relative ${i < rows.length - 1 ? 'border-b' : ''}`} style={{ height: h, borderColor: 'rgba(228,226,221,.6)', animation: 'svc-fade .4s ease-out' }}>
                <At x={12} y={7} t={`row-${r.app}`} className="flex items-center gap-2 text-[14px] font-medium whitespace-nowrap">
                  <span className="flex h-[30px] w-[30px] items-center justify-center rounded-md border" style={{ ...line, background: 'rgba(242,241,237,.4)' }}>
                    {icon(r.app, 16)}
                  </span>
                  {r.app}
                </At>
                {r.secret && (
                  <At x={12} y={48.5} w={375.9} h={36} className="flex items-center justify-between gap-2 rounded-md border pr-2 pl-3" style={{ ...line, background: 'rgba(242,241,237,.3)', animation: 'svc-in .25s ease-out' }}>
                    <span className="truncate font-mono text-[12px] font-medium">{r.secret}</span>
                    <Ico d={COPY} style={muted} />
                  </At>
                )}
                <At x={cols[0] - 510} y={h / 2 - 10} className="text-[14px] leading-5" style={muted}>
                  {r.on}
                </At>
                <At x={cols[1] - 510} y={h / 2 - 10} className="text-[14px] leading-5" style={muted}>
                  {r.last}
                </At>
                <At x={852} y={h / 2 - 8} className="flex gap-3" style={muted}>
                  <span data-t={`again-${r.app}`}>
                    <Ico d={REFRESH} />
                  </span>
                  <span data-t={`off-${r.app}`}>
                    <Ico d={TRASH} style={{ color: K.danger }} />
                  </span>
                </At>
              </div>
            );
          })}
        </At>
      </>
    ) : (
      <>
        <At x={936} y={622} w={56} h={56} className="flex items-center justify-center rounded-full" style={{ background: pa(10), color: P }}>
          <Ico d={ROBOT} size={26} />
        </At>
        <At x={764} y={690} w={400} className="text-center text-[14px] leading-5 font-semibold">
          No AI assistants connected yet.
        </At>
        <At x={854} y={714} w={220} className="text-center text-[12px] leading-[18px]" style={{ color: '#7A7771' }}>
          Connect an assistant like Claude, ChatGPT or Cursor.
        </At>
        <At x={910.7} y={766} w={106.5} h={36} className="flex items-center justify-center rounded-md border text-[14px] font-medium whitespace-nowrap" style={outline}>
          Set Up MCP
        </At>
      </>
    )}
  </>
  );
};

/* ── Set Up MCP ── */

const APPS: [string, string, number, number, number][] = [
  ['ChatGPT', 'Pro/Team/Enterprise account', 489, 329, 98],
  ['Claude', 'Web app connectors (claude.ai) - signs you in', 806, 329, 98],
  ['Claude Desktop', 'Desktop app - config file', 489, 439, 78],
  ['Claude Code (CLI)', 'For terminal-based users', 806, 439, 78],
  ['VS Code', 'Integrated Development Environment', 489, 529, 98],
  ['Cursor IDE', 'AI-first code editor', 806, 529, 98],
  ['Other Tool', 'Generic MCP configuration', 489, 639, 78],
];
const HOW = [
  'Go to Settings → Connectors',
  'Click "Add custom connector" and name it Taskip',
  `Paste MCP URL: ${MCP_URL} (it must end with /mcp)`,
  'If Claude shows "Couldn\'t check the server", click "Continue anyway"',
  'Choose "Sign in now" - Claude opens your Taskip login in the browser',
  'If asked, enter the Taskip address you normally log in at, log in, then click Allow',
  'Back in Claude, the connector shows as connected',
];

/** The dialog's frame. Its children keep the live page's coordinates; `from` is where it starts there and `top` where it sits now. */
export const Dialog = ({ from, top, h, step, children }: { from: number; top: number; h: number; step: number; children: ReactNode }) => (
  <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.4)' }}>
    <At x={464} y={top} w={672} h={h} className="rounded-lg border bg-white" style={{ ...line, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)' }}>
      <div className="absolute" style={{ left: -465, top: -from - 1 }}>
        <At x={489} y={from + 26} w={36} h={36} className="flex items-center justify-center rounded-md" style={{ background: BLUE_BG, color: BLUE }}>
          <Ico d={LINK} size={20} />
        </At>
        <At x={537} y={from + 25} className="text-[20px] leading-5 font-semibold tracking-[-.02em] whitespace-nowrap">
          Set Up MCP Connection
        </At>
        <At x={537} y={from + 45} className="text-[12px] leading-[18px] font-medium tracking-[.025em] whitespace-nowrap" style={muted}>
          STEP {step} OF 2
        </At>
        <At x={1103} y={from + 17} style={{ opacity: 0.7 }}>
          <X size={16} />
        </At>
        {children}
      </div>
    </At>
  </div>
);

export const Pick = ({ hot }: { hot: string | null }) => (
  <Dialog from={214} top={214} h={528} step={1}>
    <At x={489} y={293} className="text-[16px] leading-6 font-semibold whitespace-nowrap">
      Select your MCP client
    </At>
    {APPS.map(([name, sub, x, y, h]) => {
      const on = hot === name;
      return (
        <At key={name} x={x} y={y} w={305} h={h} t={`app-${name}`} className="flex items-start gap-3 rounded-md border p-4" style={{ borderColor: on ? P : K.line, background: on ? 'rgba(242,241,237,.3)' : undefined }}>
          <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-md border" style={{ ...line, background: 'rgba(242,241,237,.4)' }}>
            {icon(name, 20)}
          </span>
          <span className="block">
            <span className="block text-[16px] leading-6 font-semibold">{name}</span>
            <span className="block text-[14px] leading-5" style={muted}>
              {sub}
            </span>
          </span>
        </At>
      );
    })}
  </Dialog>
);

const Connect = ({ gen, copied }: { gen: 'no' | 'busy' | 'yes'; copied: boolean }) => {
  const ready = gen === 'yes';
  const foot = ready ? 781 : 511;
  return (
    <Dialog from={110} top={ready ? 110 : 245} h={ready ? 736 : 466} step={2}>
      <At x={489} y={189} className="flex h-6 items-center gap-2 text-[12px] font-medium tracking-[.025em]" style={muted}>
        PLATFORM:
        <span className="flex h-6 items-center rounded-full border px-2.5 font-semibold tracking-normal" style={{ color: P, background: pa(10), borderColor: pa(30) }}>
          Claude
        </span>
      </At>
      <At x={489} y={229} w={622} h={46} className="flex items-center gap-2 rounded-md border px-3 text-[14px] whitespace-nowrap" style={{ background: 'rgba(245,159,10,.1)', borderColor: 'rgba(245,159,10,.2)', color: AMBER }}>
        <Ico d={INFO} />
        Active Claude account (Pro). No keys to copy - Claude signs in through your browser.
      </At>
      <At x={489} y={291} w={622} h={66} className="rounded-md border" style={{ ...line, background: 'rgba(242,241,237,.2)' }} />
      <At x={502} y={304} w={32} h={32} className="flex items-center justify-center rounded-md" style={{ background: pa(10), color: P }}>
        <Ico d={['M7 4v16l13 -8z']} />
      </At>
      <At x={546} y={304} w={320} className="text-[14px] leading-5" style={muted}>
        Prefer to follow along? See how to connect Taskip MCP to Claude step by step.
      </At>
      <At x={889.3} y={306} w={208.7} h={36} className="flex items-center justify-center gap-2 rounded-md border text-[14px] font-medium whitespace-nowrap" style={outline}>
        <Ico d={EXTERNAL} />
        Watch the video tutorial
      </At>
      {ready ? (
        <>
          <At x={489} y={373} w={622} h={392} className="rounded-md border" style={{ ...line, background: 'rgba(242,241,237,.2)' }} />
          <At x={506} y={390} className="text-[16px] leading-6 font-semibold whitespace-nowrap">
            Copy Endpoint URL
          </At>
          <At x={506} y={422} w={588} h={54} className="flex items-center justify-between rounded-md border bg-white pr-2 pl-3" style={line}>
            <span className="font-mono text-[12px]">{MCP_URL}</span>
            <span data-t="copy" className="flex h-9 w-[83.2px] items-center justify-center gap-2 rounded-md text-[14px] font-medium" style={solid}>
              <Ico d={copied ? ['M5 12l5 5l10 -10'] : COPY} />
              Copy
            </span>
          </At>
          <At x={506} y={492} className="text-[16px] leading-6 font-semibold">
            Instructions
          </At>
          <At x={526} y={524} w={568} className="text-[14px] leading-5" style={muted}>
            {HOW.map((l) => (
              <div key={l} className="relative mb-1.5 whitespace-nowrap">
                <span className="absolute top-2 -left-[14px] h-[5px] w-[5px] rounded-full bg-current" />
                {l}
              </div>
            ))}
          </At>
          <At x={506} y={712} w={195.2} h={36} t="go" className="flex items-center justify-center gap-2 rounded-md border text-[14px] font-medium whitespace-nowrap" style={outline}>
            <Ico d={EXTERNAL} />
            Go to Claude Settings
          </At>
        </>
      ) : (
        <At x={489} y={373} w={622} h={122} className="flex flex-col items-center gap-3 rounded-md border border-dashed pt-6 text-[14px] leading-5" style={line}>
          <span style={muted}>Look up your workspace endpoint URL for Claude.</span>
          <span data-t="generate" className="flex h-10 items-center gap-2 rounded-md px-4 font-medium" style={{ ...solid, opacity: gen === 'busy' ? 0.5 : 1 }}>
            {gen === 'busy' && <Spinner size={16} />}
            {gen === 'busy' ? 'Generating…' : 'Generate Connection'}
          </span>
        </At>
      )}
      <At x={968.7} y={foot} w={67.1} h={40} className="flex items-center justify-center rounded-md border text-[14px] font-medium" style={outline}>
        Back
      </At>
      <At x={1043.8} y={foot} w={67.2} h={40} t="done" className="flex items-center justify-center rounded-md text-[14px] font-medium" style={solid}>
        Done
      </At>
    </Dialog>
  );
};

/* ── Claude ── */

export const C = { bg: '#FAF9F5', side: '#F5F4ED', line: '#E3E1D8', ink: '#1F1E1B', dim: '#73726C', bubble: '#F0EEE6', clay: '#D97757' };
export const SERIF = "ui-serif, Georgia, 'Times New Roman', serif";
export const edge = { borderColor: C.line };
export const dim = { color: C.dim };

export const Tile = ({ size = 40 }: { size?: number }) => (
  <span className="flex shrink-0 items-center justify-center rounded-lg border bg-white" style={{ ...edge, width: size, height: size }}>
    <Image src="/icon.png" alt="" width={size / 2} height={size / 2} />
  </span>
);

export const Window = ({ on, children }: { on: 'connectors' | 'chat'; children: ReactNode }) => (
  <div className="absolute inset-0" style={{ background: C.bg, color: C.ink, animation: 'svc-fade .3s ease-out' }}>
    <div className="absolute inset-y-0 left-0 w-[288px] border-r px-3 text-[14px]" style={{ ...edge, background: C.side }}>
      <div className="flex h-[60px] items-center justify-between px-2">
        <span className="text-[22px] font-medium tracking-[-.02em]" style={{ fontFamily: SERIF }}>
          Claude
        </span>
        <PanelLeft size={18} strokeWidth={1.75} style={dim} />
      </div>
      <div data-t="new" className="flex h-9 items-center gap-3 rounded-lg px-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: '#E6E3D8' }}>
          <Plus size={15} strokeWidth={2} />
        </span>
        New chat
      </div>
      {(
        [
          ['Search', Search, false],
          ['Chats', MessageCircle, on === 'chat'],
          ['Customize', SlidersHorizontal, on === 'connectors'],
        ] as const
      ).map(([l, I, lit]) => (
        <div key={l} className="mt-0.5 flex h-9 items-center gap-3 rounded-lg px-2" style={{ background: lit ? '#E9E6DB' : undefined }}>
          <span className="flex w-6 justify-center">
            <I size={17} strokeWidth={1.75} />
          </span>
          {l}
        </div>
      ))}
      <div className="mt-6 px-2 text-[12px] font-medium" style={dim}>
        Recents
      </div>
      {['Ideas for the January newsletter', 'Rewrite the care plan page', 'Interview questions, designer'].map((l) => (
        <div key={l} className="mt-1 truncate px-2 py-1.5 text-[13.5px]" style={{ color: '#3D3D3A' }}>
          {l}
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 flex h-[68px] items-center gap-3 border-t px-4" style={edge}>
        <span className="flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold text-white" style={{ background: '#3D3D3A' }}>
          NK
        </span>
        <span className="flex-1 leading-[18px]">
          <span className="block font-medium">Noah Kim</span>
          <span className="block text-[12px]" style={dim}>
            Pro plan
          </span>
        </span>
        <ChevronDown size={16} style={dim} />
      </div>
    </div>
    {children}
  </div>
);

type Add = { step: 0 | 1 | 2; menu: boolean; name: string; url: string; focus: 'name' | 'url' | null };

const CInput = ({ t, label, v, ph, on }: { t: string; label: string; v: string; ph: string; on: boolean }) => (
  <>
    <div className="mt-5 mb-2 text-[14px] leading-5 font-medium">{label}</div>
    <div data-t={t} className="flex h-11 items-center rounded-lg border bg-white px-3 text-[15px]" style={{ borderColor: on ? '#2C84DB' : '#D4D1C6' }}>
      {v || <span style={{ color: '#A3A198' }}>{on ? '' : ph}</span>}
      {on && <Caret />}
    </div>
  </>
);
export const Dark = ({ t, children, off }: { t: string; children: ReactNode; off?: boolean }) => (
  <span data-t={t} className="flex h-10 items-center rounded-lg px-4 text-[14px] font-medium text-white" style={{ background: C.ink, opacity: off ? 0.4 : 1 }}>
    {children}
  </span>
);

const Connectors = ({ add, link }: { add: Add; link: 'no' | 'wait' | 'yes' }) => (
  <Window on="connectors">
    <At x={484} y={72} w={920} className="flex items-start justify-between">
      <span className="block">
        <span className="block text-[30px] leading-9" style={{ fontFamily: SERIF }}>
          Connectors
        </span>
        <span className="mt-1.5 block text-[15px] leading-6" style={dim}>
          Let Claude work with the apps and data you use every day.
        </span>
      </span>
      <span data-t="c-add" className="flex h-10 items-center gap-2 rounded-lg px-4 text-[14px] font-medium text-white" style={{ background: C.ink }}>
        <Plus size={16} strokeWidth={2} />
        Add
      </span>
    </At>
    {add.menu && (
      <At x={1184} y={120} w={220} className="z-10 rounded-xl border bg-white p-1.5 text-[14px]" style={{ ...edge, boxShadow: '0 8px 24px rgba(31,30,27,.1)', animation: 'svc-in .18s ease-out' }}>
        <div className="flex h-9 items-center rounded-lg px-3">Browse connectors</div>
        <div data-t="c-custom" className="flex h-9 items-center rounded-lg px-3" style={{ background: C.bubble }}>
          Add custom connector
        </div>
      </At>
    )}
    <At x={484} y={182} w={920} className="overflow-hidden rounded-xl border bg-white" style={edge}>
      {link !== 'no' && (
        <div className="flex h-[76px] items-center gap-4 border-b px-5" style={{ ...edge, animation: 'svc-in .35s ease-out' }}>
          <Tile />
          <span className="flex-1">
            <span className="flex items-center gap-2 text-[15px] leading-6 font-medium">
              Taskip
              <span className="rounded border px-1.5 text-[11px] leading-[18px] font-normal" style={{ ...edge, ...dim }}>
                Custom
              </span>
            </span>
            <span className="block text-[13px] leading-5" style={dim}>
              {MCP_URL}
            </span>
          </span>
          <span data-t="c-state" className="flex items-center gap-2 text-[14px]" style={{ color: link === 'yes' ? '#3A7A35' : C.dim }}>
            {link === 'yes' ? <Check size={16} strokeWidth={2.2} /> : <Spinner size={15} />}
            {link === 'yes' ? 'Connected' : 'Signing in to Taskip…'}
          </span>
        </div>
      )}
      {[
        ['Calendar', 'C', '#5B7FB9'],
        ['File storage', 'F', '#8B7355'],
      ].map(([l, a, bg], i) => (
        <div key={l} className={`flex h-[76px] items-center gap-4 px-5 ${i ? '' : 'border-b'}`} style={edge}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg text-[16px] font-semibold text-white" style={{ background: bg }}>
            {a}
          </span>
          <span className="flex-1 text-[15px] font-medium">{l}</span>
          <span className="rounded-lg border px-3.5 py-1.5 text-[14px]" style={edge}>
            Connect
          </span>
        </div>
      ))}
    </At>
    {add.step > 0 && (
      <div className="absolute inset-0 z-20" style={{ background: 'rgba(31,30,27,.4)' }}>
        <At x={530} y={270} w={540} className="rounded-2xl bg-white p-6" style={{ boxShadow: '0 20px 40px rgba(31,30,27,.2)', animation: 'svc-in .2s ease-out' }}>
          <div className="flex items-center justify-between text-[20px] leading-7 font-semibold">
            Add custom connector
            <X size={18} style={dim} />
          </div>
          {add.step === 1 ? (
            <>
              <CInput t="c-name" label="Name" v={add.name} ph="Name" on={add.focus === 'name'} />
              <CInput t="c-url" label="Remote MCP server URL" v={add.url} ph="https://" on={add.focus === 'url'} />
            </>
          ) : (
            <>
              <div className="mt-5 flex items-center gap-3 rounded-lg border p-3" style={edge}>
                <Tile size={36} />
                <span className="leading-5">
                  <span className="block text-[15px] font-medium">{add.name}</span>
                  <span className="block text-[13px]" style={dim}>
                    {add.url}
                  </span>
                </span>
              </div>
              <div className="mt-5 mb-2 text-[14px] leading-5 font-medium">Sign-in method</div>
              <div className="flex h-11 items-center gap-3 rounded-lg border px-3 text-[15px]" style={{ borderColor: '#2C84DB' }}>
                <span className="h-4 w-4 rounded-full border-[5px]" style={{ borderColor: '#2C84DB' }} />
                Sign in now
                <span className="ml-auto rounded px-2 text-[12px] leading-5" style={{ background: C.bubble, ...dim }}>
                  Detected
                </span>
              </div>
            </>
          )}
          <div className="mt-6 flex justify-end gap-2">
            <span className="flex h-10 items-center rounded-lg border px-4 text-[14px] font-medium" style={edge}>
              {add.step === 1 ? 'Cancel' : 'Back'}
            </span>
            <Dark t="c-next" off={add.step === 1 && !add.url}>
              {add.step === 1 ? 'Continue' : 'Add'}
            </Dark>
          </div>
        </At>
      </div>
    )}
  </Window>
);

const ASK = 'Create an invoice for Emma Davis at Northlane: Website Redesign, phase 1, $2,400, due January 12. Then send it to them.';
const SAY = 'Done. The invoice is in Taskip and on its way to Emma.';
const CALLS = ['Search contacts', 'Create invoice', 'Send invoice'];
const BILL: [string, string][] = [
  ['Client', 'Emma Davis, Northlane'],
  ['For', 'Website Redesign, phase 1'],
  ['Total', '$2,400.00'],
  ['Due', '12 Jan 2027'],
  ['Status', 'Sent'],
];

type Talk = {
  typed: string;
  sent: boolean;
  /** Tool calls that have finished. */
  calls: number;
  /** The call that is running. */
  busy: boolean;
  /** Claude is waiting for a yes before it sends the invoice. */
  ask: boolean;
  say: string;
  bill: boolean;
};

export const Composer = ({ y, h, v, ph }: { y: number; h: number; v: string; ph: string }) => (
  <At x={564} y={y} w={760} h={h} t="c-box" className="rounded-[20px] border bg-white px-4 pt-3.5 text-[16px] leading-6" style={{ ...edge, boxShadow: '0 4px 20px rgba(31,30,27,.05)' }}>
    {v ? (
      <>
        {v}
        <Caret />
      </>
    ) : (
      <span style={{ color: '#A3A198' }}>{ph}</span>
    )}
    <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 text-[14px]" style={dim}>
      <Plus size={19} strokeWidth={1.75} />
      <span className="flex h-7 items-center gap-1.5 rounded-lg px-2 text-[13px]" style={{ background: C.bubble }}>
        <Image src="/icon.png" alt="" width={14} height={14} />
        Taskip
      </span>
      <span data-t="c-send" className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ background: C.clay, opacity: v ? 1 : 0.45 }}>
        <ArrowUp size={18} strokeWidth={2.2} />
      </span>
    </div>
  </At>
);

/** A new chat. */
export const Fresh = ({ typed }: { typed: string }) => (
  <>
    <At x={564} y={318} w={760} className="flex items-center justify-center gap-4 text-[38px] leading-[48px]" style={{ fontFamily: SERIF }}>
      <ClaudeIcon className="h-9 w-9" />
      Good afternoon, Noah
    </At>
    <Composer y={398} h={132} v={typed} ph="How can I help you today?" />
  </>
);

/** What was asked, and the Taskip tools Claude calls for it. `wait`: the current call needs a yes first. */
export const Asked = ({ calls, done, busy, wait, children }: { calls: string[]; done: number; busy: boolean; wait?: boolean; children: string }) => (
  <>
    <div className="ml-auto w-[600px] rounded-2xl px-4 py-3 text-[16px] leading-6" style={{ background: C.bubble, animation: 'svc-in .25s ease-out' }}>
      {children}
    </div>
    <div className="mt-7 flex items-center gap-2 text-[14px] leading-5" style={dim}>
      Used Taskip integration
      <ChevronDown size={14} />
    </div>
    <div className="mt-3 ml-1.5 space-y-3 border-l pl-5" style={edge}>
      {calls.slice(0, done + (busy ? 1 : 0)).map((c, i) => (
        <div key={c} className="flex items-center gap-2.5 text-[14px] leading-6" style={{ animation: 'svc-in .25s ease-out' }}>
          <Image src="/icon.png" alt="" width={18} height={18} />
          {c}
          {i < done ? <Check size={15} strokeWidth={2.2} style={{ color: '#3A7A35' }} /> : wait ? null : <Spinner size={14} />}
        </div>
      ))}
      {!done && !busy && <Dots size={6} c={C.dim} gap={4} />}
    </div>
  </>
);

/** Claude asks before it changes something. */
export const Gate = ({ tool, children }: { tool: string; children: ReactNode }) => (
  <div key={tool} className="mt-5 rounded-xl border bg-white p-4" style={{ ...edge, boxShadow: '0 4px 20px rgba(31,30,27,.06)', animation: 'svc-in .25s ease-out' }}>
    <div className="flex items-center gap-3 text-[15px] font-medium">
      <Tile size={32} />
      Claude wants to use {tool} from Taskip
    </div>
    <div className="mt-3 rounded-lg px-3 py-2.5 text-[14px] leading-6" style={{ background: C.bg }}>
      {children}
    </div>
    <div className="mt-4 flex gap-2">
      <Dark t="c-allow">Allow once</Dark>
      <span className="flex h-10 items-center rounded-lg border px-4 text-[14px] font-medium" style={edge}>
        Always allow
      </span>
      <span className="flex h-10 items-center rounded-lg border px-4 text-[14px] font-medium" style={edge}>
        Deny
      </span>
    </div>
  </div>
);

export const Says = ({ children }: { children: string }) => (
  <div className="mt-6 text-[17px] leading-7" style={{ fontFamily: SERIF }}>
    {children}
  </div>
);

export const Marks = () => (
  <div className="mt-4 flex gap-4" style={dim}>
    <Copy size={16} strokeWidth={1.75} />
    <ThumbsUp size={16} strokeWidth={1.75} />
    <ThumbsDown size={16} strokeWidth={1.75} />
    <RotateCcw size={16} strokeWidth={1.75} />
  </div>
);

export const Small = () => (
  <At x={564} y={924} w={760} className="text-center text-[12px] leading-5" style={dim}>
    Claude is AI and can make mistakes. Please double-check responses.
  </At>
);

const Chat = ({ s }: { s: Talk }) => (
  <Window on="chat">
    {!s.sent ? (
      <Fresh typed={s.typed} />
    ) : (
      <>
        <At x={289} y={0} w={1311} h={56} className="flex items-center gap-1.5 px-6 text-[14px] font-medium">
          Invoice for Northlane
          <ChevronDown size={15} style={dim} />
        </At>
        <At x={564} y={84} w={760}>
          <Asked calls={CALLS} done={s.calls} busy={s.busy || s.ask} wait={s.ask}>
            {ASK}
          </Asked>
          {s.ask && <Gate tool="Send invoice">Inv-Dec-2026-1019 to emma@northlane.com</Gate>}
          {s.say && <Says>{s.say}</Says>}
          {s.bill && (
            <div style={{ animation: 'svc-in .35s ease-out' }}>
              <div className="mt-4 overflow-hidden rounded-xl border bg-white" style={edge}>
                <div data-t="c-open" className="flex h-[52px] items-center gap-3 border-b px-4 text-[15px] font-medium" style={edge}>
                  <Image src="/icon.png" alt="" width={18} height={18} />
                  Inv-Dec-2026-1019
                  <span className="ml-auto flex items-center gap-1 text-[14px] font-normal" style={dim}>
                    Open in Taskip
                    <ChevronRight size={15} />
                  </span>
                </div>
                <div className="space-y-2 px-4 py-3.5 text-[15px] leading-6">
                  {BILL.map(([a, b]) => (
                    <div key={a} className="flex">
                      <span className="w-[110px]" style={dim}>
                        {a}
                      </span>
                      {b}
                    </div>
                  ))}
                </div>
              </div>
              <Marks />
            </div>
          )}
        </At>
        <Composer y={812} h={104} v="" ph="Reply to Claude..." />
        <Small />
      </>
    )}
  </Window>
);

/* ── The film ── */

type S = Talk & {
  page: 'keys' | 'mcp' | 'connectors' | 'chat' | 'invoices';
  dialog: 0 | 1 | 2;
  hot: string | null;
  gen: 'no' | 'busy' | 'yes';
  copied: boolean;
  add: Add;
  link: 'no' | 'wait' | 'yes';
  toast: string | null;
};
const NO_ADD: Add = { step: 0, menu: false, name: '', url: '', focus: null };
const START: S = { page: 'keys', dialog: 0, hot: null, gen: 'no', copied: false, add: NO_ADD, link: 'no', toast: null, typed: '', sent: false, calls: 0, busy: false, ask: false, say: '', bill: false };
const END: S = { ...START, page: 'chat', gen: 'yes', link: 'yes', sent: true, calls: 3, say: SAY, bill: true };

/** Set up MCP in Taskip, connect Claude, then have Claude create and send an invoice. */
export function McpHeroScreen() {
  const { ref, s, cur } = useFilm<S>(START, END, async ({ k, click, point }, set) => {
    await k.wait(1100);
    await click('tab-mcp', { travel: 700 });
    set({ page: 'mcp' });
    await k.wait(1100);
    await click('setup', { travel: 750 });
    set({ dialog: 1 });
    await k.wait(900);
    await point('app-Claude', 650);
    set({ hot: 'Claude' });
    await k.wait(400);
    await click('app-Claude', { travel: 50 });
    set({ dialog: 2 });
    await k.wait(900);
    await click('generate', { travel: 600 });
    set({ gen: 'busy' });
    await k.wait(900);
    set({ gen: 'yes' });
    await k.wait(900);
    await click('copy', { travel: 650 });
    set({ copied: true, toast: 'Copied to clipboard!' });
    await k.wait(1100);
    await click('go', { travel: 750 });

    set({ page: 'connectors', dialog: 0, toast: null });
    await k.wait(900);
    await click('c-add', { travel: 750 });
    set({ add: { ...NO_ADD, menu: true } });
    await k.wait(400);
    await click('c-custom', { travel: 450 });
    set({ add: { ...NO_ADD, step: 1 } });
    await k.wait(500);
    await click('c-name', { travel: 600, dx: -150 });
    await k.type((name) => set({ add: { ...NO_ADD, step: 1, name, focus: 'name' } }), 'Taskip', 70);
    await k.wait(200);
    await click('c-url', { travel: 350, dx: -120 });
    set({ add: { step: 1, menu: false, name: 'Taskip', url: '', focus: 'url' } });
    await k.wait(400);
    set({ add: { step: 1, menu: false, name: 'Taskip', url: MCP_URL, focus: 'url' } });
    await k.wait(700);
    await click('c-next', { travel: 550 });
    set({ add: { step: 2, menu: false, name: 'Taskip', url: MCP_URL, focus: null } });
    await k.wait(1200);
    await click('c-next', { travel: 350 });
    set({ add: NO_ADD, link: 'wait' });
    await k.wait(1500);
    set({ link: 'yes' });
    await point('c-state', 650);
    await k.wait(1100);

    await click('new', { travel: 800 });
    set({ page: 'chat' });
    await k.wait(700);
    await click('c-box', { travel: 600, dx: -120 });
    await k.type((typed) => set({ typed }), ASK, 26);
    await k.wait(400);
    await click('c-send', { travel: 550 });
    set({ sent: true });
    await k.wait(800);
    set({ busy: true });
    await k.wait(900);
    set({ calls: 1 });
    await k.wait(1100);
    set({ calls: 2, busy: false, ask: true });
    await k.wait(1000);
    await click('c-allow', { travel: 700 });
    set({ ask: false, busy: true });
    await k.wait(1000);
    set({ calls: 3, busy: false });
    await k.wait(400);
    await k.type((say) => set({ say }), SAY, 20);
    await k.wait(200);
    set({ bill: true });
    await k.wait(1900);
    await click('c-open', { travel: 750, dx: 300 });

    set({ page: 'invoices' });
    await k.wait(700);
    await point('new-row', 800);
    await k.wait(3000);
  });
  const claude = s.page === 'connectors' || s.page === 'chat';
  return (
    <div ref={ref}>
      <Stage shell={claude ? 'bare' : 'settings'} crumbs={[s.page === 'invoices' ? 'Invoices' : 'Settings']} toast={s.toast} cur={cur}>
        {(s.page === 'keys' || s.page === 'mcp') && (
          <>
            <SettingsNav active="AI & MCP" />
            <Header tab={s.page} />
            {s.page === 'keys' ? <Keys /> : <Server rows={s.gen === 'yes' ? [{ app: 'Claude', on: '29-12-2026', last: 'Never' }] : []} />}
            {s.dialog === 1 && <Pick hot={s.hot} />}
            {s.dialog === 2 && <Connect gen={s.gen} copied={s.copied} />}
          </>
        )}
        {s.page === 'connectors' && <Connectors add={s.add} link={s.link} />}
        {s.page === 'chat' && <Chat s={s} />}
        {s.page === 'invoices' && <Invoices />}
        {!claude && <Rail on={s.page === 'invoices' ? 7 : 'settings'} />}
      </Stage>
    </div>
  );
}
