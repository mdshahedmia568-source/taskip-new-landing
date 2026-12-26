'use client';

import { useRef, useState } from 'react';
import { CURSOR_HIDDEN, at, clickOn, useScript } from '../../(homepage)/_mockups/kit';
import { Stage } from './PortalAppParts';
import { useCur, type Click } from './ProjectStepScreens';
import { FormList, type FormRow } from './FormAppScreens';
import {
  ColorPicker,
  CustomizePage,
  ENTRIES,
  FormBuilder,
  FormMenu,
  LOOK,
  LOOK_END,
  StatusMenu,
  SubmissionPage,
  Submissions,
  flow,
  type Build,
  type Field,
  type Kind,
  type Look,
} from './FormStepParts';

/*
 * The five "How Forms works in Taskip" steps: build a form, every field type, all forms in one
 * list, the submissions, and sharing and branding. Same screens as the live app; names and
 * answers are samples.
 */

const ROWS: FormRow[] = [
  ['Client Project Brief', 4, '24-Dec-2026, 05:19:32'],
  ['New Client Intake', 24, '18-Dec-2026, 10:24:16'],
  ['Website Project Brief', 17, '09-Dec-2026, 03:41:52'],
  ['Customer Feedback', 32, '27-Nov-2026, 11:08:30'],
  ['Job Application', 8, '05-Nov-2026, 05:34:07'],
  ['Discovery Call Request', 13, '21-Oct-2026, 09:15:44'],
];

/* ── 1. Drag-and-drop building ── */

const TYPE: Field = { k: 'Dropdown', label: 'Project Type' };
const S1_START: Build & { toast?: string | null } = { fields: [{ k: 'Name' }, { k: 'Email' }, TYPE] };
const S1_END: Build & { toast?: string | null } = { fields: [{ k: 'Name' }, { k: 'Email' }, { k: 'Phone', optional: true }, TYPE] };

