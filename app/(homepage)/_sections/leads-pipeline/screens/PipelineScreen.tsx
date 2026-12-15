'use client';

import { useRef, useState } from 'react';
import { Cursor, CURSOR_HIDDEN, ScaleFrame, at, useScript, type CursorState } from '../../../_mockups/kit';
import { AppRoot } from '../../../_mockups/app/ui';
import { Board, DealCard, DEALS, DealsHeader, START, COL_W } from '../../../_mockups/app/Deals';

const W = 740;
const H = 550;
const WEB = DEALS.find((d) => d.id === 'web')!;
type Drag = { x: number; y: number; on: boolean; lifted: boolean };

/**
 * "Manage Your Pipeline": the Deals board. The "Website redesign" deal is dragged from
 * Qualification to Proposal, then on to Negotiation; column totals follow.
 */
export default function PipelineScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<Record<string, number>>({ ...START, web: 3 });
  const [hide, setHide] = useState<string>();
  const [hl, setHl] = useState<number>();
  const [drag, setDrag] = useState<Drag>({ x: 0, y: 0, on: false, lifted: false });
  const [cur, setCur] = useState<CursorState>(CURSOR_HIDDEN);

  useScript(
    ref,
    async (k) => {
      const root = ref.current;
      for (const to of [2, 3]) {
        await k.wait(700);
        const from = at(root, 'deal-web');
        setCur({ x: from.x, y: from.y, down: false, shown: true });
        await k.wait(700);
        setCur({ x: from.x, y: from.y, down: true, shown: true });
        // Card top-left from its centre (card is COL_W - 16 wide, 104 tall).
        setDrag({ x: from.x - (COL_W - 16) / 2, y: from.y - 52, on: true, lifted: false });
        setHide('web');
        await k.wait(60);
        setDrag((d) => ({ ...d, lifted: true }));
        await k.wait(250);
        const col = at(root, `col-${to}`);
        const ty = from.y; // the deal sorts first in every column it enters
        setHl(to);
        setCur({ x: col.x, y: ty, down: true, shown: true });
        setDrag({ x: col.x - (COL_W - 16) / 2, y: ty - 52, on: true, lifted: true });
        await k.wait(800);
        setCur({ x: col.x, y: ty, down: false, shown: true });
        setPlace((p) => ({ ...p, web: to }));
        setHide(undefined);
        setHl(undefined);
        setDrag((d) => ({ ...d, on: false, lifted: false }));
        await k.wait(600);
      }
      setCur((c) => ({ ...c, shown: false }));
      await k.wait(2000);
    },
    {
      reset: () => {
        setPlace(START);
        setHide(undefined);
        setHl(undefined);
        setDrag({ x: 0, y: 0, on: false, lifted: false });
        setCur(CURSOR_HIDDEN);
      },
      finish: () => setPlace({ ...START, web: 3 }),
      loopDelay: 500,
    },
  );

  return (
    <div ref={ref}>
      <ScaleFrame w={W} h={H}>
        <AppRoot>
          <div className="px-[20px] pt-[18px]">
            <DealsHeader toolbar={false} />
          </div>
          <div className="absolute top-[96px] left-[20px]">
            <Board place={place} hide={hide} highlight={hl} from={1} cols={3} height={480} />
          </div>
        </AppRoot>
        {drag.on && (
          <div
            className="absolute top-0 left-0 z-40"
            style={{ width: COL_W - 16, transform: `translate(${drag.x}px, ${drag.y}px)`, transition: 'transform 650ms cubic-bezier(.45,.05,.25,1)' }}
          >
            <DealCard d={WEB} lifted={drag.lifted} />
          </div>
        )}
        <Cursor state={cur} size={28} />
      </ScaleFrame>
    </div>
  );
}
