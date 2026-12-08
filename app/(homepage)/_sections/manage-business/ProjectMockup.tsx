'use client';

import { useRef, useState } from 'react';
import { ProjectPage, VisibleCtx } from '../../_components/DashboardMockup';
import { useScript } from '../../_mockups/kit';

type Tab = 'Kanban' | 'Inbox';
type State = { tab: Tab; draft: string; sent: boolean; qa: boolean; progress: number; label: string };

const MESSAGE = 'Hi Alex, the homepage draft is ready. I shared the Figma link and the latest files here for your review.';

const SHARED_START: State = { tab: 'Kanban', draft: '', sent: false, qa: false, progress: 67, label: 'Working' };
const SHARED_DONE: State = { tab: 'Inbox', draft: MESSAGE, sent: true, qa: false, progress: 67, label: 'Working' };
const CLOSE_START: State = { tab: 'Kanban', draft: '', sent: false, qa: false, progress: 67, label: 'Working' };
const CLOSE_DONE: State = { tab: 'Kanban', draft: '', sent: false, qa: true, progress: 100, label: 'Completed' };

/**
 * The live site's project screen, driven like the live site's animations, for the two tabs
 * Figma does not design. Shared Projects: open the project inbox and message the client.
 * Close Projects: finish the QA task and take the project to 100%.
 */
export default function ProjectMockup({ done }: { done: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(done ? CLOSE_DONE : SHARED_DONE);
  const set = (patch: Partial<State>) => setS((p) => ({ ...p, ...patch }));

  useScript(
    ref,
    async (sc) => {
      if (!done) {
        await sc.wait(1600);
        set({ tab: 'Inbox' });
        await sc.wait(900);
        await sc.type((v) => set({ draft: v }), MESSAGE, 28);
        await sc.wait(500);
        set({ sent: true });
        await sc.wait(2600);
      } else {
        await sc.wait(1400);
        set({ qa: true });
        await sc.wait(900);
        for (let p = 67; p <= 100; p += 3) {
          set({ progress: Math.min(100, p) });
          await sc.wait(70);
        }
        set({ progress: 100, label: 'Completed' });
        await sc.wait(2800);
      }
    },
    {
      reset: () => setS(done ? CLOSE_START : SHARED_START),
      finish: () => setS(done ? CLOSE_DONE : SHARED_DONE),
    },
  );

  return (
    <VisibleCtx.Provider value={true}>
      <div ref={ref} className="h-full overflow-hidden">
        <ProjectPage
          controlledTab={s.tab}
          completedQATask={s.qa}
          inboxDraftMsg={s.sent ? '' : s.draft}
          inboxMsgSent={s.sent}
          inboxSentMsg={MESSAGE}
          projectProgress={s.progress}
          projectStatusLabel={s.label}
        />
      </div>
    </VisibleCtx.Provider>
  );
}
