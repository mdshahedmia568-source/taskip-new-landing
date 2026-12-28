'use client';

import { type ReactNode } from 'react';
import { Captions, Check, ChevronDown, Maximize, Pause, Play, Settings, Volume2 } from 'lucide-react';
import { At } from './ServiceAppScreens';
import { SettingsNav, Stage } from './PortalAppParts';
import { Rail } from './EmailAppScreens';
import { choose, useFilm } from './ProfitStepScreens';
import { Bar, CLIENTS, Details, Doc, EMPTY, Figma, List, Opened, Photo, TEAM, Trail, type Embed, type Form, URL } from './EmbedAppScreens';

/*
 * The four "How Embeds Works in Taskip" steps, drawn from the live Taskip app (app.taskip.net) at a
 * 1600px wide viewport: the "Embed details" form, the embed list with its row menu, the edit page,
 * and the same list as a client sees it. The files inside the frames, people and links are samples.
 */

type Kind = 'figma' | 'doc' | 'calendar' | 'budget' | 'notion' | 'loom';

/* ── What the frames show ── */

const SHEETS: Record<'calendar' | 'budget', { tab: string; cols: number[]; rows: string[][] }> = {
  calendar: {
    tab: 'January',
    cols: [120, 270, 150, 130, 190],
    rows: [
      ['Date', 'Post', 'Channel', 'Owner', 'Status'],
      ['Jan 5', 'Lake house before and after', 'Instagram', 'Mia Torres', 'Ready'],
      ['Jan 7', 'Five questions to ask a builder', 'Blog', 'Sofia Lane', 'Ready'],
      ['Jan 12', 'New website is live', 'Email', 'Olivia Reed', 'Draft'],
      ['Jan 14', 'Garden studio tour', 'YouTube', 'Mia Torres', 'Draft'],
      ['Jan 19', 'How we plan a small loft', 'Blog', 'Sofia Lane', 'Planned'],
      ['Jan 21', 'Meet the site team', 'Instagram', 'Mia Torres', 'Planned'],
      ['Jan 26', 'Spring booking dates', 'Email', 'Olivia Reed', 'Planned'],
    ],
  },
  budget: {
    tab: 'Costs',
    cols: [220, 110, 110, 120, 170],
    rows: [
      ['Item', 'Hours', 'Rate', 'Cost', 'Owner'],
      ['Homepage design', '32', '$45', '$1,440', 'Olivia Reed'],
      ['Build and test', '58', '$50', '$2,900', 'Lucas Hart'],
      ['Copy and photos', '18', '$40', '$720', 'Mia Torres'],
      ['Launch support', '10', '$50', '$500', 'Lucas Hart'],
      ['Total', '118', '', '$5,560', ''],
    ],
  },
};
const TONE: Record<string, string> = { Ready: '#D4EDBC', Draft: '#FFE5A0', Planned: '#E6E6E6' };

