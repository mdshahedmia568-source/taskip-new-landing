'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  AlignLeft,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronsUpDown,
  Circle,
  ClipboardList,
  Copy,
  Ellipsis,
  Eye,
  FileInput,
  Filter,
  GripVertical,
  Hash,
  House,
  LayoutList,
  Mail,
  Minus,
  Phone,
  Plus,
  Search,
  Settings,
  SquareArrowOutUpRight,
  SquareCheck,
  Trash2,
  Upload,
  User,
  X,
} from 'lucide-react';
import { Caret, Cursor, CURSOR_HIDDEN, ScaleFrame, at, clickOn, useScript, type CursorState, type Script } from '../../(homepage)/_mockups/kit';
import {
  AddPackage,
  At,
  Box,
  Btn,
  Cover,
  DRAFT_START,
  FONT,
  H,
  INPUT_SHADOW,
  K,
  KEYFRAMES,
  Pager,
  PublicPage,
  SCROLL_MS,
  SIDE,
  ServicePage,
  Sidebar,
  SuccessToast,
  Topbar,
  W,
  WEB,
  WORKS,
  saved,
  usd,
  type Draft,
  type Extra,
  type IconT,
  type Service,
} from './ServiceAppScreens';

/*
 * The five steps of "How Service Catalog Works in Taskip", drawn from the live Taskip app
 * (app.taskip.net, Services) at a 1600px wide viewport: the service page's packages, portfolio,
 * FAQs and automation switches, the intake form builder, the public page, the checkout, and the
 * Orders and Invoices lists. The live workspace had no orders, so the order row, its menu and
 * the submissions dialog follow the app's own markup. Clients, orders and answers are samples.
 */

/* ── Shared shell and script helpers ── */

const EASE = 'cubic-bezier(.45,.05,.25,1)';
const POP: CSSProperties = { background: K.bg, borderColor: K.line, boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)', animation: 'svc-pop .2s ease-out' };

function Stage({ children, crumbs, active, docs, bare, over, toast, cur }: { children: ReactNode; crumbs?: string[]; active?: string; docs?: boolean; bare?: boolean; over?: ReactNode; toast?: string | null; cur: CursorState }) {
  return (
    <ScaleFrame w={W} h={H}>
      <style>{KEYFRAMES}</style>
      <div className="absolute inset-0 overflow-hidden text-left antialiased" style={{ fontFamily: FONT, color: K.fg, background: K.bg, fontFeatureSettings: "'cv11'" }}>
        {children}
        {!bare && (
          <>
            <Sidebar active={active} docs={docs} />
            <Topbar crumbs={crumbs ?? ['Services']} />
            <span className="absolute z-10 flex items-center justify-center rounded-full border bg-white" style={{ left: SIDE - 12, top: 22, width: 24, height: 24, borderColor: K.line, color: K.muted }}>
              <ChevronLeft size={14} strokeWidth={1.75} />
            </span>
          </>
        )}
        {over && (
          <div className="absolute inset-0 z-30" style={{ background: 'rgba(0,0,0,.4)', animation: 'svc-fade .2s ease-out' }}>
            {over}
          </div>
        )}
        {toast && <SuccessToast key={toast} text={toast} />}
      </div>
      <Cursor state={cur} />
    </ScaleFrame>
  );
}

/** Click a section in the service page's menu; the form scrolls it to 153px from the top. */
async function openSection(s: Script, root: HTMLElement | null, setCur: (c: CursorState) => void, id: string, scrollTo: (y: number) => void) {
  await clickOn(s, root, setCur, `nav-${id}`, { travel: 650 });
  const col = root?.querySelector<HTMLElement>('[data-form]');
  const sec = col?.querySelector<HTMLElement>(`[data-sec="${id}"]`);
  if (col && sec) scrollTo(Math.max(0, Math.min(col.offsetTop + sec.offsetTop - 153, col.offsetTop + col.offsetHeight - H)));
  await s.wait(SCROLL_MS + 200);
}

/* ── 1. Tiered packages ── */

const PREMIUM = { ...WEB.pkgs[2], items: ['Up to 10 pages', 'Mobile responsive design', 'E-commerce functionality'] };
const TWO: Service = { ...WEB, pkgs: WEB.pkgs.slice(0, 2) };
const THREE: Service = { ...WEB, pkgs: [...TWO.pkgs, PREMIUM] };

type PkState = { x: Extra; added: boolean; dialog: boolean; scroll: number; toast: string | null; pub: boolean; tab: number; press: string | null };
const PK_START: PkState = { x: {}, added: false, dialog: false, scroll: 0, toast: null, pub: false, tab: 0, press: null };