export function FormBuildScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(S1_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<typeof S1_END>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(900);
      // Click a field to add it.
      await click('el-Phone');
      set({ hot: 'Phone', fields: [...S1_START.fields, { k: 'Phone' }] });
      await k.wait(900);
      // Drag it above Project Type.
      const a = at(ref.current, 'hold-Phone');
      const b = at(ref.current, 'hold-Dropdown');
      setCur({ ...a, down: false, shown: true });
      await k.wait(750);
      setCur({ ...a, down: true, shown: true });
      set({ hot: null, held: 'Phone' });
      await k.wait(250);
      setCur({ ...b, down: true, shown: true });
      await k.wait(420);
      set({ fields: [{ k: 'Name' }, { k: 'Email' }, { k: 'Phone' }, TYPE] });
      await k.wait(500);
      setCur({ ...b, down: false, shown: true });
      set({ held: null });
      await k.wait(700);
      // Make it optional.
      setCur({ ...at(ref.current, 'box-Phone', -60, -20), down: false, shown: true });
      await k.wait(600);
      set({ tools: 'Phone' });
      await k.wait(350);
      await click('gear', { travel: 450 });
      set({ set: { required: true } });
      await k.wait(900);
      await click('required', { travel: 700 });
      set({ tools: null, set: { required: false } });
      await k.wait(700);
      await click('f-submit', { travel: 600 });
      set({ set: null, fields: S1_END.fields, toast: 'Settings Changed' });
      await k.wait(1500);
      // Check it on a phone.
      await click('device', { travel: 750 });
      set({ menu: 'open', toast: null });
      await k.wait(500);
      setCur({ ...at(ref.current, 'd-Mobile'), down: false, shown: true });
      await k.wait(450);
      set({ menu: 'Mobile' });
      await k.wait(250);
      await click('d-Mobile', { travel: 50 });
      set({ menu: null, device: 'Mobile' });
      await k.wait(2000);
      await click('save', { travel: 600 });
      set({ toast: 'Form fields save successfully' });
      await k.wait(1800);
    },
    {
      reset: () => {
        setS(S1_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S1_END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Forms']} toast={s.toast} cur={cur}>
        <FormBuilder b={s} />
      </Stage>
    </div>
  );
}

/* ── 2. Every field type ── */

const GROUPS: Kind[][] = [
  ['Name', 'Email', 'Phone', 'Address'],
  ['Radio Group', 'Checkbox', 'Checkbox Multiple', 'Dropdown'],
  ['Single Line Text', 'Multiple Line Text', 'Number', 'Date Picker', 'File Upload'],
  ['Recaptcha'],
];
const S2_START: Build = { fields: [] };
const S2_END: Build = { fields: GROUPS[0].slice(0, 3).concat('Dropdown', 'File Upload').map((k) => ({ k })) };

export function FormFieldsScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(S2_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<Build>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(900);
      const fields: Field[] = [];
      for (const group of GROUPS) {
        for (const f of group) {
          await click(`el-${f}`, { travel: 520 });
          fields.push({ k: f });
          // The canvas follows the last field.
          set({ hot: f, fields: [...fields], scroll: fields.length > 3 ? Math.max(0, flow(fields).h - 762) : 0 });
          await k.wait(380);
        }
        await k.wait(1100);
      }
      setCur({ x: 1080, y: 860, down: false, shown: true });
      set({ hot: null });
      await k.wait(1200);
      set({ scroll: 0 });
      await k.wait(1800);
    },
    {
      reset: () => {
        setS({ ...S2_START, hot: null, scroll: 0 });
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S2_END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Forms']} cur={cur}>
        <FormBuilder b={s} />
      </Stage>
    </div>
  );
}

/* ── 3. Every form in one list ── */

type S3 = { q: string; typing: boolean; status: boolean; menu: boolean; hot: string | null; toast: string | null };
const S3_START: S3 = { q: '', typing: false, status: false, menu: false, hot: null, toast: null };

export function FormListScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<S3>(S3_START);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S3>) => setS((o) => ({ ...o, ...p }));
  const rows = ROWS.filter(([n]) => n.toLowerCase().includes(s.q.toLowerCase()));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      const hover = async (id: string) => {
        setCur({ ...at(ref.current, `m-${id}`), down: false, shown: true });
        await k.wait(420);
        set({ hot: id });
        await k.wait(330);
      };
      await k.wait(1300);
      // Published or not, on every row.
      await click('status-0');
      set({ status: true });
      await k.wait(1500);
      await click('st-Publish', { travel: 450 });
      set({ status: false });
      await k.wait(700);
      // Find a form.
      await click('search', { travel: 800, dx: -50 });
      set({ typing: true });
      await k.type((q) => set({ q }), 'brief', 110);
      await k.wait(1100);
      set({ typing: false });
      // Edit, share or duplicate it from its menu.
      await click('more-0', { travel: 850 });
      set({ menu: true });
      await k.wait(600);
      for (const id of ['Editor', 'Preview', 'Copy Url']) await hover(id);
      await click('m-Copy Url', { travel: 50 });
      set({ menu: false, hot: null, toast: 'Form Url Copied' });
      await k.wait(1900);
      set({ toast: null });
      await click('more-0', { travel: 350 });
      set({ menu: true });
      await k.wait(500);
      await hover('Duplicate');
      await click('m-Duplicate', { travel: 50 });
      set({ menu: false, hot: null, toast: 'Form Duplicate Successfully' });
      await k.wait(1900);
    },
    {
      reset: () => {
        setS(S3_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S3_START),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Forms']} toast={s.toast} cur={cur}>
        <FormList rows={rows} q={s.q} typing={s.typing} />
        {s.status && <StatusMenu />}
        {s.menu && <FormMenu hot={s.hot} />}
      </Stage>
    </div>
  );
}

/* ── 4. Submissions ── */

type S4 = { page: 'list' | 'table' | 'entry'; menu: boolean; hot: string | null };
const S4_START: S4 = { page: 'list', menu: false, hot: null };
const S4_END: S4 = { ...S4_START, page: 'table' };