/** A Google Sheet in its read-only preview. */
function Sheet({ w, h, id }: { w: number; h: number; id: 'calendar' | 'budget' }) {
  const { tab, cols, rows } = SHEETS[id];
  const grid = { borderColor: '#E1E3E1' };
  const head = 'flex shrink-0 items-center justify-center border-r border-b text-[12px]';
  const widths = [...cols, 130, 130, 130, 130];
  return (
    <div className="relative overflow-hidden rounded-md bg-white" style={{ width: w, height: h, color: '#202124', fontFamily: 'Arial, sans-serif', animation: 'svc-fade .4s ease-out' }}>
      <div className="flex" style={{ background: '#F8F9FA', color: '#5F6368' }}>
        <span className={head} style={{ ...grid, width: 46, height: 25 }} />
        {widths.map((c, i) => (
          <span key={i} className={head} style={{ ...grid, width: c, height: 25 }}>
            {String.fromCharCode(65 + i)}
          </span>
        ))}
      </div>
      {Array.from({ length: Math.ceil(h / 30) }, (_, r) => (
        <div key={r} className="flex">
          <span className={head} style={{ ...grid, width: 46, height: 30, background: '#F8F9FA', color: '#5F6368' }}>
            {r + 1}
          </span>
          {widths.map((c, i) => {
            const v = rows[r]?.[i] ?? '';
            const strong = r === 0 || rows[r]?.[0] === 'Total';
            return (
              <span key={i} className="flex shrink-0 items-center border-r border-b px-2 text-[13px] whitespace-nowrap" style={{ ...grid, width: c, height: 30, background: r === 0 && i < cols.length ? '#D9EAD3' : undefined, fontWeight: strong ? 700 : 400 }}>
                {TONE[v] ? (
                  <span className="rounded-full px-2.5 py-0.5 text-[12px]" style={{ background: TONE[v] }}>
                    {v}
                  </span>
                ) : (
                  v
                )}
              </span>
            );
          })}
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 flex h-9 items-end border-t pl-12 text-[13px]" style={{ ...grid, background: '#F8F9FA' }}>
        <span className="flex h-9 items-center gap-1.5 px-4 font-bold" style={{ background: '#E1E9F7', color: '#0B57D0' }}>
          {tab}
          <ChevronDown size={12} strokeWidth={2.5} />
        </span>
      </div>
    </div>
  );
}

/** A Notion page. */
function Notion({ w, h }: { w: number; h: number }) {
  const todo = (done: boolean, text: string) => (
    <div className="flex h-8 items-center gap-2.5">
      <span className="flex h-4 w-4 items-center justify-center" style={{ background: done ? '#2383E2' : undefined, border: done ? undefined : '1.5px solid #37352F' }}>
        {done && <Check size={12} strokeWidth={3} color="#fff" />}
      </span>
      <span style={{ color: done ? 'rgba(55,53,47,.5)' : undefined, textDecoration: done ? 'line-through' : undefined }}>{text}</span>
    </div>
  );
  return (
    <div className="relative overflow-hidden rounded-md bg-white" style={{ width: w, height: h, color: '#37352F', animation: 'svc-fade .4s ease-out' }}>
      <div className="flex h-11 items-center gap-2 px-4 text-[14px]">
        <span>👋</span>
        Onboarding guide
      </div>
      <div style={{ height: 96, background: 'linear-gradient(100deg, #DCEBE4, #F3E5D3 55%, #E6DDF0)' }} />
      <div className="mx-auto text-[16px] leading-6" style={{ width: Math.min(700, w - 128) }}>
        <div className="-mt-9 text-[62px] leading-[74px]">👋</div>
        <div className="mt-1 text-[36px] leading-[44px] font-bold tracking-tight">Onboarding guide</div>
        <p className="mt-3">Welcome to Brightline Studio. This page covers your first two weeks with us.</p>
        <div className="mt-3 flex gap-3 rounded p-3.5" style={{ background: '#F1F1EF' }}>
          <span>💡</span>
          Questions? Send us a message in your portal and we reply the same day.
        </div>
        <div className="mt-6 text-[24px] leading-8 font-semibold">Before we start</div>
        <div className="mt-1.5">
          {todo(true, 'Sign the agreement')}
          {todo(true, 'Fill in the project brief')}
          {todo(false, 'Upload your logo and photos')}
          {todo(false, 'Book the kickoff call')}
        </div>
        <div className="mt-5 text-[24px] leading-8 font-semibold">What happens next</div>
        <p className="mt-1.5">Week one is for research and first ideas. In week two you get a design to review.</p>
      </div>
    </div>
  );
}

/** A Loom video: the recorded screen, the speaker's bubble and the player bar. */
function Loom({ w, h, play }: { w: number; h: number; play: boolean }) {
  const k = Math.min(w / 1166, h / 656);
  return (
    <div className="relative overflow-hidden rounded-md" style={{ width: w, height: h, background: '#1C1B2E', animation: 'svc-fade .4s ease-out' }}>
      <div className="absolute" style={{ left: w / 2 - 583, top: h / 2 - 328, width: 1166, height: 656, transform: `scale(${k})`, background: 'linear-gradient(135deg, #E8E6FF, #FBE9E1)' }}>
        <div className="absolute overflow-hidden rounded-xl bg-white" style={{ left: 213, top: 62, width: 740, height: 480, boxShadow: '0 18px 50px rgba(28,27,46,.18)' }}>
          <div className="flex h-9 items-center gap-1.5 px-4" style={{ background: '#F1F1F4' }}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
              <Bar key={c} w={10} h={10} c={c} />
            ))}
          </div>
          <div className="px-10 pt-8" style={{ color: '#1B2A49' }}>
            <div className="text-[28px] leading-9 font-bold tracking-tight">Welcome to your client portal</div>
            <Bar w="58%" className="mt-3" />
            <div className="mt-7 grid grid-cols-3 gap-5">
              {['Projects', 'Files', 'Invoices'].map((n) => (
                <div key={n} className="rounded-lg border p-3" style={{ borderColor: '#E5E7EE' }}>
                  <Photo w="100%" h={104} r={6} />
                  <div className="mt-3 text-[15px] font-semibold">{n}</div>
                  <Bar w="75%" h={7} className="mt-2.5 mb-2" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <svg width={150} height={150} viewBox="0 0 150 150" className="absolute rounded-full" style={{ left: 44, bottom: 70, border: '4px solid #fff' }}>
          <rect width={150} height={150} fill="#9DB7D9" />
          <path d="M22 150c4-38 26-54 53-54s49 16 53 54z" fill="#33466F" />
          <circle cx={75} cy={64} r={27} fill="#EFC3A4" />
          <path d="M46 62c-3-26 14-38 31-37 20 1 31 15 27 37-6-13-15-18-27-18s-25 5-31 18z" fill="#4A3428" />
        </svg>
      </div>
      <span data-t="play" className="absolute flex items-center justify-center rounded-full text-white" style={{ left: w / 2 - 40, top: h / 2 - 40, width: 80, height: 80, background: '#625DF5', opacity: play ? 0 : 1, transition: 'opacity .25s' }}>
        <Play size={34} fill="currentColor" className="ml-1.5" />
      </span>
      <div className="absolute inset-x-0 bottom-0 px-4 pb-3 text-white" style={{ background: 'linear-gradient(transparent, rgba(20,19,34,.75))', paddingTop: 40 }}>
        <div className="h-1 rounded-full" style={{ background: 'rgba(255,255,255,.35)' }}>
          <div className="h-1 rounded-full" style={{ width: play ? '9%' : 0, background: '#625DF5', transition: play ? 'width 5s linear' : undefined }} />
        </div>
        <div className="mt-2.5 flex items-center gap-4 text-[13px]">
          {play ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          <Volume2 size={18} />
          <span className="flex-1">2 min 14 sec</span>
          <span className="font-medium">1.2x</span>
          <Captions size={19} />
          <Settings size={17} />
          <Maximize size={17} />
        </div>
      </div>
    </div>
  );
}

/* ── One film state for the four steps ── */

type S = Form & {
  /** Whose screen it is: the agency's or the client's. */
  client: boolean;
  page: 'list' | 'form' | 'open';
  /** The form edits an existing embed. */
  edit: boolean;
  dirty: boolean;
  rows: Embed[];
  menu: string | null;
  open_: Embed | null;
  kind: Kind;
  zoom: number;
  pan: [number, number];
  launch: string;
  play: boolean;
  toast: string | null;
};
const BASE: S = { ...EMPTY, client: false, page: 'form', edit: false, dirty: false, rows: [], menu: null, open_: null, kind: 'figma', zoom: 0.72, pan: [0, 0], launch: 'January 12', play: false, toast: null };

function Frame({ s, w, h, small }: { s: S; w: number; h: number; small?: boolean }) {
  switch (s.kind) {
    case 'figma':
      return <Figma w={w} h={small ? h : 717} zoom={small ? 0.68 : s.zoom} pan={small ? undefined : s.pan} />;
    case 'doc':
      return <Doc w={w} h={h} launch={s.launch} />;
    case 'notion':
      return <Notion w={w} h={h} />;
    case 'loom':
      return <Loom w={w} h={small ? h : 717} play={s.play} />;
    default:
      return <Sheet w={w} h={small ? h : 717} id={s.kind} />;
  }
}

const CLIENT_NAV: (string | [string])[] = ['Overview', ['Account'], 'My Account', ['Integrations & Developers'], 'Embed'];

function App({ film: { ref, s, cur } }: { film: ReturnType<typeof useFilm<S>> }) {
  let main: ReactNode;
  if (s.page === 'list') main = <List rows={s.rows} hot={s.hot} client={s.client} menu={s.menu} />;
  else if (s.page === 'form')
    main = (
      <Details s={s} dirty={s.edit ? s.dirty : undefined}>
        {(w, h) => <Frame s={s} w={w} h={h} small />}
      </Details>
    );
  else
    main = s.open_ && (
      <Opened e={s.open_}>
        <Frame s={s} w={1166} h={956} />
      </Opened>
    );
  return (
    <div ref={ref}>
      <Stage shell={s.client ? 'clientRail' : 'settings'} crumbs={['Settings', 'Embeds', ...(s.edit && s.page === 'form' ? ['Edit'] : [])]} toast={s.toast} cur={cur}>
        {main}
        <At x={960} y={420} w={8} h={8} t="frame" />
        {s.page !== 'list' && <Trail />}
        {s.client ? <SettingsNav active="Embed" w={256} items={CLIENT_NAV} /> : <SettingsNav active="" w={256} />}
        {!s.client && <Rail on="settings" />}
      </Stage>
    </div>
  );
}

type Tools = Parameters<Parameters<typeof useFilm<S>>[2]>[0];
type Setter = (p: Partial<S>) => void;

const SAVED = 'Embed created successfully';

/** Types a title, pastes a link and waits for its frame. */
async function fill({ k, click }: Tools, set: Setter, title: string, url: string, kind: Kind) {
  await click('title', { travel: 650, dx: -90 });
  set({ focus: 'title' });
  await k.type((v) => set({ title: v }), title, 42);
  await k.wait(200);
  await click('url', { travel: 400, dx: -90 });
  set({ focus: 'url' });
  await k.wait(400);
  set({ url });
  await k.wait(600);
  set({ live: true, kind });
  await k.wait(1500);
}

/** Opens a people field, picks the names and closes it. */
async function pick(t: Tools, set: Setter, box: 'team' | 'clients', names: string[], had: string[] = []) {
  const { k, click } = t;
  await click(box, { travel: 550, dx: -60 });
  set({ focus: null, open: box });
  await k.wait(400);
  for (let i = 0; i < names.length; i++) {
    await choose(t, `who-${names[i]}`, () => set({ hot: names[i] }));
    set({ [box]: [...had, ...names.slice(0, i + 1)] });
    await k.wait(250);
  }
  await k.wait(300);
  await click('heading', { travel: 550 });
  set({ open: null, hot: null });
  await k.wait(300);
}

async function save({ k, click }: Tools, set: Setter, done: Partial<S>) {
  await click('save', { travel: 650 });
  set({ saving: true });
  await k.wait(650);
  set({ saving: false, ...done });
}

/** Opens a row of the list. */
async function openRow({ k, click, point }: Tools, set: Setter, e: Embed, p: Partial<S>) {
  await point(`open-${e.title}`, 650);
  set({ hot: e.title });
  await k.wait(400);
  await click(`open-${e.title}`, { travel: 50 });
  set({ page: 'open', open_: e, hot: null, ...p });
}

async function back({ click }: Tools, set: Setter) {
  await click('back', { travel: 700 });
  set({ page: 'list', toast: null });
}

const row = (title: string, by: string, team: string[], clients: string[]): Embed => ({ title, by, team, clients });
const EMMA = CLIENTS.recent;

/* ── 1. Figma for client review ── */

const DESIGN = row('Homepage design review', 'Noah Kim', ['Olivia Reed'], EMMA);
const BRIEF = row('Project brief', 'Olivia Reed', TEAM.recent, EMMA);
const CALENDAR = row('Content calendar', 'Olivia Reed', ['Mia Torres', 'Sofia Lane'], EMMA);
const DECK = row('Kickoff slides', 'Noah Kim', ['Olivia Reed'], EMMA);

export function EmbedFigmaScreen() {
  const film = useFilm<S>({ ...BASE }, { ...BASE, client: true, page: 'open', open_: DESIGN, zoom: 1 }, async (t, set) => {
    const { k, point } = t;
    await k.wait(900);
    await fill(t, set, DESIGN.title, URL, 'figma');
    await pick(t, set, 'team', DESIGN.team);
    await pick(t, set, 'clients', EMMA);
    await save(t, set, { ...EMPTY, toast: SAVED });
    await k.wait(1500);

    // The client's own portal.
    set({ client: true, page: 'list', rows: [DESIGN, BRIEF], toast: null });
    await k.wait(1200);
    await openRow(t, set, DESIGN, { kind: 'figma' });
    await k.wait(1300);
    await point('frame', 700);
    set({ zoom: 1.3 });
    await k.wait(1500);
    await point('frame', 50, -160);
    set({ pan: [-190, -90] });
    await k.wait(1800);
    await point('frame', 50, 40);
    set({ pan: [0, 0], zoom: 1 });
    await k.wait(2200);
  });
  return <App film={film} />;
}

/* ── 2. A Google Doc ── */

export function EmbedDocScreen() {
  const film = useFilm<S>({ ...BASE, kind: 'doc' }, { ...BASE, client: true, page: 'open', open_: BRIEF, kind: 'doc' }, async (t, set) => {
    const { k, point } = t;
    await k.wait(900);
    await fill(t, set, BRIEF.title, 'https://docs.google.com/document/d/1Nl7Brief27/edit', 'doc');
    await pick(t, set, 'team', BRIEF.team);
    await pick(t, set, 'clients', EMMA);
    await save(t, set, { ...EMPTY, toast: SAVED });
    await k.wait(1500);

    set({ client: true, page: 'list', rows: [BRIEF, CALENDAR, DECK], toast: null });
    await k.wait(1200);
    await openRow(t, set, BRIEF, { kind: 'doc' });
    await k.wait(1100);
    await point('due', 1700, 60);
    await back(t, set);
    await k.wait(500);
    await openRow(t, set, CALENDAR, { kind: 'calendar' });
    await k.wait(2400);
    await back(t, set);
    await k.wait(500);
    // The team moved the launch in Google Docs; the frame loads the page as it is now.
    await openRow(t, set, BRIEF, { kind: 'doc', launch: 'January 14' });
    await k.wait(900);
    await point('due', 2600, 60);
  });
  return <App film={film} />;
}

/* ── 3. Notion, Loom and more ── */

const GUIDE = row('Onboarding guide', 'Noah Kim', [], ['Hannah Cole']);
const VIDEO = row('Portal walkthrough', 'Noah Kim', [], ['Hannah Cole']);
const CLIENTS_H = ['Hannah Cole'];
const OTHERS = [
  row('Sprint board in Miro', 'Lucas Hart', ['Ethan Cole', 'Olivia Reed'], []),
  row('Ad results in Looker Studio', 'Mia Torres', ['Mia Torres'], ['Theo Marsh']),
  row('How we name files', 'Olivia Reed', ['Ethan Cole', 'Sofia Lane'], []),
];

export function EmbedNotionScreen() {
  const film = useFilm<S>({ ...BASE, kind: 'notion' }, { ...BASE, page: 'open', open_: VIDEO, kind: 'loom', play: true }, async (t, set) => {
    const { k, click, point } = t;
    await k.wait(900);
    await fill(t, set, GUIDE.title, 'https://www.notion.so/Onboarding-guide-4f1c27a9', 'notion');
    await pick(t, set, 'clients', CLIENTS_H);
    await save(t, set, { ...EMPTY, toast: SAVED });
    await k.wait(1200);
    set({ toast: null });
    await fill(t, set, VIDEO.title, 'https://www.loom.com/share/7b3e19portal', 'loom');
    await pick(t, set, 'clients', CLIENTS_H);
    await save(t, set, { ...EMPTY, toast: SAVED, rows: [VIDEO, GUIDE, ...OTHERS] });
    await k.wait(1200);
    await back(t, set);
    await k.wait(900);
    await openRow(t, set, GUIDE, { kind: 'notion' });
    await k.wait(2300);
    await back(t, set);
    await k.wait(500);
    await openRow(t, set, VIDEO, { kind: 'loom' });
    await k.wait(900);
    await click('play', { travel: 700 });
    set({ play: true });
    await k.wait(500);
    await point('frame', 3600, 260);
  });
  return <App film={film} />;
}

/* ── 4. Who can open it ── */

const BUDGET = row('Launch budget', 'Noah Kim', TEAM.recent, EMMA);
const INTERNAL: Embed = { ...BUDGET, clients: [] };
const EDIT: Partial<S> = { page: 'form', edit: true, title: BUDGET.title, url: 'https://docs.google.com/spreadsheets/d/1Nl7Budget27/edit', live: true, team: BUDGET.team, clients: EMMA, kind: 'budget' };

export function EmbedAccessScreen() {
  const film = useFilm<S>({ ...BASE, client: true, page: 'list', rows: [BUDGET, DESIGN, BRIEF] }, { ...BASE, ...EDIT }, async (t, set) => {
    const { k, click, point } = t;
    // Emma can open the internal budget.
    await k.wait(900);
    await point(`open-${BUDGET.title}`, 1500);

    set({ client: false, rows: [BUDGET, DESIGN, BRIEF, ...OTHERS] });
    await k.wait(900);
    await click(`more-${BUDGET.title}`, { travel: 800 });
    set({ menu: BUDGET.title });
    await k.wait(400);
    await choose(t, 'edit', () => set({ hot: 'edit' }));
    set({ ...EDIT, menu: null, hot: null });
    await k.wait(1400);
    await click('x-Emma Davis', { travel: 800 });
    set({ clients: [], dirty: true });
    await k.wait(900);
    await pick(t, set, 'team', ['Mia Torres'], TEAM.recent);
    await save(t, set, { dirty: false, toast: 'Embed updated successfully' });
    await k.wait(1500);
    await click('back', { travel: 700 });
    set({ ...EMPTY, page: 'list', edit: false, rows: [{ ...INTERNAL, team: [...TEAM.recent, 'Mia Torres'] }, DESIGN, BRIEF, ...OTHERS] });
    await k.wait(2000);

    // Emma's portal again: the budget is gone.
    set({ client: true, rows: [DESIGN, BRIEF], toast: null });
    await k.wait(900);
    await point(`open-${DESIGN.title}`, 2400);
  });
  return <App film={film} />;
}
