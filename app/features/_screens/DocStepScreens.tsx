'use client';

import { useRef, useState } from 'react';
import { CURSOR_HIDDEN, at, clickOn, useScript, type Script } from '../../(homepage)/_mockups/kit';
import { Stage } from './PortalAppParts';
import { useCur, type Click } from './ProjectStepScreens';
import { DocList, type DocRow } from './DocAppScreens';
import {
  AGREEMENT,
  Activities,
  CREATE,
  CreateSignable,
  DocMenu,
  DraftMenu,
  EMMA,
  FilterPanel,
  FinishDialog,
  GREEN,
  ME,
  ManageSigners,
  PICKED,
  PublicDoc,
  RowMenu,
  SPOT,
  SendDialog,
  SignEditor,
  SignaturePad,
  SignatureSettings,
  TextEditor,
  VIOLET,
  spot,
  type Create,
  type Drag,
  type Event,
  type Field,
  type Pad,
  type Signed,
  type Signer,
} from './DocSignParts';

/*
 * The five "How Documents works in Taskip" steps: prepare a PDF for signing, sign and certify it,
 * start from a template, sign as a client, and track every document. Same screens as the live app.
 */

const ROWS: DocRow[] = [
  { n: AGREEMENT, tag: 'Sign by Others', exp: 'Jan 08, 2027' },
  { n: 'Contract: SEO Retainer Agreement', tag: 'Self Signed', exp: 'Jan 05, 2027' },
  { n: 'Website Redesign Proposal', tag: 'Proposal' },
  { n: 'Brand Identity Agreement', tag: 'Sign by Others', exp: 'Dec 31, 2026' },
  { n: 'Content Marketing Proposal', tag: 'Proposal' },
  { n: 'Contract: Mobile App Agreement', tag: 'Sign by Others', exp: 'Jan 15, 2027' },
];
const CREATED = ROWS.slice(1);
const PREFILL: Signer = { ...ME, badge: 'Prefill by me' };
const EMMA_FIELDS: Field[] = [spot('Signature', VIOLET), spot('Date', VIOLET), spot('Checkbox', VIOLET)];
const MY_FIELDS: Field[] = [spot('Signature', GREEN), spot('Date', GREEN, '2026-12-24'), spot('Checkbox', GREEN, '✓ Checkbox')];
const MY_SIGNED = [spot('Signature', GREEN, ME.n), ...MY_FIELDS.slice(1)];

/** From "Create Document" to step 2, the same way for an uploaded file and a template. */
async function chooseSignature(k: Script, click: Click, create: (p: Partial<Create>) => void) {
  await click('create');
  create({});
  await k.wait(900);
  await click('k-Document', { hold: 120 });
  create({ kind: true });
  await k.wait(700);
  await click('k-Send for Signature', { hold: 120, travel: 500 });
  create({ sign: true });
  await k.wait(700);
  await click('k-Send to Others', { hold: 120, travel: 550 });
  create({ who: true });
  await k.wait(400);
  create({ step: 2 });
  await k.wait(1000);
}

/* ── 1. Get documents signed ── */

type S1 = { page: 'list' | 'doc'; create: Create | null; signers: Signer[]; sel: number; manage: boolean; menu: boolean; focus: 'e' | 'n' | null; fields: Field[]; drag: Drag | null; toast: string | null };
const S1_START: S1 = { page: 'list', create: null, signers: [PREFILL], sel: 0, manage: false, menu: false, focus: null, fields: [], drag: null, toast: null };
const S1_END: S1 = { ...S1_START, page: 'doc', signers: [ME, EMMA], sel: 1, fields: EMMA_FIELDS };