export function FormSubmissionsScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<S4>(S4_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S4>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(1000);
      await click('more-0');
      set({ menu: true });
      await k.wait(500);
      setCur({ ...at(ref.current, 'm-Submissions'), down: false, shown: true });
      await k.wait(500);
      set({ hot: 'Submissions' });
      await k.wait(300);
      await click('m-Submissions', { travel: 50 });
      set({ page: 'table', menu: false, hot: null });
      await k.wait(2000);
      // One response: every answer, the file, and where it came from.
      await click('view-0', { travel: 800 });
      set({ page: 'entry' });
      await k.wait(1500);
      for (const id of ['d-Email', 'd-Project Type', 'd-Brand Files']) {
        setCur({ ...at(ref.current, id, -270, 14), down: false, shown: true });
        await k.wait(1100);
      }
      await k.wait(500);
      await click('back', { travel: 750 });
      set({ page: 'table' });
      await k.wait(1000);
      // The whole set.
      await click('csv', { travel: 850 });
      await k.wait(1900);
    },
    {
      reset: () => {
        setS(S4_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S4_END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Forms']} cur={cur}>
        {s.page === 'list' && <FormList rows={ROWS} />}
        {s.page === 'table' && <Submissions />}
        {s.page === 'entry' && <SubmissionPage e={ENTRIES[0]} />}
        {s.menu && <FormMenu hot={s.hot} />}
      </Stage>
    </div>
  );
}

/* ── 5. Share and brand ── */

const MESSAGE = 'Thanks! We will reply with next steps within one business day.';
const TEAM = 'team@brightline.example';
const INDIGO = '#4F46E5';
const LILAC = '#E0E7FF';
type S5 = { page: 'list' | 'look'; menu: boolean; hot: string | null; look: Look; pick: 'btn' | 'bg' | null; hex: string; toast: string | null };
const S5_START: S5 = { page: 'list', menu: false, hot: null, look: LOOK, pick: null, hex: '', toast: null };
const S5_END: S5 = { ...S5_START, page: 'look', look: { ...LOOK, message: MESSAGE, to: [TEAM], btn: INDIGO, bg: LILAC } };

export function FormShareScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<S5>(S5_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S5>) => setS((o) => ({ ...o, ...p }));
  const look = (p: Partial<Look>) => setS((o) => ({ ...o, look: { ...o.look, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      const choose = async (id: string, travel = 700) => {
        await click('more-0', { travel });
        set({ menu: true, toast: null });
        await k.wait(450);
        setCur({ ...at(ref.current, `m-${id}`), down: false, shown: true });
        await k.wait(500);
        set({ hot: id });
        await k.wait(250);
        await click(`m-${id}`, { travel: 50 });
        set({ menu: false, hot: null });
      };
      const paint = async (key: 'btn' | 'bg', color: string) => {
        await click(`c-${key}`, { travel: 700 });
        set({ pick: key, hex: LOOK[key].slice(1) });
        await k.wait(700);
        await click('hex', { travel: 500 });
        await k.type((hex) => set({ hex }), color.slice(1), 100);
        look({ [key]: color });
        await k.wait(1300);
        await click('blank', { travel: 550 });
        set({ pick: null });
        await k.wait(400);
      };
      await k.wait(900);
      // A link, or the code for your own site.
      await choose('Copy Url');
      set({ toast: 'Form Url Copied' });
      await k.wait(1500);
      await choose('Embed Code', 400);
      set({ toast: 'Embed Code Copied' });
      await k.wait(1500);
      await choose('Customize', 400);
      set({ page: 'look' });
      await k.wait(1300);
      // What clients read after they submit, and who hears about it.
      await click('message', { travel: 700 });
      look({ focus: 'message', message: '' });
      await k.type((message) => look({ message }), MESSAGE, 28);
      await click('to', { travel: 500 });
      look({ focus: 'to' });
      await k.type((draft) => look({ draft }), TEAM, 40);
      await k.wait(250);
      look({ to: [TEAM], draft: '' });
      await k.wait(700);
      // Brand colours.
      look({ focus: null, scroll: LOOK_END });
      await k.wait(1000);
      await paint('btn', INDIGO);
      await paint('bg', LILAC);
      await click('save', { travel: 650 });
      await k.wait(900);
      look({ scroll: 0 });
      await k.wait(1900);
    },
    {
      reset: () => {
        setS(S5_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S5_END),
      loopDelay: 700,
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Forms']} toast={s.toast} cur={cur}>
        {s.page === 'list' ? <FormList rows={ROWS} /> : <CustomizePage v={s.look} />}
        {s.menu && <FormMenu hot={s.hot} />}
        {s.pick && <ColorPicker y={s.pick === 'btn' ? 646 : 575} c={s.look[s.pick]} hex={s.hex} />}
        <span data-t="blank" className="absolute" style={{ left: 1200, top: 620, width: 2, height: 2 }} />
      </Stage>
    </div>
  );
}
