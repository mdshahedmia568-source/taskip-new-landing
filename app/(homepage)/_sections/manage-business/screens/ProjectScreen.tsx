'use client';

import { CheckCircle2, PartyPopper } from 'lucide-react';
import { useRef, useState } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, clickOn, useScript, type CursorState } from '../../../_mockups/kit';
import { AppShell, Confetti, T, Toast } from '../../../_mockups/app/ui';
import { InboxPane, ProjectHeader, ProjectTabs, type Msg } from '../../../_mockups/app/Project';
import ProjectsList, { type RowState } from '../../../_mockups/app/ProjectsList';

const W = 960;
const H = 742;

/* ── Shared Projects: the project Inbox, shared with the client ── */
const REPLY = 'Sure! Shorter headline is in, same layout. Updated file attached.';
const MSGS: Msg[] = [
  { who: 'rafi', t: '9:58 AM', text: 'Morning Maya! The new homepage is live on staging for your review.' },
  { who: 'maya', client: true, t: '10:12 AM', text: 'Just checked it. Looks fantastic 🙌 Could the hero headline be a little shorter?' },
  { who: 'rafi', t: '10:15 AM', text: REPLY, file: { name: 'Homepage-hero-v2.png', size: '1.8 MB', img: true } },
  { who: 'maya', client: true, t: '10:17 AM', text: 'Perfect. Approved ✅ Let’s ship it.' },
];
type Shared = { shown: number; draft: string; caret: boolean; press: boolean; typing: string };
const SHARED_START: Shared = { shown: 1, draft: '', caret: false, press: false, typing: '' };
const SHARED_DONE: Shared = { shown: 4, draft: '', caret: false, press: false, typing: '' };

/* ── Close Projects: on the Projects page, the two projects in review are completed ── */
type Close = { rows: Record<string, RowState>; menu?: string; hover?: number; party: boolean };
const CLOSE_START: Close = { rows: {}, party: false };
const CLOSE_DONE: Close = { rows: { web: { progress: 100, status: 'Completed' }, land: { progress: 100, status: 'Completed' } }, party: false };

/**
 * Project screens of the app for the "Shared Projects" and "Close Projects" tabs.
 * Shared: the client writes in the shared project inbox and the team replies with a file.
 * Close: on the Projects page, the projects waiting in review are set to Completed; progress
 * fills to 100%, health shows Closed and the client is notified.
 */
export default function ProjectScreen({ mode }: { mode: 'shared' | 'close' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [sh, setSh] = useState<Shared>(SHARED_DONE);
  const [cl, setCl] = useState<Close>(CLOSE_DONE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);
  const [toast, setToast] = useState<'' | 'web' | 'land'>('');
  const shared = mode === 'shared';

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      if (shared) {
        await k.wait(700);
        setSh((o) => ({ ...o, typing: 'Maya' }));
        await k.wait(1500);
        setSh((o) => ({ ...o, typing: '', shown: 2 }));
        await k.wait(1200);
        await clickOn(k, root, setCur, 'composer', { dx: -120 });
        setSh((o) => ({ ...o, caret: true }));
        await k.type((v) => setSh((o) => ({ ...o, draft: v })), REPLY, 26);
        await k.wait(300);
        await clickOn(k, root, setCur, 'send');
        setSh((o) => ({ ...o, press: true }));
        await k.wait(180);
        setSh((o) => ({ ...o, press: false, draft: '', caret: false, shown: 3 }));
        await k.wait(600);
        setCur((c) => ({ ...c, shown: false }));
        await k.wait(900);
        setSh((o) => ({ ...o, typing: 'Maya' }));
        await k.wait(1400);
        setSh((o) => ({ ...o, typing: '', shown: 4 }));
        await k.wait(3000);
      } else {
        await k.wait(600);
        for (const id of ['web', 'land'] as const) {
          await clickOn(k, root, setCur, `pstatus-${id}`);
          setCl((o) => ({ ...o, menu: id, hover: undefined }));
          await k.wait(380);
          await clickOn(k, root, setCur, 'popt-3', { travel: 420 });
          setCl((o) => ({ ...o, hover: 3 }));
          await k.wait(150);
          setCl((o) => ({ ...o, menu: undefined, hover: undefined, rows: { ...o.rows, [id]: { progress: 100, status: 'Completed', flash: true } } }));
          setToast(id);
          await k.wait(1500);
          setCl((o) => ({ ...o, rows: { ...o.rows, [id]: { ...o.rows[id], flash: false } } }));
          await k.wait(300);
        }
        setCur((c) => ({ ...c, shown: false }));
        setCl((o) => ({ ...o, party: true }));
        await k.wait(2200);
        setCl((o) => ({ ...o, party: false }));
        await k.wait(1400);
      }
    },
    {
      reset: () => {
        setSh(SHARED_START);
        setCl(CLOSE_START);
        setCur(CURSOR_HIDDEN);
        setToast('');
      },
      finish: () => {
        setSh(SHARED_DONE);
        setCl(CLOSE_DONE);
        setToast('');
      },
      loopDelay: 500,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} active="main" crumbs={shared ? ['Projects', 'Website redesign'] : ['Projects']}>
          {shared ? (
            <div className="px-[20px] pt-[18px]">
              <ProjectHeader progress={75} status="Working" compact />
              <div className="mt-[14px]">
                <ProjectTabs active="Inbox" count={7} />
              </div>
              <div className="mt-[12px]">
                <InboxPane messages={MSGS.map((m, i) => ({ m, on: i < sh.shown }))} draft={sh.draft} caret={sh.caret} sendPressed={sh.press} typing={sh.typing} height={540} />
              </div>
            </div>
          ) : (
            <ProjectsList rows={cl.rows} menuFor={cl.menu} hover={cl.hover} />
          )}
        </AppShell>
        {!shared && <Confetti on={cl.party} />}
        {(['web', 'land'] as const).map((id) => (
          <Toast key={id} on={toast === id} style={{ right: 24, bottom: 24 }}>
            {id === 'land' ? <PartyPopper className="size-[18px]" style={{ color: T.amber }} strokeWidth={2} /> : <CheckCircle2 className="size-[18px]" style={{ color: T.green }} strokeWidth={2} />}
            {id === 'web' ? 'Website redesign closed · Maya Collins notified' : 'Landing page sprint closed · Brightpath notified'}
          </Toast>
        ))}
        <Cursor state={cur} size={30} />
      </ScaleFrame>
    </div>
  );
}
