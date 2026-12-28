'use client';

import { Fragment, type ReactNode } from 'react';
import { Check, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronsUpDown, Ellipsis, Plus, Search, SquarePen, Trash2, X } from 'lucide-react';
import { Caret } from '../../(homepage)/_mockups/kit';
import { At, INPUT_SHADOW, K } from './ServiceAppScreens';
import { Avatar, P, SettingsNav, Stage } from './PortalAppParts';
import { Rail } from './EmailAppScreens';
import { line, muted } from './ProfitAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { POP } from './ProjectAppScreens';

/*
 * Embeds hero, drawn from the live Taskip app (app.taskip.net) at a 1600px wide viewport: the
 * embed list in Settings, the "Embed details" form with its live preview, and an embed opened in
 * its frame. The Figma file, the Google Doc, people and links are samples.
 */

export const FIELD = '#C7C3BD';
export const TEAM = { recent: ['Olivia Reed', 'Lucas Hart'], rest: ['Ethan Cole', 'Mia Torres', 'Sofia Lane'] };
export const CLIENTS = { recent: ['Emma Davis'], rest: ['Hannah Cole', 'Theo Marsh', 'Grace Lin', 'Owen Price'] };

/* ── What the frames show ── */

const FigmaMark = ({ size = 18 }: { size?: number }) => (
  <svg width={(size * 2) / 3} height={size} viewBox="0 0 20 30">
    <path d="M5 0h5v10H5A5 5 0 0 1 5 0" fill="#FF3737" />
    <path d="M10 0h5a5 5 0 0 1 0 10h-5z" fill="#FF7237" />
    <path d="M5 10h5v10H5a5 5 0 0 1 0-10" fill="#874FFF" />
    <circle cx={15} cy={15} r={5} fill="#00B6FF" />
    <path d="M5 20h5v5a5 5 0 1 1-5-5" fill="#24CB71" />
  </svg>
);

export const Bar = ({ w, h = 8, c = '#D5D9E2', className = '' }: { w: number | string; h?: number; c?: string; className?: string }) => <div className={`rounded-full ${className}`} style={{ width: w, height: h, background: c }} />;
const NAVY = '#1B2A49';
const CORAL = '#F0765A';

/** A soft landscape that stands in for a photo. */
export const Photo = ({ w, h, r = 10 }: { w: number | string; h: number; r?: number }) => (
  <svg width={w} height={h} viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" style={{ borderRadius: r, display: 'block' }}>
    <rect width={240} height={160} fill="#FBE3D6" />
    <circle cx={172} cy={52} r={22} fill="#F7B79E" />
    <path d="M0 118 62 66l46 40 34-26 98 66v14H0z" fill="#7D93BE" />
    <path d="M0 138 48 104l58 34 52-30 82 36v16H0z" fill="#33466F" />
  </svg>
);