export function DocSignScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<S1>(S1_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S1>) => setS((o) => ({ ...o, ...p }));
  const create = (p: Partial<Create>) => setS((o) => ({ ...o, create: { ...(o.create ?? CREATE), ...p } }));
  const emma = (p: Partial<Signer>) => setS((o) => ({ ...o, signers: [ME, { ...o.signers[1], ...p }] }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      /** Drags a field from the panel onto its line on the page. */
      const place = async (kind: keyof typeof SPOT) => {
        const a = at(ref.current, `chip-${kind}`);
        const to = { x: 346 + SPOT[kind].x + 4, y: 150 + SPOT[kind].y + 4 };
        setCur({ ...a, down: false, shown: true });
        await k.wait(650);
        setCur({ ...a, down: true, shown: true });
        set({ drag: { kind, x: a.x - 64, y: a.y - 22 } });
        await k.wait(180);
        setCur({ ...to, down: true, shown: true });
        set({ drag: { kind, x: to.x - 64, y: to.y - 22 } });
        await k.wait(780);
        setCur({ ...to, down: false, shown: true });
        setS((o) => ({ ...o, drag: null, fields: [...o.fields, spot(kind, VIOLET)] }));
        await k.wait(450);
      };
      await k.wait(900);
      await chooseSignature(k, click, create);
      // Upload the PDF.
      await click('browse', { travel: 550 });
      create({ busy: true });
      await k.wait(1000);
      create({ step: 3, busy: false, name: AGREEMENT });
      set({ toast: 'File uploaded successfully' });
      await k.wait(1300);
      await click('submit', { travel: 600 });
      create({ busy: true });
      await k.wait(800);
      set({ page: 'doc', create: null, toast: null });
      await k.wait(1500);
      // Add the client as a signer.
      await click('manage');
      set({ manage: true });
      await k.wait(800);
      await click('add', { travel: 600 });
      set({ menu: true });
      await k.wait(650);
      await click('add-Outside Participant', { travel: 450 });
      set({ menu: false, signers: [ME, { ...EMMA, n: '', e: '' }] });
      await k.wait(700);
      await click('in-e', { travel: 500 });
      set({ focus: 'e' });
      await k.type((e) => emma({ e }), EMMA.e, 38);
      await click('in-n', { travel: 450 });
      set({ focus: 'n' });
      await k.type((n) => emma({ n }), EMMA.n, 55);
      set({ focus: null });
      await k.wait(400);
      await click('close', { travel: 550 });
      set({ manage: false });
      await k.wait(700);
      // Her fields take her colour.
      await click('signer-1', { travel: 600 });
      set({ sel: 1 });
      await k.wait(900);
      await place('Signature');
      await place('Date');
      await place('Checkbox');
      setCur({ x: 1100, y: 760, down: false, shown: true });
      await k.wait(2600);
    },
    {
      reset: () => {
        setS(S1_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S1_END),
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Documents']} toast={s.toast} cur={cur}>
        {s.page === 'list' ? <DocList rows={CREATED} /> : <SignEditor main={s.signers.length > 1 ? 'Save & Send' : 'Prefill & Send'} signers={s.signers} sel={s.sel} fields={s.fields} drag={s.drag} />}
        {s.create && <CreateSignable f={s.create} />}
        {s.manage && <ManageSigners signers={s.signers} menu={s.menu} focus={s.focus} />}
      </Stage>
    </div>
  );
}

/* ── 2. Legally binding ── */

const MY_LOG: Event[] = [
  { at: '07:18 PM', type: 'done' },
  { at: '07:18 PM', type: 'signed', who: ME, ip: '203.0.113.24' },
  { at: '07:13 PM', type: 'created' },
];
type S2 = { fields: Field[]; hot: boolean; pad: Pad | null; ask: boolean; busy: boolean; done: boolean; log: boolean; menu: boolean; over?: string; toast: string | null };
const S2_START: S2 = { fields: MY_FIELDS, hot: false, pad: null, ask: false, busy: false, done: false, log: false, menu: false, toast: null };
const S2_END: S2 = { ...S2_START, fields: MY_SIGNED, done: true, log: true };

export function DocLegalScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<S2>(S2_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S2>) => setS((o) => ({ ...o, ...p }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(1100);
      // Sign.
      await click('f-Signature');
      set({ hot: true });
      await k.wait(800);
      await click('addsign', { travel: 500 });
      set({ hot: false, pad: { tab: 'Type', name: ME.n, drawn: false } });
      await k.wait(1500);
      await click('confirm');
      set({ pad: null, fields: MY_SIGNED, toast: 'Signature created successfully!' });
      await k.wait(1800);
      // Finish: the signed copy and the certificate.
      await click('main', { travel: 750 });
      set({ ask: true, toast: null });
      await k.wait(2200);
      await click('yes', { travel: 600 });
      set({ busy: true });
      await k.wait(1000);
      set({ ask: false, busy: false, done: true, toast: 'Document completed successfully' });
      await k.wait(2200);
      // The log: time, signer and IP address.
      await click('main', { travel: 750 });
      set({ log: true, toast: null });
      await k.wait(900);
      setCur({ ...at(ref.current, 'ev-1', 60, 14), down: false, shown: true });
      await k.wait(2800);
      await click('close', { travel: 600 });
      set({ log: false });
      await k.wait(600);
      await click('dots', { travel: 700 });
      set({ menu: true });
      await k.wait(700);
      setCur({ ...at(ref.current, 'm-Download Certificate'), down: false, shown: true });
      await k.wait(550);
      set({ over: 'Download Certificate' });
      await k.wait(700);
      await click('m-Download Certificate', { travel: 50 });
      await k.wait(1900);
    },
    {
      reset: () => {
        setS({ ...S2_START, over: undefined });
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S2_END),
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Documents']} toast={s.toast} cur={cur}>
        <SignEditor main={s.done ? 'Activities' : 'Finish'} signers={[ME]} self fields={s.fields} by="Agency" hot={s.hot ? 'Signature' : undefined}>
          {s.hot && <SignatureSettings x={SPOT.Signature.x + 144} y={SPOT.Signature.y} />}
        </SignEditor>
        {s.pad && <SignaturePad p={s.pad} />}
        {s.ask && <FinishDialog busy={s.busy} />}
        {s.log && <Activities doc={AGREEMENT} events={MY_LOG} />}
        {s.menu && <DocMenu hot={s.over} />}
      </Stage>
    </div>
  );
}

/* ── 3. Templates ── */

const OLD_HEADING = 'Mobile App Development Contract';
const NEW_HEADING = 'Website Development Agreement';
type S3 = { page: 'list' | 'text' | 'fields'; create: Create | null; heading: string; sel: boolean; typing: boolean; saving: boolean; menu: boolean; over?: string };
const S3_START: S3 = { page: 'list', create: null, heading: OLD_HEADING, sel: false, typing: false, saving: false, menu: false };
const S3_END: S3 = { ...S3_START, page: 'text', heading: NEW_HEADING };

export function DocTemplateScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<S3>(S3_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S3>) => setS((o) => ({ ...o, ...p }));
  const create = (p: Partial<Create>) => setS((o) => ({ ...o, create: { ...(o.create ?? CREATE), ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(900);
      await chooseSignature(k, click, create);
      // Find the contract.
      await click('tab-Use Template', { travel: 550 });
      create({ tab: 'Use Template' });
      await k.wait(1200);
      await click('tsearch', { travel: 500, dx: -220 });
      create({ typing: true });
      await k.wait(250);
      await k.type((q) => create({ q }), 'contract', 90);
      await k.wait(900);
      create({ typing: false });
      await click(`tpl-${PICKED}`, { travel: 550, hold: 120 });
      create({ pick: true });
      await k.wait(500);
      create({ step: 3, name: PICKED });
      await k.wait(1100);
      await click('submit', { travel: 550 });
      create({ busy: true });
      await k.wait(800);
      set({ page: 'text', create: null });
      await k.wait(1500);
      // Make it your own.
      const a = at(ref.current, 'heading', -200);
      const b = at(ref.current, 'heading', 205);
      setCur({ ...a, down: false, shown: true });
      await k.wait(700);
      setCur({ ...a, down: true, shown: true });
      await k.wait(120);
      setCur({ ...b, down: true, shown: true });
      await k.wait(500);
      set({ sel: true });
      await k.wait(200);
      setCur({ ...b, down: false, shown: true });
      await k.wait(700);
      set({ sel: false, typing: true });
      await k.type((heading) => set({ heading }), NEW_HEADING, 50);
      await k.wait(600);
      set({ typing: false });
      await click('savechanges', { travel: 700 });
      set({ saving: true });
      await k.wait(1000);
      set({ page: 'fields', saving: false });
      await k.wait(1700);
      // Reuse it.
      await click('dots', { travel: 700 });
      set({ menu: true });
      await k.wait(600);
      setCur({ ...at(ref.current, 'm-Duplicate'), down: false, shown: true });
      await k.wait(550);
      set({ over: 'Duplicate' });
      await k.wait(2200);
    },
    {
      reset: () => {
        setS({ ...S3_START, over: undefined });
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S3_END),
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Documents']} cur={cur}>
        {s.page === 'list' && <DocList rows={ROWS} />}
        {s.page === 'text' && <TextEditor title={PICKED} heading={s.heading} sel={s.sel} typing={s.typing} busy={s.saving} />}
        {s.page === 'fields' && <SignEditor title={PICKED} main="Prefill & Send" signers={[PREFILL]} contract={s.heading} onEdit />}
        {s.create && <CreateSignable f={s.create} />}
        {s.menu && <DraftMenu hot={s.over} />}
      </Stage>
    </div>
  );
}

/* ── 4. The client signs ── */

type S4 = { page: 'doc' | 'public'; send: boolean; busy: boolean; pad: Pad | null; signed: Signed; toast: string | null };
const S4_START: S4 = { page: 'doc', send: false, busy: false, pad: null, signed: {}, toast: null };
const S4_END: S4 = { ...S4_START, page: 'public', signed: { sign: EMMA.n, date: true, check: true } };

export function DocClientScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<S4>(S4_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S4>) => setS((o) => ({ ...o, ...p }));
  const pad = (p: Partial<Pad>) => setS((o) => ({ ...o, pad: { ...(o.pad ?? { tab: 'Type', name: EMMA.n, drawn: false }), ...p } }));
  const sign = (p: Signed) => setS((o) => ({ ...o, signed: { ...o.signed, ...p } }));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(1000);
      // Send it.
      await click('main');
      set({ send: true });
      await k.wait(2300);
      await click('send', { travel: 650 });
      set({ busy: true });
      await k.wait(1000);
      set({ send: false, busy: false, toast: 'Document sent successfully' });
      await k.wait(2000);
      setCur(CURSOR_HIDDEN);
      await k.wait(300);
      // The client's side: the whole document, then the signature.
      set({ page: 'public', toast: null });
      await k.wait(2000);
      await click('f-Signature');
      pad({});
      await k.wait(1300);
      await click('pad-Draw', { travel: 550 });
      pad({ tab: 'Draw' });
      await k.wait(500);
      setCur({ ...at(ref.current, 'pad', -120, -20), down: false, shown: true });
      await k.wait(600);
      pad({ drawn: true });
      setCur({ ...at(ref.current, 'pad', 100, 20), down: true, shown: true });
      await k.wait(1500);
      setCur({ ...at(ref.current, 'pad', 100, 20), down: false, shown: true });
      await k.wait(500);
      await click('pad-Upload', { travel: 550 });
      pad({ tab: 'Upload' });
      await k.wait(1200);
      await click('pad-Type', { travel: 500 });
      pad({ tab: 'Type' });
      await k.wait(900);
      await click('confirm', { travel: 650 });
      set({ pad: null, toast: 'Signature created successfully!' });
      sign({ sign: EMMA.n });
      await k.wait(1100);
      await click('f-Date', { travel: 600 });
      sign({ date: true });
      await k.wait(700);
      await click('f-Checkbox', { travel: 500 });
      sign({ check: true });
      await k.wait(1500);
      set({ toast: null });
      await k.wait(1500);
    },
    {
      reset: () => {
        setS(S4_START);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S4_END),
    },
  );
  const team = s.page === 'doc';
  return (
    <div ref={ref}>
      <Stage shell={team ? 'team' : 'bare'} crumbs={['Documents']} toast={s.toast} cur={cur}>
        {team ? <SignEditor main="Save & Send" signers={[ME, EMMA]} sel={1} fields={EMMA_FIELDS} /> : <PublicDoc s={s.signed} />}
        {s.send && <SendDialog busy={s.busy} />}
        {s.pad && <SignaturePad p={s.pad} />}
      </Stage>
    </div>
  );
}

