'use client';

import { useRef, useState } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, at, useScript, type CursorState, type Script } from '../../(homepage)/_mockups/kit';
import { AppShell } from '../../(homepage)/_mockups/app/ui';
import { Board, COL_W, DEALS, DealCard, DealsHeader, START } from '../../(homepage)/_mockups/app/Deals';

const W = 1440;
const H = 860;

type Drag = { id: string; x: number; y: number; on: boolean; lifted: boolean };
type State = { deals: Record<string, number>; hide?: string; hl?: number; drag: Drag };
const NO_DRAG: Drag = { id: 'web', x: 0, y: 0, on: false, lifted: false };
const START_STATE: State = { deals: START, drag: NO_DRAG };

/* Deals move one stage to the right, in this order, then the board resets and loops. */
const MOVES: [id: string, to: number][] = [
  ['web', 2],
  ['shop', 3],
  ['brand', 1],
];

/**
 * Sales pipeline hero: the Deals board of the new app, open from the first frame. The cursor
 * drags deals across stages, one after another, and the board loops.
 */
export default function DealsScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<State>(START_STATE);
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);

  async function move(k: Script, root: HTMLElement | null, id: string, to: number) {
    const from = at(root, `deal-${id}`);
    setCur({ x: from.x, y: from.y, down: false, shown: true });
    await k.wait(750);
    setCur({ x: from.x, y: from.y, down: true, shown: true });
    setS((o) => ({ ...o, hide: id, drag: { id, x: from.x - (COL_W - 16) / 2, y: from.y - 52, on: true, lifted: false } }));
    await k.wait(60);
    setS((o) => ({ ...o, drag: { ...o.drag, lifted: true } }));
    await k.wait(250);
    const col = at(root, `col-${to}`);
    setS((o) => ({ ...o, hl: to, drag: { ...o.drag, x: col.x - (COL_W - 16) / 2 } }));
    setCur({ x: col.x, y: from.y, down: true, shown: true });
    await k.wait(800);
    setCur({ x: col.x, y: from.y, down: false, shown: true });
    setS((o) => ({ ...o, deals: { ...o.deals, [id]: to }, hide: undefined, hl: undefined, drag: { ...o.drag, on: false, lifted: false } }));
    await k.wait(900);
  }

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      await k.wait(900);
      for (const [id, to] of MOVES) await move(k, root, id, to);
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(1600);
    },
    {
      reset: () => {
        setS(START_STATE);
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setS({ ...START_STATE, deals: { ...START, ...Object.fromEntries(MOVES) } }),
      loopDelay: 300,
    },
  );

  const dragged = DEALS.find((d) => d.id === s.drag.id)!;

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppShell w={W} h={H} nav="menu" menuActive="Deals" open="crm" crumbs={['Deals']}>
          <div className="px-[24px] pt-[20px]">
            <DealsHeader />
            <div className="mt-[14px]">
              <Board place={s.deals} hide={s.hide} highlight={s.hl} height={570} />
            </div>
          </div>
        </AppShell>
        {s.drag.on && (
          <div
            className="absolute top-0 left-0 z-40"
            style={{ width: COL_W - 16, transform: `translate(${s.drag.x}px, ${s.drag.y}px)`, transition: 'transform 650ms cubic-bezier(.45,.05,.25,1)' }}
          >
            <DealCard d={dragged} lifted={s.drag.lifted} />
          </div>
        )}
        <Cursor state={cur} size={34} />
      </ScaleFrame>
    </div>
  );
}