/** The design file inside the frame: a desktop page and its phone version on the canvas. */
export function Figma({ w, h, zoom, pan = [0, 0] }: { w: number; h: number; zoom: number; pan?: [number, number] }) {
  const tag = 'absolute text-[12px] leading-4 whitespace-nowrap';
  return (
    <div className="relative overflow-hidden rounded-md" style={{ width: w, height: h, background: '#E9E9E9', animation: 'svc-fade .4s ease-out' }}>
      <div className="absolute" style={{ left: w / 2 - 500, top: 0, width: 1000, height: 700, transformOrigin: '430px 0', transform: `translate(${pan[0]}px, ${pan[1]}px) scale(${zoom})`, transition: 'transform 1.1s cubic-bezier(.45,.05,.25,1)' }}>
        <span className={tag} style={{ left: 60, top: 26, color: '#757575' }}>
          Homepage / Desktop
        </span>
        <div className="absolute overflow-hidden bg-white" style={{ left: 60, top: 48, width: 640, height: 600, color: NAVY }}>
          <div className="flex h-14 items-center gap-6 px-8 text-[11px] font-medium">
            <span className="mr-auto text-[15px] font-bold tracking-tight">northlane</span>
            <span>Work</span>
            <span>Services</span>
            <span>About</span>
            <span className="rounded-full px-3.5 py-1.5 text-white" style={{ background: NAVY }}>
              Get in touch
            </span>
          </div>
          <div className="flex items-center gap-8 px-8 py-7" style={{ background: '#F4F6FB' }}>
            <div className="flex-1">
              <div className="text-[30px] leading-[34px] font-bold tracking-tight">Homes that feel like yours</div>
              <Bar w="92%" className="mt-4" />
              <Bar w="70%" className="mt-2" />
              <div className="mt-5 inline-block rounded-full px-4 py-2 text-[11px] font-semibold text-white" style={{ background: CORAL }}>
                Book a visit
              </div>
            </div>
            <Photo w={270} h={186} />
          </div>
          <div className="px-8 pt-7 text-[17px] font-bold">Recent work</div>
          <div className="mt-4 grid grid-cols-3 gap-4 px-8">
            {['Lake house', 'City loft', 'Garden studio'].map((n) => (
              <div key={n}>
                <Photo w="100%" h={112} r={8} />
                <div className="mt-2.5 text-[12px] font-semibold">{n}</div>
                <Bar w="80%" h={6} className="mt-2" />
              </div>
            ))}
          </div>
        </div>
        <span className={tag} style={{ left: 740, top: 26, color: '#757575' }}>
          Homepage / Mobile
        </span>
        <div className="absolute overflow-hidden bg-white" style={{ left: 740, top: 48, width: 200, height: 420, color: NAVY }}>
          <div className="flex h-11 items-center justify-between px-4 text-[12px] font-bold">
            northlane
            <span className="space-y-[3px]">
              <Bar w={14} h={2} c={NAVY} />
              <Bar w={14} h={2} c={NAVY} />
            </span>
          </div>
          <div className="px-4 py-5" style={{ background: '#F4F6FB' }}>
            <div className="text-[19px] leading-6 font-bold tracking-tight">Homes that feel like yours</div>
            <Bar w="90%" h={6} className="mt-3" />
            <div className="mt-4 inline-block rounded-full px-3 py-1.5 text-[10px] font-semibold text-white" style={{ background: CORAL }}>
              Book a visit
            </div>
          </div>
          <div className="space-y-4 p-4">
            <Photo w="100%" h={104} r={8} />
            <Bar w="60%" h={7} c={NAVY} />
            <Photo w="100%" h={104} r={8} />
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-12 items-center gap-3 border-t bg-white px-4 text-[13px]" style={{ borderColor: '#E6E6E6', color: '#1E1E1E' }}>
        <FigmaMark />
        <span className="flex-1 font-medium">Northlane homepage</span>
        <span className="tabular-nums" style={{ color: '#757575' }}>
          {Math.round(zoom * 100)}%
        </span>
        <span className="rounded-md border px-2.5 py-1 text-[12px] font-medium" style={{ borderColor: '#E6E6E6' }}>
          Open in Figma
        </span>
      </div>
    </div>
  );
}

