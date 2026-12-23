'use client';

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import Screen from '../_screens/Screen';
import { screenRatio, type ScreenId } from '../_screens/meta';

const STEP_MS = 13000;

/**
 * Tabbed showcase of product screens: captions on the left, the active screen on the right.
 * It advances on its own every few seconds (paused while hovered) and any caption can be
 * picked. On small screens the captions stack under the screen.
 */
export default function ScreenShowcase({ items }: { items: { id: ScreenId; caption: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [active, paused, items.length]);

  const cur = items[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] lg:gap-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="order-2 flex flex-col gap-2 lg:order-1" role="tablist" aria-label="Client portal screens">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={clsx(
                'group relative overflow-hidden rounded-xl border px-5 py-4 text-left transition-colors duration-300',
                on ? 'border-home-primary/30 bg-white shadow-[0_4px_22px_rgba(0,0,0,0.06)]' : 'border-transparent hover:bg-white/70',
              )}
            >
              <span className={clsx('font-home-mono text-[12px] font-bold', on ? 'text-home-primary' : 'text-home-muted')}>{String(i + 1).padStart(2, '0')}</span>
              <span className={clsx('mt-1 block text-[15px] leading-[1.5]', on ? 'text-home-900' : 'text-home-600 group-hover:text-home-900')}>{it.caption}</span>
              {on && (
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] bg-home-line">
                  <span
                    key={`${active}-${paused}`}
                    className="block h-full origin-left bg-home-primary"
                    style={{ animation: paused ? undefined : `showcase-bar ${STEP_MS}ms linear both` }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="order-1 lg:order-2">
        <style>{`@keyframes showcase-bar { from { transform: scaleX(0) } to { transform: scaleX(1) } } @keyframes showcase-in { from { opacity: 0; transform: translateY(10px) scale(.99) } }`}</style>
        <div className="relative overflow-hidden rounded-xl bg-[linear-gradient(179.28deg,rgba(241,241,241,0.58)_0.84%,rgba(0,178,137,0.58)_112.04%)] p-4 sm:p-6 lg:p-8">
          <div
            key={cur.id}
            role="tabpanel"
            aria-label={cur.alt}
            className="overflow-hidden rounded-xl bg-[#F9F8F6] shadow-[0_4px_22px_rgba(0,0,0,0.1)]"
            style={{ aspectRatio: String(screenRatio(cur.id)), animation: 'showcase-in .5s ease both' }}
          >
            <Screen id={cur.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