/** Service type → Add Package "Premium" → Save Changes → clients switch tiers on the public page. */
export function ServicePackagesScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState(PK_START);
  const [d, setD] = useState<Draft>(DRAFT_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<PkState>) => setSt((v) => ({ ...v, ...o }));
  const draft = (o: Partial<Draft>) => setD((v) => ({ ...v, ...o }));

  useScript(
    ref,
    async (s) => {
      const click = (id: string, travel = 550) => clickOn(s, ref.current, setCur, id, { travel });
      const section = (id: string) => openSection(s, ref.current, setCur, id, (scroll) => set({ scroll }));

      // One-time or subscription
      await s.wait(700);
      await click('type', 700);
      set({ x: { typeOpen: true } });
      await s.wait(1200);
      await click('type-One-Time', 450);
      set({ x: {} });
      await s.wait(400);

      // A third tier
      await section('packages');
      await s.wait(700);
      await click('add-package');
      set({ dialog: true });
      await s.wait(500);
      const fill = async (id: string, apply: (v: string) => void, text: string, ms: number) => {
        await click(`pk-${id}`, 340);
        draft({ focus: id });
        await s.type(apply, text, ms);
      };
      await fill('name', (v) => draft({ name: v }), PREMIUM.name, 55);
      await fill('desc', (v) => draft({ desc: v }), PREMIUM.desc, 14);
      await fill('days', (v) => draft({ days: v }), String(PREMIUM.days), 90);
      await fill('rev', (v) => draft({ rev: v }), String(PREMIUM.rev), 90);
      await fill('price', (v) => draft({ price: v }), String(PREMIUM.price), 90);
      await click('pk-item0', 340);
      for (let i = 0; i < PREMIUM.items.length; i++) {
        const done = PREMIUM.items.slice(0, i);
        if (i) {
          await click('pk-plus', 300);
          draft({ items: [...done, ''] });
        }
        draft({ focus: `item${i}` });
        await s.type((v) => draft({ items: [...done, v] }), PREMIUM.items[i], 26);
      }
      draft({ focus: null });
      await s.wait(300);
      await click('pk-add');
      set({ dialog: false, added: true, x: { dirty: true } });
      await s.wait(700);
      const col = ref.current?.querySelector<HTMLElement>('[data-form]');
      const sec = col?.querySelector<HTMLElement>('[data-sec="packages"]');
      if (col && sec) set({ scroll: col.offsetTop + sec.offsetTop + sec.offsetHeight - H + 24 });
      await s.wait(SCROLL_MS + 1700);

      // Save, then see it as a client
      await section('basics');
      await click('save');
      set({ toast: 'Service updated successfully', x: {} });
      await s.wait(1500);
      await click('public');
      set({ press: 'public' });
      await s.wait(200);
      set({ pub: true, toast: null, press: null });
      await s.wait(1200);
      await click('pub-1');
      set({ tab: 1 });
      await s.wait(1200);
      await click('pub-2', 400);
      set({ tab: 2 });
      await s.wait(2000);
      setCur(CURSOR_HIDDEN);
      await s.wait(500);
    },
    {
      reset: () => {
        setSt(PK_START);
        setD(DRAFT_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setSt({ ...PK_START, added: true, pub: true, tab: 1 }),
      loopDelay: 800,
    },
  );

  const service = st.added ? THREE : TWO;
  return (
    <div ref={ref}>
      <Stage cur={cur} toast={st.toast} over={st.dialog && <AddPackage d={d} />}>
        <ServicePage f={saved(service)} art="web" saved demo scroll={st.scroll} press={st.press} x={st.x} />
        {st.pub && (
          <div className="absolute inset-0 z-20">
            <PublicPage s={service} tab={st.tab} />
          </div>
        )}
      </Stage>
    </div>
  );
}

/* ── Orders tab ── */

type Order = { no: string; pkg: number; client: string; project: string; due: string; paid: boolean };
const ORDER: Order = { no: '1002', pkg: 1, client: 'Emma Davis', project: 'Web Design', due: '28-12-2026', paid: true };
const OLDER: Order = { no: '1001', pkg: 0, client: 'Liam Carter', project: 'Web Design', due: '15-12-2026', paid: true };

const ORDER_COLS: [string, number][] = [
  ['Order', 364],
  ['Service Name', 440],
  ['Client', 640],
  ['Service Type', 790],
  ['Payment Status', 904],
  ['Prices', 1046],
  ['Project', 1132],
  ['Delivery Date', 1252],
  ['Status', 1374],
];

const Chip = ({ children, bg, color, drop, h = 22 }: { children: ReactNode; bg: string; color: string; drop?: boolean; h?: number }) => (
  <span className="inline-flex items-center gap-1 rounded-md px-2 text-[12px] font-medium whitespace-nowrap" style={{ height: h, background: bg, color }}>
    {children}
    {drop && <ChevronDown size={12} strokeWidth={2} />}
  </span>
);

const Th = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <At x={x} y={y} className="text-[10.5px] leading-4 font-medium tracking-[.05em] whitespace-nowrap uppercase" style={{ color: K.muted }}>
    {children}
  </At>
);

function OrdersPage({ orders, fresh, menu, hot }: { orders: Order[]; fresh?: boolean; menu?: boolean; hot?: string | null }) {
  return (
    <>
      <At x={308} y={93} className="text-[24px] leading-8 font-semibold">
        Services
      </At>
      <At x={308} y={137} w={1272} h={38} className="border-b text-[13px]" style={{ borderColor: K.line }}>
        <span className="absolute flex h-[36px] items-center" style={{ color: K.muted }}>
          Catalog
        </span>
        <span className="absolute flex h-[38px] items-center border-b-2 font-medium" style={{ left: 63, borderColor: K.pri }}>
          Orders
        </span>
      </At>
      <At x={308} y={185} w={236} h={32} className="flex items-center gap-2 rounded-[7px] border px-2.5 text-[13px]" style={{ borderColor: K.line, color: K.muted }}>
        <Search size={14} strokeWidth={1.75} />
        Search Order
      </At>
      <At x={1458} y={185} w={122} h={32} className="flex items-center justify-center gap-1.5 rounded-[7px] border bg-white text-[13px]" style={{ borderColor: K.line }}>
        <Filter size={14} strokeWidth={1.75} style={{ color: K.muted }} />
        All Status
        <ChevronDown size={16} strokeWidth={1.75} style={{ color: K.muted }} />
      </At>
      <At x={308} y={231} w={1272} h={36} className="border-b" style={{ borderColor: K.line }} />
      <Box x={320} y={238} />
      {ORDER_COLS.map(([l, x]) => (
        <Th key={l} x={x} y={241}>
          {l}
        </Th>
      ))}
      <Th x={1523} y={241}>
        Action
      </Th>
      {orders.map((o, i) => {
        const y = 267 + i * 53;
        const cell = (x: number, node: ReactNode, cls = '') => (
          <At x={x} y={y} h={52} className={`flex items-center gap-2 text-[14px] whitespace-nowrap ${cls}`}>
            {node}
          </At>
        );
        return (
          <div key={o.no} style={{ animation: fresh && !i ? 'svc-in .4s ease-out' : undefined }}>
            <At x={308} y={y} w={1272} h={53} className="border-b" style={{ borderColor: K.line, background: menu && !i ? K.soft : undefined }} />
            <Box x={320} y={y + 18} />
            {cell(364, `#${o.no}`, 'font-medium')}
            {cell(
              440,
              <>
                <span className="relative mr-1 h-10 w-20 overflow-hidden rounded-md">
                  <Cover art="web" />
                </span>
                {WEB.name}
              </>,
              'font-medium',
            )}
            {cell(
              640,
              <>
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-[12px]" style={{ background: K.soft }}>
                  {o.client[0]}
                </span>
                {o.client}
              </>,
            )}
            {cell(790, 'One-Time')}
            {cell(
              904,
              <Chip bg={K.okBg} color={K.ok} h={24}>
                Completed
              </Chip>,
            )}
            {cell(1046, `$${WEB.pkgs[o.pkg].price}`, 'font-medium')}
            <At t={i ? undefined : 'order-project'} x={1132} y={y} h={52} className="flex items-center text-[14px] font-medium whitespace-nowrap">
              {o.project}
            </At>
            {cell(1252, o.due)}
            {cell(
              1374,
              i ? (
                <Chip bg={K.warnBg} color={K.warn} drop>
                  In Progress
                </Chip>
              ) : (
                <Chip bg="rgba(60,131,246,.2)" color={K.info} drop>
                  Order Placed
                </Chip>
              ),
            )}
            <At t={i ? undefined : 'order-menu'} x={1544} y={y + 14} w={24} h={24} className="flex items-center justify-center rounded-[5px] border" style={{ borderColor: K.line, boxShadow: INPUT_SHADOW }}>
              <Ellipsis size={12} strokeWidth={2} />
            </At>
          </div>
        );
      })}
      <Pager y={267 + orders.length * 53} n={orders.length} />
      {menu && (
        <At x={1376} y={310} w={192} className="z-10 rounded-md border bg-white p-2 text-[14px]" style={{ ...POP, background: K.white }}>
          {(
            [
              [Eye, 'View Details'],
              [ClipboardList, 'View Submissions'],
              [Trash2, 'Delete'],
            ] as [IconT, string][]
          ).map(([I, l], i) => (
            <div key={l}>
              {i === 2 && <div className="my-1 h-px" style={{ background: K.line }} />}
              <div data-t={`menu-${i}`} className="flex h-8 items-center gap-2 rounded px-2" style={{ color: i === 2 ? K.danger : K.fg, background: hot === `menu-${i}` ? '#EEECE8' : undefined }}>
                <I size={16} strokeWidth={1.75} />
                {l}
              </div>
            </div>
          ))}
        </At>
      )}
    </>
  );
}