/** The Google Doc inside the frame, in its read-only preview. */
export const Doc = ({ w, h, launch = 'January 12' }: { w: number; h: number; launch?: string }) => (
  <div className="relative overflow-hidden rounded-md" style={{ width: w, height: h, background: '#F8F9FA', animation: 'svc-fade .4s ease-out' }}>
    <div className="absolute top-5 bg-white px-[88px] pt-[72px] text-[15px] leading-[25px]" style={{ left: Math.max(0, (w - 794) / 2), width: 794, height: 1000, color: '#202124', fontFamily: 'Arial, sans-serif', boxShadow: '0 1px 3px rgba(60,64,67,.25)' }}>
      <div className="text-[34px] leading-10">Project brief</div>
      <div className="mt-1.5 text-[17px]" style={{ color: '#5F6368' }}>
        Northlane website, January 2027
      </div>
      <div className="mt-7 text-[21px]">Goal</div>
      <p className="mt-2">Launch a new homepage that shows recent work first and makes it easy to book a visit. The page has to load fast on phones.</p>
      <div className="mt-6 text-[21px]">What is included</div>
      <ul className="mt-2 list-disc pl-7">
        <li>Homepage design for desktop and mobile</li>
        <li>Three project pages with photos</li>
        <li>A booking form that sends new requests to the team</li>
      </ul>
      <div className="mt-6 text-[21px]">Timeline</div>
      <table className="mt-3 w-full border-collapse text-[14px]">
        <tbody>
          {[
            ['Step', 'Owner', 'Due'],
            ['Design sign-off', 'Emma Davis', 'January 5'],
            ['Build and test', 'Lucas Hart', 'January 9'],
            ['Launch', 'Olivia Reed', launch],
          ].map((r, i) => (
            <tr key={r[0]} className={i ? '' : 'font-bold'}>
              {r.map((c) => (
                <td key={c} data-t={c === launch ? 'due' : undefined} className="border px-3 py-1.5" style={{ borderColor: '#BDC1C6' }}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* ── The list ── */

export type Embed = { title: string; by: string; team: string[]; clients: string[] };
const NEW = 'Homepage design review';
const BRIEF = 'Project brief';
export const URL = 'https://www.figma.com/design/Nl27HomeRev/Northlane-homepage';
export const ROWS: Embed[] = [
  { title: BRIEF, by: 'Olivia Reed', team: ['Olivia Reed', 'Lucas Hart'], clients: ['Emma Davis'] },
  { title: 'Brand guidelines in Notion', by: 'Noah Kim', team: ['Mia Torres', 'Sofia Lane'], clients: ['Hannah Cole', 'Theo Marsh'] },
  { title: 'Loom walkthrough for new clients', by: 'Lucas Hart', team: ['Olivia Reed'], clients: ['Grace Lin', 'Owen Price'] },
  { title: 'Campaign dashboard', by: 'Noah Kim', team: ['Ethan Cole', 'Mia Torres'], clients: ['Theo Marsh'] },
];
const ADDED: Embed = { title: NEW, by: 'Noah Kim', team: TEAM.recent, clients: CLIENTS.recent };

const Faces = ({ who }: { who: string[] }) => (
  <span className="flex -space-x-1.5">
    {who.map((n) => (
      <Avatar key={n} name={n} size={24} />
    ))}
  </span>
);
const Tick = ({ y }: { y: number }) => <At x={401} y={y} w={16} h={16} className="rounded border" style={line} />;

/** The embed table. Clients get the same table without "Add Embed" and the row menu. */
export function List({ rows, hot, client, menu }: { rows: Embed[]; hot: string | null; client?: boolean; menu?: string | null }) {
  const end = 281 + rows.length * 44;
  const [by, team, cl] = client ? [806, 980.5, 1128.2] : [863.3, 1065.3, 1236.4];
  return (
    <>
      <At x={364} y={93} w={1200} h={69} className="border-b" style={line}>
        <div className="text-[24px] leading-7 font-semibold">Embed</div>
        <div className="mt-1 text-[14px] leading-5" style={muted}>
          Share a project or form on your own website with an embed code.
        </div>
      </At>
      <At x={364} y={182} w={1200} h={end + 97 - 182} className="rounded-md border bg-white" style={line} />
      <At x={389} y={203} w={237} h={38} className="flex items-center gap-2 rounded-md border px-2.5 text-[14px]" style={{ ...line, ...muted, boxShadow: INPUT_SHADOW }}>
        <Search size={14} strokeWidth={2} />
        Search embeds
      </At>
      {!client && (
        <At x={1413.7} y={204} w={125.3} h={36} t="add" className="flex items-center justify-center gap-2 rounded-md text-[14px] font-medium" style={{ background: P, color: K.onPri }}>
          <Plus size={16} strokeWidth={2} />
          Add Embed
        </At>
      )}
      <At x={389} y={245} w={1150} h={36} className="border-b" style={line} />
      <Tick y={252.8} />
      {(
        [
          ['Title', 445],
          ['Created By', by],
          ['Members', team],
          ['Clients', cl],
          ['Actions', 1476],
        ] as const
      ).map(([l, x]) => (
        <At key={l} x={x} y={253} className="text-[10.5px] leading-5 font-medium tracking-[.06em] uppercase" style={muted}>
          {l}
        </At>
      ))}
      {rows.map((r, i) => {
        const y = 281 + i * 44;
        return (
          <Fragment key={r.title}>
            <At x={389} y={y} w={1150} h={44} className={i < rows.length - 1 ? 'border-b' : ''} style={{ ...line, background: hot === r.title ? 'rgba(242,241,237,.5)' : undefined }} />
            <Tick y={y + 12} />
            <At x={445} y={y + 11.5} t={`open-${r.title}`} className="text-[14px] leading-5 font-semibold whitespace-nowrap" style={{ textDecoration: hot === r.title ? 'underline' : undefined }}>
              {r.title}
            </At>
            <At x={by} y={y + 12} className="text-[14px] leading-5 whitespace-nowrap">
              {r.by}
            </At>
            <At x={team} y={y + 10}>
              <Faces who={r.team} />
            </At>
            <At x={cl} y={y + 10}>
              <Faces who={r.clients} />
            </At>
            {client ? (
              <At x={1394.2} y={y + 12} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
                No actions available
              </At>
            ) : (
              <At x={1390.6} y={y + 10} w={24} h={24} t={`more-${r.title}`} className="flex items-center justify-center rounded border bg-white" style={{ ...line, boxShadow: INPUT_SHADOW }}>
                <Ellipsis size={12} strokeWidth={2} />
              </At>
            )}
            {menu === r.title && (
              <At x={1315} y={y + 38} w={128} h={91} className="z-20 rounded-md border px-2 py-2 text-[14px]" style={POP}>
                <div data-t="edit" className="flex h-8 items-center gap-2 rounded px-2" style={{ background: hot === 'edit' ? '#EEECE8' : undefined }}>
                  <SquarePen size={16} strokeWidth={1.75} />
                  Edit
                </div>
                <div className="-mx-1 my-1 h-px" style={{ background: K.soft }} />
                <div className="flex h-8 items-center gap-2 rounded px-2" style={{ color: K.danger }}>
                  <Trash2 size={16} strokeWidth={1.75} />
                  Delete
                </div>
              </At>
            )}
          </Fragment>
        );
      })}
      <At x={389} y={end + 28} w={1150} h={48} className="border-t text-[12.5px] leading-[19px]" style={{ ...line, ...muted }}>
        <span className="absolute top-3.5 left-4">
          1–{rows.length} of {rows.length}
        </span>
        <span className="absolute top-3.5 left-[812px] whitespace-nowrap">Rows per page</span>
        <span className="absolute top-2.5 left-[909px] flex h-7 w-[53px] items-center justify-center gap-1.5 rounded-md border font-medium" style={{ ...line, color: K.fg }}>
          10
          <ChevronDown size={16} strokeWidth={1.75} style={{ opacity: 0.5 }} />
        </span>
        {[ChevronsLeft, ChevronLeft, null, ChevronRight, ChevronsRight].map((I, i) => (
          <span key={i} className="absolute top-2.5 flex h-7 w-7 items-center justify-center rounded-md border" style={{ left: 978 + i * 32, borderColor: I ? K.line : K.soft, background: I ? undefined : K.soft, color: I ? K.muted : K.fg, fontWeight: 600 }}>
            {I ? <I size={14} strokeWidth={1.75} /> : 1}
          </span>
        ))}
      </At>
    </>
  );
}

/* ── The form ── */

export type Box = 'team' | 'clients';
/** What is filled in on the form. */
export type Form = {
  title: string;
  url: string;
  focus: 'title' | 'url' | null;
  /** The frame has loaded the link. */
  live: boolean;
  team: string[];
  clients: string[];
  open: Box | null;
  saving: boolean;
  hot: string | null;
};
type S = Form & { page: 'list' | 'add' | 'figma' | 'doc'; added: boolean; zoom: number; toast: string | null };
export const EMPTY: Form = { title: '', url: '', focus: null, live: false, team: [], clients: [], open: null, saving: false, hot: null };
const START: S = { ...EMPTY, page: 'list', added: false, zoom: 0.72, toast: null };
const END: S = { ...START, page: 'add', title: NEW, url: URL, live: true, team: TEAM.recent, clients: CLIENTS.recent };

const Label = ({ y, children }: { y: number; children: ReactNode }) => (
  <At x={389} y={y} className="text-[14px] leading-5 font-medium">
    {children}
  </At>
);
const Input = ({ y, t, v, ph, on }: { y: number; t: string; v: string; ph: string; on: boolean }) => (
  <At x={389} y={y} w={339.3} h={40} t={t} className="flex items-center overflow-hidden rounded-md border bg-white px-3 text-[14px] whitespace-nowrap" style={{ borderColor: on ? P : FIELD, boxShadow: INPUT_SHADOW }}>
    {v || <span style={muted}>{on ? '' : ph}</span>}
    {on && <Caret />}
  </At>
);

/** A field that holds several people, and the list it opens. */
function People({ y, id, ph, list, picked, open, hot }: { y: number; id: Box; ph: string; list: typeof TEAM; picked: string[]; open: boolean; hot: string | null }) {
  const row = (n: string) => (
    <div key={n} data-t={`who-${n}`} className="mx-1 flex h-11 items-center rounded px-2 text-[14px] font-medium" style={{ background: (hot ?? list.recent[0]) === n ? '#EEECE8' : undefined }}>
      <Check size={16} strokeWidth={2} className="mr-[7px]" style={{ opacity: picked.includes(n) ? 1 : 0 }} />
      <Avatar name={n} size={24} />
      <span className="ml-2">{n}</span>
    </div>
  );
  return (
    <>
      <At x={389} y={y} w={339.3} h={45} t={id} className="flex items-center gap-1 rounded-md border bg-white px-2 text-[12px]" style={{ borderColor: FIELD }}>
        {picked.map((n) => (
          <span key={n} className="flex h-7 items-center gap-1 rounded border px-1 whitespace-nowrap" style={{ ...line, background: K.soft }}>
            <span className="flex h-3.5 w-3.5 items-center justify-center overflow-hidden rounded-full [&>span]:!text-[8px]">
              <Avatar name={n} size={14} />
            </span>
            {n}
            <span data-t={`x-${n}`}>
              <X size={12} strokeWidth={2} />
            </span>
          </span>
        ))}
        {!picked.length && (
          <span className="px-2 text-[14px]" style={muted}>
            {ph}
          </span>
        )}
        <ChevronsUpDown size={16} strokeWidth={2} className="mr-1 ml-auto" style={{ opacity: 0.5 }} />
      </At>
      {open && (
        <At x={389} y={y + 49} w={339.3} className="z-20 rounded-md border pb-1" style={POP}>
          <div className="flex h-[49px] items-center gap-2 border-b pr-3 pl-6 text-[14px]" style={{ ...line, ...muted }}>
            <Search size={16} strokeWidth={2} style={{ opacity: 0.5, color: K.fg }} />
            Search {id === 'team' ? 'team members' : 'clients'}...
            {picked.length > 0 && (
              <span className="mr-3 ml-auto text-[12px] font-medium" style={{ color: K.fg }}>
                Deselect all
              </span>
            )}
          </div>
          <div className="mt-1 px-3 py-1.5 text-[12px] leading-[18px] font-medium" style={muted}>
            Recent
          </div>
          {list.recent.map(row)}
          <div className="h-2" />
          {list.rest.map(row)}
        </At>
      )}
    </>
  );
}

/** The form and, beside it, the frame with the link in it. `dirty` brings the save bar. */
export function Details({ s, dirty = !!(s.title || s.url || s.team.length || s.clients.length), children }: { s: Form; dirty?: boolean; children: (w: number, h: number) => ReactNode }) {
  const h = dirty ? 503 : 438;
  return (
    <>
      <At x={364} y={149} w={389.3} h={h} className="rounded-md border bg-white" style={line} />
      <At x={389} y={170} className="text-[16px] leading-6 font-semibold" t="heading">
        Embed details
      </At>
      <At x={389} y={196} className="text-[14px] leading-5 whitespace-nowrap" style={muted}>
        Name the page and pick who can see it.
      </At>
      <Label y={232}>Title</Label>
      <Input y={258} t="title" v={s.title} ph="Enter embed title" on={s.focus === 'title'} />
      <Label y={318}>URL</Label>
      <Input y={344} t="url" v={s.url} ph="www.example.com" on={s.focus === 'url'} />
      <Label y={404}>Select Team Members</Label>
      <People y={430} id="team" ph="Select team members..." list={TEAM} picked={s.team} open={s.open === 'team'} hot={s.hot} />
      <Label y={495}>Select clients</Label>
      <People y={521} id="clients" ph="Select clients..." list={CLIENTS} picked={s.clients} open={s.open === 'clients'} hot={s.hot} />
      {dirty && (
        <At x={365} y={586} w={387.3} h={65} className="flex items-center justify-end gap-3 border-t px-6 text-[14px] font-medium whitespace-nowrap" style={line}>
          <span className="text-[12px] font-normal" style={muted}>
            Unsaved changes
          </span>
          <span className="flex h-10 items-center rounded-md border px-4" style={{ borderColor: FIELD, opacity: s.saving ? 0.5 : 1 }}>
            Discard
          </span>
          <span data-t="save" className="flex h-10 items-center rounded-md px-4" style={{ background: P, color: K.onPri, opacity: s.saving ? 0.5 : 1 }}>
            {s.saving ? 'Saving...' : 'Save Changes'}
          </span>
        </At>
      )}
      <At x={769.3} y={149} w={794.7} h={h} className="rounded-md border bg-white p-4" style={line}>
        {s.live && children(761, h - 34)}
      </At>
    </>
  );
}

/* ── An embed in its frame ── */

export const Opened = ({ e, children }: { e: Embed; children: ReactNode }) => (
  <At x={362} y={149} w={1200} h={1047} className="rounded-md border bg-white" style={line}>
    <div className="flex h-[57px] items-center gap-2 border-b px-6 text-[14px] font-medium" style={line}>
      <span className="flex-1 text-[16px] font-semibold">{e.title}</span>
      Members:
      <Faces who={e.team} />
      Clients:
      <Faces who={e.clients} />
    </div>
    <div className="p-4">{children}</div>
  </At>
);

export const Trail = () => (
  <At x={329} y={73} w={1271} h={56} className="flex items-center gap-1.5 border-b px-5 text-[14px]" style={{ ...line, ...muted }}>
    {['Settings', 'Embed', 'Embed'].map((l, i) => (
      <Fragment key={i}>
        <span data-t={i === 2 ? 'back' : undefined}>{l}</span>
        <ChevronRight size={14} strokeWidth={2} />
      </Fragment>
    ))}
    <span className="font-medium" style={{ color: K.fg }}>
      Details
    </span>
  </At>
);

export function EmbedHeroScreen() {
  const { ref, s, cur } = useFilm<S>(START, END, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(1300);
    await click('add', { travel: 800 });
    set({ page: 'add' });
    await k.wait(700);
    await click('title', { travel: 650, dx: -90 });
    set({ focus: 'title' });
    await k.type((title) => set({ title }), NEW, 45);
    await k.wait(250);
    await click('url', { travel: 400, dx: -90 });
    set({ focus: 'url' });
    await k.wait(450);
    set({ url: URL });
    await k.wait(650);
    set({ live: true });
    await k.wait(1500);

    await click('team', { travel: 550, dx: -60 });
    set({ focus: null, open: 'team' });
    await k.wait(450);
    await choose(t, 'who-Olivia Reed', () => set({ hot: 'Olivia Reed' }));
    set({ team: ['Olivia Reed'] });
    await k.wait(250);
    await choose(t, 'who-Lucas Hart', () => set({ hot: 'Lucas Hart' }));
    set({ team: TEAM.recent });
    await k.wait(500);
    await click('heading', { travel: 550 });
    set({ open: null, hot: null });
    await k.wait(250);
    await click('clients', { travel: 600, dx: -60 });
    set({ open: 'clients' });
    await k.wait(450);
    await choose(t, 'who-Emma Davis', () => set({ hot: 'Emma Davis' }));
    set({ clients: CLIENTS.recent });
    await k.wait(600);
    await click('heading', { travel: 600 });
    set({ open: null, hot: null });
    await k.wait(500);
    await click('save', { travel: 700 });
    set({ saving: true });
    await k.wait(700);
    set({ ...EMPTY, added: true, toast: 'Embed created successfully' });
    await k.wait(1300);

    await click('back', { travel: 750 });
    set({ page: 'list' });
    await k.wait(900);
    await point(`open-${NEW}`, 650);
    set({ hot: NEW });
    await k.wait(500);
    await click(`open-${NEW}`, { travel: 50 });
    set({ page: 'figma', hot: null, toast: null });
    await k.wait(1400);
    await point('frame', 700);
    set({ zoom: 1 });
    await k.wait(2600);

    await click('back', { travel: 800 });
    set({ page: 'list' });
    await k.wait(600);
    await point(`open-${BRIEF}`, 650);
    set({ hot: BRIEF });
    await k.wait(400);
    await click(`open-${BRIEF}`, { travel: 50 });
    set({ page: 'doc', hot: null });
    await k.wait(3000);
  });
  return (
    <div ref={ref}>
      <Stage shell="settings" crumbs={['Settings', 'Embeds']} toast={s.toast} cur={cur}>
        {s.page === 'list' && <List rows={s.added ? [ADDED, ...ROWS] : ROWS} hot={s.hot} />}
        {s.page === 'add' && <Details s={s}>{(w, h) => <Figma w={w} h={h} zoom={0.68} />}</Details>}
        {s.page === 'figma' && (
          <Opened e={ADDED}>
            <Figma w={1166} h={717} zoom={s.zoom} />
          </Opened>
        )}
        {s.page === 'doc' && (
          <Opened e={ROWS[0]}>
            <Doc w={1166} h={956} />
          </Opened>
        )}
        <At x={960} y={420} w={8} h={8} t="frame" />
        {s.page !== 'list' && <Trail />}
        <SettingsNav active="" w={256} />
        <Rail on="settings" />
      </Stage>
    </div>
  );
}