/* ── 5. Tracking ── */

const FULL_LOG: Event[] = [
  { at: '04:42 PM', type: 'done' },
  { at: '04:42 PM', type: 'signed', who: EMMA, ip: '198.51.100.17' },
  { at: '03:20 PM', type: 'signed', who: ME, ip: '203.0.113.24' },
  { at: '03:05 PM', type: 'created' },
];
type S5 = { page: 'list' | 'doc'; row: boolean; log: boolean; filter: string | null; open: boolean; signable: boolean; q: string; typing: boolean; menu: boolean; over?: string };
const S5_START: S5 = { page: 'list', row: false, log: false, filter: null, open: false, signable: false, q: '', typing: false, menu: false };
const S5_END: S5 = { ...S5_START, log: true };

export function DocTrackScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<S5>(S5_END);
  const [cur, setCur] = useCur();
  const set = (p: Partial<S5>) => setS((o) => ({ ...o, ...p }));
  const rows = ROWS.filter((r) => (!s.signable || r.tag !== 'Proposal') && r.n.toLowerCase().includes(s.q.toLowerCase()));
  useScript(
    ref,
    async (k) => {
      const click: Click = (id, o) => clickOn(k, ref.current, setCur, id, o);
      await k.wait(1100);
      // Who has signed, and when.
      await click('more-0');
      set({ row: true });
      await k.wait(700);
      await click('m-View Activities', { travel: 450 });
      set({ row: false, log: true });
      await k.wait(900);
      for (const i of [2, 1, 0]) {
        setCur({ ...at(ref.current, `ev-${i}`, 60, 14), down: false, shown: true });
        await k.wait(1300);
      }
      await click('close', { travel: 600 });
      set({ log: false });
      await k.wait(600);
      // Only the documents that need a signature.
      await click('filter', { travel: 600 });
      set({ filter: 'All' });
      await k.wait(700);
      await click('sig', { travel: 550 });
      set({ open: true });
      await k.wait(600);
      await click('o-Signable', { travel: 450 });
      set({ open: false, filter: 'Signable' });
      await k.wait(500);
      await click('apply', { travel: 450 });
      set({ filter: null, signable: true });
      await k.wait(1200);
      await click('search', { travel: 700, dx: -60 });
      set({ typing: true });
      await k.type((q) => set({ q }), 'website', 90);
      await k.wait(900);
      set({ typing: false });
      // Open it and download the signed copy.
      await click('more-0', { travel: 750 });
      set({ row: true });
      await k.wait(600);
      await click('m-Edit', { travel: 400 });
      set({ row: false, page: 'doc' });
      await k.wait(1500);
      await click('dots', { travel: 700 });
      set({ menu: true });
      await k.wait(600);
      setCur({ ...at(ref.current, 'm-Download PDF'), down: false, shown: true });
      await k.wait(550);
      set({ over: 'Download PDF' });
      await k.wait(500);
      await click('m-Download PDF', { travel: 50 });
      await k.wait(1900);
    },
    {
      reset: () => {
        setS({ ...S5_START, over: undefined });
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS(S5_END),
    },
  );
  return (
    <div ref={ref}>
      <Stage shell="team" crumbs={['Documents']} cur={cur}>
        {s.page === 'list' ? <DocList rows={rows} q={s.q} typing={s.typing} /> : <SignEditor main="Activities" fields={[spot('Signature', VIOLET, EMMA.n), spot('Date', VIOLET, '2026-12-24'), spot('Checkbox', VIOLET, '✓ Checkbox')]} />}
        {s.row && <RowMenu y={281} />}
        {s.log && <Activities doc={AGREEMENT} events={FULL_LOG} />}
        {s.filter && <FilterPanel v={s.filter} open={s.open} />}
        {s.menu && <DocMenu hot={s.over} />}
      </Stage>
    </div>
  );
}