const ANSWERS: [string, string][] = [
  ['Business Name', 'Davis Interiors'],
  ['Current Website URL', 'https://davisinteriors.example'],
  ['Target Audience', 'Homeowners planning a renovation'],
  ['Design Style Preference', 'Minimal'],
  ['Preferred Color Palette', 'Sage green, cream'],
];

/** "View Submissions" on an order: the client's intake answers. */
function Submissions() {
  return (
    <div className="absolute rounded-lg border p-6" style={{ left: 464, top: 366, width: 672, ...POP }}>
      <X size={16} strokeWidth={1.75} className="absolute" style={{ right: 16, top: 16, color: K.muted }} />
      <div className="text-[20px] leading-5 font-semibold">Intake Form Submissions (1)</div>
      <table className="mt-8 w-full table-fixed border-collapse">
        <thead>
          <tr style={{ background: K.soft }}>
            {ANSWERS.map(([l]) => (
              <th key={l} className="border px-3 py-2 text-left text-[12px] leading-[18px] font-medium" style={{ borderColor: K.line, color: K.muted }}>
                {l}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            {ANSWERS.map(([l, v]) => (
              <td key={l} className="border px-3 py-2 align-middle text-[14px] leading-5 break-words" style={{ borderColor: K.line, color: K.fg }}>
                {v}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/* ── 2. Intake form ── */

const ELEMENTS: [IconT, string][] = [
  [User, 'Contact Name'],
  [Mail, 'Contact Email'],
  [Phone, 'Phone Number'],
  [Calendar, 'Date Of Birth'],
  [House, 'Address'],
  [Minus, 'Short Text'],
  [AlignLeft, 'MessageText'],
  [ChevronDown, 'Dropdown'],
  [Upload, 'Upload'],
  [Circle, 'Radio Group'],
  [SquareCheck, 'Checkbox'],
  [Hash, 'Number'],
];
const FIELDS: [string, string][] = [
  ['Business Name', 'Your business or brand name'],
  ['Current Website URL', 'https://yourwebsite.com (leave blank if none)'],
  ['Target Audience', 'Describe your ideal customer'],
  ['Design Style Preference', 'e.g. Minimal, Bold, Corporate, Playful'],
  ['Preferred Color Palette', ''],
];
const FILE_TYPES = ['Images (JPG, PNG, GIF, SVG)', 'Documents (DOC, DOCX)', 'PDFs', 'Videos (MP4)', 'Audio (MP3)', 'Files (CSV, TXT, Excel, ZIP)'];
const PITCH = 162;
const UP = 5; // the added Upload field

type InState = { added: boolean; open: boolean; name: string; focus: boolean; types: number[]; req: boolean; order: number[]; drag: boolean; scroll: number; toast: string | null; page: 'form' | 'orders'; menu: boolean; hot: string | null; dialog: boolean; hit: string | null };
const IN_START: InState = { added: false, open: false, name: 'Upload', focus: false, types: [], req: false, order: [0, 1, 2, 3, 4], drag: false, scroll: 0, toast: null, page: 'form', menu: false, hot: null, dialog: false, hit: null };

const Toggle = ({ on, t }: { on: boolean; t?: string }) => (
  <span data-t={t} className="flex h-5 w-9 shrink-0 items-center rounded-full px-1 transition-colors duration-200" style={{ background: on ? K.pri : K.soft }}>
    <span className="h-3 w-3 rounded-full transition-transform duration-200" style={{ background: K.bg, transform: on ? 'translateX(16px)' : undefined }} />
  </span>
);

function IntakePage({ st }: { st: InState }) {
  return (
    <>
      <At x={366} y={93} className="text-[20px] leading-7 font-semibold">
        Web Design Project Brief
      </At>
      <At x={366} y={125} className="text-[14px] leading-5" style={{ color: K.muted }}>
        Fill in the details below so we can understand your project and deliver the best results.
      </At>
      <At x={366} y={161} w={1152} h={66} className="flex items-center rounded-lg border px-4 text-[14px]" style={{ background: K.soft, borderColor: K.line }}>
        <Toggle on />
        <span className="ml-2 flex-1">Enable Intake Form</span>
        Show Form:
        <span className="ml-3 flex h-8 w-40 items-center justify-between rounded-md border bg-white px-3" style={{ borderColor: K.line }}>
          After Purchase
          <ChevronDown size={16} strokeWidth={1.75} style={{ color: K.muted }} />
        </span>
      </At>

      {/* Elements */}
      <At x={366} y={243} w={256} h={620} className="overflow-hidden rounded-xl" style={{ background: K.soft }}>
        <div className="mx-5 mt-5 h-10 text-[14px] leading-5">Click an element to add it to your form:</div>
        <div className="mx-5 mt-4 flex flex-col gap-2">
          {ELEMENTS.map(([I, l]) => (
            <div key={l} data-t={`el-${l}`} className="flex h-[46px] shrink-0 items-center gap-3 rounded-lg border px-4 text-[14px] font-medium transition-colors duration-200" style={{ background: K.bg, borderColor: st.hit === l ? K.pri : K.line }}>
              <I size={16} strokeWidth={1.75} style={{ color: K.muted }} />
              {l}
            </div>
          ))}
        </div>
      </At>

      {/* Form */}
      <At x={646} y={243} w={872} h={620} className="overflow-hidden rounded-xl border" style={{ borderColor: K.line }}>
        <div className="absolute inset-0" style={{ transform: `translateY(${-st.scroll}px)`, transition: `transform 600ms ${EASE}` }}>
          {[...FIELDS.keys(), ...(st.added ? [UP] : [])].map((id) => {
            const up = id === UP;
            const open = up && st.open;
            const drag = up && st.drag;
            return (
              <div
                key={id}
                className="absolute rounded-lg border"
                style={{
                  left: 24,
                  top: 24 + st.order.indexOf(id) * PITCH,
                  width: 818,
                  height: open ? undefined : 146,
                  zIndex: drag ? 2 : up ? 1 : 0,
                  borderColor: open ? K.pri : K.line,
                  background: K.bg,
                  boxShadow: drag ? '0 12px 24px rgba(0,0,0,.14)' : undefined,
                  transition: `top 650ms ${EASE}, box-shadow .2s`,
                  animation: up ? 'svc-fade .25s ease-out' : undefined,
                }}
              >
                <div className="rounded-t-lg pb-4" style={{ background: open ? K.pri10 : undefined }}>
                  <div className="flex h-9 items-end gap-3 px-4 text-[14px] leading-5 font-medium">
                    <span data-t={up ? 'grip' : undefined}>
                      <GripVertical size={16} strokeWidth={1.75} className="mb-0.5" style={{ color: K.muted }} />
                    </span>
                    <span data-t={up ? 'fname' : undefined}>
                      {up ? st.name : FIELDS[id][0]}
                      {up && <Caret on={st.focus} />}
                    </span>
                    {open && (
                      <span className="mb-0.5 ml-auto flex gap-4" style={{ color: K.muted }}>
                        <span data-t="fclose">
                          <X size={16} strokeWidth={1.75} />
                        </span>
                        <Copy size={16} strokeWidth={1.75} />
                        <Trash2 size={16} strokeWidth={1.75} />
                      </span>
                    )}
                  </div>
                  {up ? (
                    <div className="mt-4 mr-4 ml-11 flex h-[82px] flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed text-[12px]" style={{ borderColor: K.line, color: K.muted }}>
                      <Upload size={24} strokeWidth={1.75} />
                      Upload file
                    </div>
                  ) : (
                    <div className="mt-3 mr-4 ml-11 h-20 rounded-md border px-3 py-2 text-[14px] leading-5" style={{ borderColor: K.line, color: '#B4B0AA' }}>
                      {FIELDS[id][1]}
                    </div>
                  )}
                </div>
                {open && (
                  <div className="border-t px-4 pt-4 pb-4 text-[12px] leading-[18px]" style={{ borderColor: 'rgba(0,179,137,.3)', background: 'rgba(0,179,137,.05)', borderRadius: '0 0 7px 7px' }}>
                    <div className="mb-2 font-medium">Allowed File Types</div>
                    {FILE_TYPES.map((l, i) => {
                      const on = st.types.includes(i);
                      return (
                        <div key={l} className="mb-2 flex items-center gap-2">
                          <span data-t={`ft-${i}`} className="flex h-4 w-4 items-center justify-center rounded border" style={{ background: on ? K.pri : undefined, borderColor: on ? K.pri : K.line, color: K.onPri }}>
                            {on && <Check size={12} strokeWidth={2.5} />}
                          </span>
                          {l}
                        </div>
                      );
                    })}
                    {!st.types.length && (
                      <div className="mb-2" style={{ color: K.muted }}>
                        No file types selected. All types will be allowed.
                      </div>
                    )}
                    <div className="mt-4 mb-1 font-medium">Supported Text</div>
                    <div className="flex h-10 items-center rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: K.line, color: K.muted, boxShadow: INPUT_SHADOW }}>
                      Add helper text for this field
                    </div>
                    {['Required Field', 'Half Width (2 Column)', 'Enable Filter', 'Enable Condition'].map((l, i) => (
                      <div key={l} className="mt-4 flex h-5 items-center gap-2">
                        <Toggle on={!i && st.req} t={i ? undefined : 'freq'} />
                        {l}
                      </div>
                    ))}
                    <div className="mt-4 flex items-center gap-2 border-t pt-3" style={{ borderColor: K.line }}>
                      <Toggle on={false} />
                      Enable Skip Logic
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </At>
      <At x={366} y={887} w={67} h={40} className="flex items-center justify-center rounded-md border bg-white text-[14px] font-medium" style={{ borderColor: K.line }}>
        Back
      </At>
      <At t="fsave" x={1357} y={887} w={160} h={40} className="flex items-center justify-center rounded-md text-[14px] font-medium" style={{ background: K.pri, color: K.onPri }}>
        Save Changes
      </At>
    </>
  );
}

/** Add an Upload field → name it, pick file types, make it required → drag it up → save → answers on the order. */
export function ServiceIntakeScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState(IN_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<InState>) => setSt((v) => ({ ...v, ...o }));

  useScript(
    ref,
    async (s) => {
      const click = (id: string, travel = 550) => clickOn(s, ref.current, setCur, id, { travel });

      await s.wait(900);
      await click('el-Upload', 750);
      set({ hit: 'Upload' });
      await s.wait(200);
      set({ added: true, open: true, order: [0, 1, 2, 3, 4, UP], scroll: 24 + UP * PITCH, hit: null });
      await s.wait(1100);
      await click('fname');
      set({ focus: true, name: '' });
      await s.type((name) => set({ name }), 'Brand Assets', 60);
      await s.wait(250);
      set({ focus: false });
      await click('ft-0', 500);
      set({ types: [0] });
      await s.wait(250);
      await click('ft-2', 350);
      set({ types: [0, 2] });
      await s.wait(300);
      await click('freq', 500);
      set({ req: true });
      await s.wait(900);
      await click('fclose', 650);
      set({ open: false, scroll: 24 + 6 * PITCH + 8 - 618 });
      await s.wait(900);

      // Drag it two places up
      const g = at(ref.current, 'grip');
      setCur({ ...g, down: false, shown: true });
      await s.wait(700);
      setCur({ ...g, down: true, shown: true });
      set({ drag: true });
      await s.wait(300);
      setCur({ x: g.x, y: g.y - 2 * PITCH, down: true, shown: true });
      set({ order: [0, 1, 2, UP, 3, 4] });
      await s.wait(850);
      setCur({ x: g.x, y: g.y - 2 * PITCH, down: false, shown: true });
      set({ drag: false });
      await s.wait(600);
      await click('fsave', 700);
      set({ toast: 'Intake form saved successfully' });
      await s.wait(1900);

      // The answers come with the order
      set({ page: 'orders', toast: null });
      await s.wait(1000);
      await click('order-menu', 700);
      set({ menu: true });
      await s.wait(600);
      await click('menu-1', 450);
      set({ hot: 'menu-1' });
      await s.wait(200);
      set({ menu: false, hot: null, dialog: true });
      await s.wait(3200);
      setCur(CURSOR_HIDDEN);
      await s.wait(500);
    },
    {
      reset: () => {
        setSt(IN_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setSt({ ...IN_START, added: true, name: 'Brand Assets', order: [0, 1, 2, UP, 3, 4] }),
      loopDelay: 800,
    },
  );

  return (
    <div ref={ref}>
      <Stage cur={cur} toast={st.toast} crumbs={[st.page === 'form' ? 'Services' : 'Orders']} over={st.dialog && <Submissions />}>
        {st.page === 'form' ? <IntakePage st={st} /> : <OrdersPage orders={[ORDER, OLDER]} menu={st.menu} hot={st.hot} />}
      </Stage>
    </div>
  );
}

/* ── 3. Showcase ── */

type ShState = { x: Extra; scroll: number; press: string | null; toast: string | null; pub: boolean; pubScroll: number; faq: boolean; detail: boolean };
const SH_START: ShState = { x: {}, scroll: 0, press: null, toast: null, pub: false, pubScroll: 0, faq: false, detail: false };

function PortfolioDetails() {
  const w = WORKS[0];
  return (
    <div className="absolute rounded-xl p-6" style={{ left: 464, top: 224, width: 672, background: K.bg, animation: 'svc-pop .2s ease-out' }}>
      <X size={20} strokeWidth={1.75} className="absolute" style={{ right: 20, top: 20, color: K.muted }} />
      <div className="text-[18px] leading-7 font-semibold">Portfolio Details</div>
      <div className="mt-4 text-[20px] leading-7 font-semibold">{w.name}</div>
      <div className="relative mt-4 h-[280px] overflow-hidden rounded-xl">
        <Cover art={w.art} />
      </div>
      <div className="mt-4 text-[14px] leading-6" style={{ color: K.muted }}>
        {w.desc}
      </div>
    </div>
  );
}

/** Pick portfolios and open an FAQ → Save → the public page shows both → Copy Link. */
export function ServiceShowcaseScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState(SH_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<ShState>) => setSt((v) => ({ ...v, ...o }));
  const extra = (o: Partial<Extra>) => setSt((v) => ({ ...v, x: { ...v.x, ...o } }));

  useScript(
    ref,
    async (s) => {
      const click = (id: string, travel = 550) => clickOn(s, ref.current, setCur, id, { travel });
      const section = (id: string) => openSection(s, ref.current, setCur, id, (scroll) => set({ scroll }));
      const pubTo = async (id: string) => {
        const sec = ref.current?.querySelector<HTMLElement>(`[data-pub] [data-sec="${id}"]`);
        const col = sec?.parentElement;
        if (sec && col) set({ pubScroll: Math.min(col.offsetTop + sec.offsetTop - 60, col.offsetTop + col.offsetHeight - H) });
        await s.wait(SCROLL_MS + 200);
      };

      await s.wait(700);
      await section('portfolio');
      await click('port');
      extra({ portOpen: true });
      await s.wait(600);
      await click('port-0', 450);
      extra({ port: [0], dirty: true });
      await s.wait(350);
      await click('port-1', 350);
      extra({ port: [0, 1] });
      await s.wait(500);
      await click('port', 450);
      extra({ portOpen: false });
      await s.wait(1300);
      await section('faqs');
      await click('faq-2');
      extra({ faq: true });
      await s.wait(1500);
      await section('basics');
      await click('save');
      extra({ dirty: false });
      set({ toast: 'Service updated successfully' });
      await s.wait(1400);
      await click('public');
      set({ press: 'public' });
      await s.wait(200);
      set({ pub: true, toast: null, press: null });
      await s.wait(1400);
      await pubTo('compare');
      await s.wait(1100);
      await pubTo('portfolio');
      await s.wait(500);
      await click('see-0');
      set({ detail: true });
      await s.wait(2000);
      set({ detail: false });
      await s.wait(300);
      await click('pfaq-2');
      set({ faq: true });
      await s.wait(1700);
      set({ pubScroll: 0 });
      await s.wait(SCROLL_MS + 200);
      await click('copy');
      set({ toast: 'Link copied to clipboard!' });
      await s.wait(2300);
      setCur(CURSOR_HIDDEN);
      await s.wait(400);
    },
    {
      reset: () => {
        setSt(SH_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setSt({ ...SH_START, x: { port: [0, 1] }, pub: true }),
      loopDelay: 800,
    },
  );

  return (
    <div ref={ref}>
      <Stage cur={cur} toast={st.toast} over={st.detail && <PortfolioDetails />}>
        <ServicePage f={saved(WEB)} art="web" saved demo scroll={st.scroll} press={st.press} x={st.x} />
        {st.pub && (
          <div className="absolute inset-0 z-20">
            <PublicPage s={WEB} tab={0} scroll={st.pubScroll} port={st.x.port} faq={st.faq} />
          </div>
        )}
      </Stage>
    </div>
  );
}

/* ── 4. Checkout ── */

const CLIENT = { first: 'Emma', last: 'Davis', company: 'Davis Interiors', email: 'emma@davisinteriors.example' };
type CoState = { page: 'public' | 'checkout' | 'orders'; tab: number; v: typeof CLIENT; focus: string | null; pay: boolean; gw: boolean; busy: boolean; scroll: number; order: boolean };
const CO_START: CoState = { page: 'public', tab: 0, v: { first: '', last: '', company: '', email: '' }, focus: null, pay: false, gw: false, busy: false, scroll: 0, order: false };

const Flag = () => (
  <svg width="24" height="16" viewBox="0 0 24 16" className="rounded-[3px]">
    <rect width="24" height="16" fill="#fff" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect key={i} y={i * 2.46} width="24" height="1.23" fill="#B22234" />
    ))}
    <rect width="10.5" height="8.6" fill="#3C3B6E" />
  </svg>
);

function GatewayMark({ k }: { k: 'stripe' | 'mollie' }) {
  return (
    <span className="flex h-5 w-5 items-center justify-center rounded text-[13px] leading-none font-bold text-white" style={{ background: k === 'stripe' ? '#635BFF' : '#000' }}>
      {k === 'stripe' ? 'S' : 'm'}
    </span>
  );
}

function Checkout({ st }: { st: CoState }) {
  const p = WEB.pkgs[st.tab];
  const field = (l: string, k: keyof typeof CLIENT, ph: string, req = false) => (
    <div>
      <div className="mb-1.5 text-[12px] leading-[18px]" style={{ color: K.muted }}>
        {l} {req && <span style={{ color: K.danger }}>*</span>}
      </div>
      <div data-t={`co-${k}`} className="flex h-9 items-center rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: st.focus === k ? K.pri : K.line, color: st.v[k] ? K.fg : K.muted }}>
        {st.v[k] || (st.focus === k ? '' : ph)}
        <Caret on={st.focus === k} />
      </div>
    </div>
  );
  const pick = (l: string, v: ReactNode, set = false) => (
    <div>
      <div className="mb-1.5 text-[12px] leading-[18px]" style={{ color: K.muted }}>
        {l}
      </div>
      <div className="flex h-9 items-center gap-2 rounded-md border bg-white px-4 text-[14px] font-medium" style={{ borderColor: K.line, color: set ? K.fg : K.muted }}>
        {v}
        <ChevronsUpDown size={16} strokeWidth={1.75} className="ml-auto" style={{ color: K.muted }} />
      </div>
    </div>
  );
  const button = (l: string, t: string, primary: boolean, faded = false) => (
    <span data-t={t} className="flex h-10 items-center rounded-md border px-6 text-[14px] font-medium" style={{ borderColor: primary ? 'transparent' : K.line, background: primary ? K.pri : undefined, color: primary ? K.onPri : K.fg, opacity: faded ? 0.5 : 1 }}>
      {l}
    </span>
  );
  const row = (l: string, v: ReactNode, h = 45) => (
    <div className="flex items-center justify-between border-b text-[14px]" style={{ height: h, borderColor: K.line }}>
      <span style={{ color: K.muted }}>{l}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
  return (
    <div className="absolute inset-0 z-20 overflow-hidden" style={{ background: K.bg, animation: 'svc-fade .3s ease-out' }}>
      <div className="absolute inset-0" style={{ transform: `translateY(${-st.scroll}px)`, transition: `transform ${SCROLL_MS}ms ${EASE}` }}>
        <At x={312} y={32} w={643} className="rounded-xl border p-6" style={{ borderColor: K.line, boxShadow: INPUT_SHADOW }}>
          <div className="text-[14px] leading-5 font-medium">Hello there! Great choice — let&apos;s move forward and finalize your order.</div>
          <div className="mt-4 flex h-[114px] items-center gap-4 rounded-lg border px-4" style={{ background: K.soft, borderColor: K.line }}>
            <span className="relative h-20 w-20 overflow-hidden rounded-md">
              <Cover art="web" />
            </span>
            <span>
              <span className="block text-[14px] leading-5 font-medium">{WEB.name}</span>
              <span className="mt-1 block text-[12px] leading-[18px]" style={{ color: K.muted }}>
                {p.name} Plan
              </span>
            </span>
          </div>
          <div className="mt-6 border-t pt-6" style={{ borderColor: K.line }}>
            {st.pay ? (
              <>
                <div className="mb-6 text-[24px] leading-8 font-semibold">Choose Payment Gateway</div>
                {(['stripe', 'mollie'] as const).map((k) => {
                  const on = st.gw && k === 'stripe';
                  return (
                    <div key={k} data-t={`gw-${k}`} className="mb-3 flex h-[60px] items-center gap-3 rounded-lg border-2 px-4 transition-colors duration-200 last:mb-0" style={{ borderColor: on ? K.pri : K.line, background: on ? 'rgba(0,179,137,.05)' : undefined }}>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border-2" style={{ borderColor: on ? K.pri : K.line }}>
                        {on && <span className="h-3 w-3 rounded-full" style={{ background: K.pri }} />}
                      </span>
                      <span className="flex-1 text-[16px] font-medium" style={{ color: K.muted }}>
                        Pay with {k === 'stripe' ? 'Stripe' : 'Mollie'} Payment
                      </span>
                      <span className="mr-2">
                        <GatewayMark k={k} />
                      </span>
                    </div>
                  );
                })}
              </>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="text-[14px] leading-5 font-medium">Client Information</div>
                <div className="grid grid-cols-2 gap-4">
                  {field('First Name', 'first', 'First name', true)}
                  {field('Last Name', 'last', 'Last name', true)}
                </div>
                {field('Company', 'company', 'Enter company name')}
                {field('Email', 'email', 'Enter email', true)}
                <div>
                  <div className="mb-1.5 text-[12px] leading-[18px]" style={{ color: K.muted }}>
                    Phone No
                  </div>
                  <div className="flex h-10 items-center rounded-lg border bg-white" style={{ borderColor: K.line }}>
                    <span className="flex h-full w-[61px] items-center gap-1 border-r pl-3" style={{ borderColor: K.line }}>
                      <Flag />
                      <ChevronsUpDown size={16} strokeWidth={1.75} />
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {pick(
                    'Country',
                    <>
                      <Flag />
                      United States
                    </>,
                    true,
                  )}
                  {pick('State', 'Select')}
                  {pick('City', 'Select')}
                  <div>
                    <div className="mb-1.5 text-[12px] leading-[18px]" style={{ color: K.muted }}>
                      ZIP Code
                    </div>
                    <div className="flex h-9 items-center rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
                      Enter zip code
                    </div>
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-[14px] leading-5 font-medium">Street Address</div>
                  <div className="flex h-10 items-center rounded-md border bg-white px-3 text-[14px]" style={{ borderColor: K.line, color: K.muted }}>
                    Enter address
                  </div>
                  <div className="mt-2 text-[12px] leading-[18px]" style={{ color: K.muted }}>
                    Street address, Apartment, building, Floor, Etc
                  </div>
                </div>
                <div className="mt-2 text-[14px] leading-5" style={{ color: K.muted }}>
                  Do you have account? <span style={{ color: K.pri }}>Sign In</span>
                </div>
              </div>
            )}
          </div>
          <div className="mt-6 flex justify-between pt-6">
            {st.pay ? button('Back', 'co-back', false) : button('Cancel', 'co-back', false)}
            {st.pay ? button(st.busy ? 'Processing...' : 'Confirm To Pay', 'co-pay', true, !st.gw || st.busy) : button('Continue', 'co-next', true)}
          </div>
        </At>

        <At x={978} y={32} w={309} h={369} className="rounded-xl p-6" style={{ background: K.soft }}>
          <div className="mb-4 text-[14px] leading-5 font-medium">Order Summary</div>
          {row('Service Type', 'One-Time')}
          {row(
            'Quantity',
            <span className="flex h-[34px] items-center rounded-md border" style={{ background: K.bg, borderColor: K.line }}>
              <Minus size={14} strokeWidth={1.75} className="mx-2" style={{ color: '#B4B0AA' }} />
              <span className="flex h-full w-10 items-center justify-center border-x" style={{ borderColor: K.line }}>
                1
              </span>
              <Plus size={14} strokeWidth={1.75} className="mx-2" style={{ color: K.muted }} />
            </span>,
            59,
          )}
          {row(`${p.name} × 1`, usd(p.price))}
          <div className="h-[87px] border-b pt-3" style={{ borderColor: K.line }}>
            <div className="text-[12px] leading-[18px]" style={{ color: K.muted }}>
              Have a coupon?
            </div>
            <div className="mt-2 flex gap-2">
              <span className="flex h-9 w-[194px] items-center rounded-md border bg-white px-3 font-mono text-[13px]" style={{ borderColor: K.line, color: '#A29E98' }}>
                Enter coupon code
              </span>
              <span className="flex h-9 w-[63px] shrink-0 items-center justify-center rounded-md text-[14px] font-medium" style={{ background: K.pri, color: K.onPri, opacity: 0.5 }}>
                Apply
              </span>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t pt-3 text-[14px] font-medium" style={{ borderColor: K.line }}>
            Total Amount:
            <span className="text-[16px] leading-6 font-bold">{usd(p.price)}</span>
          </div>
        </At>
      </div>
    </div>
  );
}

/** Purchase Order → client details → Stripe → Confirm To Pay → the paid order is in the Orders tab. */
export function ServiceCheckoutScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState(CO_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<CoState>) => setSt((v) => ({ ...v, ...o }));

  useScript(
    ref,
    async (s) => {
      const click = (id: string, travel = 550) => clickOn(s, ref.current, setCur, id, { travel });
      await s.wait(900);
      await click('pub-1', 700);
      set({ tab: 1 });
      await s.wait(900);
      await click('purchase', 600);
      await s.wait(150);
      set({ page: 'checkout' });
      await s.wait(900);
      for (const k of ['first', 'last', 'company', 'email'] as const) {
        await click(`co-${k}`, 380);
        set({ focus: k });
        await s.type((v) => setSt((o) => ({ ...o, v: { ...o.v, [k]: v } })), CLIENT[k], k === 'email' ? 35 : 55);
        await s.wait(120);
      }
      set({ focus: null, scroll: 79 });
      await s.wait(SCROLL_MS + 300);
      await click('co-next', 650);
      await s.wait(150);
      set({ pay: true, scroll: 0 });
      await s.wait(1100);
      await click('gw-stripe', 650);
      set({ gw: true });
      await s.wait(800);
      await click('co-pay', 600);
      set({ busy: true });
      await s.wait(1500);
      set({ page: 'orders' });
      setCur(CURSOR_HIDDEN);
      await s.wait(900);
      set({ order: true });
      await s.wait(3000);
    },
    {
      reset: () => {
        setSt(CO_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setSt({ ...CO_START, page: 'checkout', tab: 1, v: CLIENT, pay: true, gw: true }),
      loopDelay: 800,
    },
  );

  return (
    <div ref={ref}>
      <Stage cur={cur} bare={st.page !== 'orders'} crumbs={['Orders']}>
        {st.page === 'public' && <PublicPage s={WEB} tab={st.tab} />}
        {st.page === 'checkout' && <Checkout st={st} />}
        {st.page === 'orders' && <OrdersPage orders={st.order ? [ORDER, OLDER] : [OLDER]} fresh />}
      </Stage>
    </div>
  );
}

/* ── 5. Automated onboarding ── */

type Inv = { no: string; client: string; due: string; amount: string };
const INVOICES: Inv[] = [
  { no: 'Inv-Dec-2026-1002', client: 'Emma Davis', due: '14 Dec 2026', amount: '$599.00' },
  { no: 'Inv-Dec-2026-1001', client: 'Liam Carter', due: '08 Dec 2026', amount: '$299.00' },
];

function InvoicesPage() {
  const tool = (x: number, w: number, children: ReactNode, muted = false) => (
    <At x={x} y={185} w={w} h={32} className="flex items-center justify-center gap-1.5 rounded-[7px] border bg-white text-[13px] whitespace-nowrap" style={{ borderColor: K.line, color: muted ? K.muted : K.fg }}>
      {children}
    </At>
  );
  const ic = { size: 16, strokeWidth: 1.75, style: { color: K.muted } };
  return (
    <>
      <At x={308} y={93} className="text-[24px] leading-8 font-semibold">
        Invoices
      </At>
      <At x={308} y={137} w={1268} h={38} className="border-b text-[13px]" style={{ borderColor: K.line }}>
        <span className="absolute flex h-[38px] items-center border-b-2 font-medium" style={{ borderColor: K.pri }}>
          All Invoices
        </span>
        <span className="absolute flex h-[36px] items-center" style={{ left: 86, color: K.muted }}>
          Recurring
        </span>
      </At>
      <At x={308} y={185} w={236} h={32} className="flex items-center gap-2 rounded-[7px] border px-2 text-[13px]" style={{ borderColor: K.line, color: K.muted }}>
        <Search size={14} strokeWidth={1.75} />
        Search invoices
      </At>
      {tool(
        783,
        93,
        <>
          <Filter {...ic} size={14} />
          Filter
          <ChevronDown {...ic} size={14} />
        </>,
      )}
      {tool(
        884,
        123,
        <>
          Sort By Date
          <ChevronDown {...ic} />
        </>,
        true,
      )}
      {tool(
        1015,
        80,
        <>
          <LayoutList {...ic} />
          Fields
        </>,
      )}
      {tool(
        1103,
        140,
        <>
          <Settings {...ic} />
          Invoice settings
        </>,
      )}
      {tool(
        1252,
        182,
        <>
          <FileInput {...ic} style={{ color: K.fg, marginRight: 8 }} />
          Import billable hours
        </>,
      )}
      <At x={1441} y={185}>
        <Btn kind="primary" w={134}>
          <Plus size={15} strokeWidth={2} />
          Create invoice
        </Btn>
      </At>
      <At x={308} y={231} w={1268} h={36} className="border-b" style={{ borderColor: K.line }} />
      <Box x={320} y={238} />
      {(
        [
          ['Invoice No', 364],
          ['Contact Name', 727],
          ['Due Date', 972],
          ['Amount', 1140],
          ['Status', 1281],
          ['Actions', 1514],
        ] as [string, number][]
      ).map(([l, x]) => (
        <Th key={l} x={x} y={241}>
          {l}
        </Th>
      ))}
      {INVOICES.map((v, i) => {
        const y = 267 + i * 53;
        return (
          <div key={v.no} className="text-[13px]">
            <At x={308} y={y} w={1268} h={53} className="border-b" style={{ borderColor: K.line }} />
            <Box x={320} y={y + 16} />
            <At x={364} y={y + 6} className="flex items-center gap-3 leading-5 font-medium whitespace-nowrap">
              {v.no}
              <SquareArrowOutUpRight size={14} strokeWidth={1.75} style={{ color: K.pri }} />
            </At>
            <At x={364} y={y + 28} className="text-[12px] leading-[18px]" style={{ color: K.muted }}>
              {WEB.name}
            </At>
            <At x={711} y={y + 14} className="flex items-center gap-2 text-[14px] whitespace-nowrap">
              <span className="flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-medium" style={{ background: '#DCFCE7', color: '#374151' }}>
                {v.client[0]}
              </span>
              {v.client}
            </At>
            <At x={956} y={y + 16} className="leading-5" style={{ color: K.muted }}>
              {v.due}
            </At>
            <At x={1124} y={y + 16} className="leading-5">
              {v.amount}
            </At>
            <At x={1265} y={y + 15} className="flex">
              <Chip bg={K.okBg} color={K.ok} drop>
                Paid
              </Chip>
            </At>
            <At x={1542} y={y + 18}>
              <Ellipsis size={16} strokeWidth={1.75} style={{ color: K.muted }} />
            </At>
          </div>
        );
      })}
      <Pager y={267 + INVOICES.length * 53} n={INVOICES.length} />
    </>
  );
}

type OnState = { x: Extra; page: 'service' | 'orders' | 'invoices'; scroll: number; toast: string | null; order: boolean; docs: boolean };
const ON_START: OnState = { x: { project: false, invoice: false }, page: 'service', scroll: 0, toast: null, order: false, docs: false };

/** Switch on auto project and invoice → Save → an order comes in with its project → its invoice is there, paid. */
export function ServiceOnboardingScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState(ON_START);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const set = (o: Partial<OnState>) => setSt((v) => ({ ...v, ...o }));

  useScript(
    ref,
    async (s) => {
      const click = (id: string, travel = 550) => clickOn(s, ref.current, setCur, id, { travel });
      const section = (id: string) => openSection(s, ref.current, setCur, id, (scroll) => set({ scroll }));
      await s.wait(700);
      await section('delivery');
      await s.wait(400);
      await click('sw-project', 700);
      set({ x: { project: true, invoice: false, dirty: true } });
      await s.wait(700);
      await click('sw-invoice', 450);
      set({ x: { project: true, invoice: true, dirty: true } });
      await s.wait(1200);
      await section('basics');
      await click('save');
      set({ x: { project: true, invoice: true }, toast: 'Service updated successfully' });
      await s.wait(1900);

      // A client orders
      set({ page: 'orders', toast: null });
      await s.wait(1000);
      set({ order: true });
      await s.wait(1100);
      const p = at(ref.current, 'order-project');
      setCur({ ...p, down: false, shown: true });
      await s.wait(2000);
      await click('side-docs', 800);
      set({ docs: true });
      await s.wait(600);
      await click('side-Invoices', 450);
      set({ page: 'invoices' });
      await s.wait(3000);
      setCur(CURSOR_HIDDEN);
      await s.wait(500);
    },
    {
      reset: () => {
        setSt(ON_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setSt({ ...ON_START, page: 'orders', order: true }),
      loopDelay: 800,
    },
  );

  return (
    <div ref={ref}>
      <Stage cur={cur} toast={st.toast} docs={st.docs} active={st.page === 'invoices' ? 'Invoices' : undefined} crumbs={[{ service: 'Services', orders: 'Orders', invoices: 'Invoices' }[st.page]]}>
        {st.page === 'service' && <ServicePage f={saved(WEB)} art="web" saved demo scroll={st.scroll} press={null} x={st.x} />}
        {st.page === 'orders' && <OrdersPage orders={st.order ? [ORDER, OLDER] : [OLDER]} fresh />}
        {st.page === 'invoices' && <InvoicesPage />}
      </Stage>
    </div>
  );
}
