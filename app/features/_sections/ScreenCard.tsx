import clsx from 'clsx';
import Image from 'next/image';
import type { ReactNode } from 'react';
import FlutedBackground from '../../(homepage)/_ui/FlutedBackground';
import { ASSETS } from '../../(homepage)/_content/assets';
import Screen from '../_screens/Screen';
import { isBare, screenRatio, type ScreenId } from '../_screens/meta';

/* Card backgrounds used behind product screens on the homepage, in rotation. */
const TINTS = [
  'bg-[linear-gradient(179.28deg,rgba(241,241,241,0.58)_0.84%,rgba(0,178,137,0.58)_112.04%)]',
  'bg-linear-to-b from-[rgba(241,241,241,0.58)] to-[rgba(240,201,168,0.58)]',
  'bg-home-shade',
];

/** App window: white glass border and soft green shadow, as in the homepage hero. */
export function WindowFrame({ id, children, className }: { id: ScreenId; children?: ReactNode; className?: string }) {
  return (
    <div
      className={clsx('overflow-hidden rounded-[15px] border-[8px] border-white/40 bg-[#F9F8F6] bg-clip-padding shadow-[12.8px_6.4px_39px_rgba(0,80,47,0.2)] sm:border-[12px]', className)}
      // Reserve the screen's height before its code loads, so the page does not jump.
      style={{ aspectRatio: String(screenRatio(id)) }}
    >
      {children ?? <Screen id={id} />}
    </div>
  );
}

/** Hero visual: the fluted green backdrop of the homepage hero with the screen on top. */
export function HeroVisual({ id }: { id: ScreenId }) {
  return (
    <div className="relative overflow-hidden bg-white">
      <FlutedBackground />
      <div className="relative">
        {isBare(id) ? (
          <Screen id={id} />
        ) : (
          <div className="px-4 py-8 sm:px-10 sm:py-12 lg:px-[110px] lg:py-[56px]">
            <WindowFrame id={id} />
          </div>
        )}
      </div>
    </div>
  );
}

/** Section visual: a tinted card with the screen floating in it; glows on the grey variant. */
export function SectionVisual({ id, index }: { id: ScreenId; index: number }) {
  const tint = TINTS[index % TINTS.length];
  const grey = index % TINTS.length === 2;
  return (
    <div className={clsx('relative overflow-hidden rounded-xl p-4 sm:p-6 lg:p-8', tint)}>
      {grey && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image src={ASSETS.leads.glowLeft} alt="" width={686} height={547} className="absolute max-w-none" style={{ left: '-12%', top: '-10%', width: '70%', height: '110%' }} />
          <Image src={ASSETS.leads.glowRight} alt="" width={686} height={547} className="absolute max-w-none -scale-y-100 rotate-180" style={{ left: '42%', top: '-10%', width: '70%', height: '110%' }} />
        </div>
      )}
      <div className="relative">
        {isBare(id) ? (
          <Screen id={id} />
        ) : (
          <div className="overflow-hidden rounded-xl bg-[#F9F8F6] shadow-[0_4px_22px_rgba(0,0,0,0.1)]" style={{ aspectRatio: String(screenRatio(id)) }}>
            <Screen id={id} />
          </div>
        )}
      </div>
    </div>
  );
}
