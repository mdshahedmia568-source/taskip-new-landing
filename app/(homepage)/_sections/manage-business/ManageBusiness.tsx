'use client';

import dynamic from 'next/dynamic';
import clsx from 'clsx';
import { useRef, useState, type KeyboardEvent } from 'react';
import { CircleCheckBig, MessagesSquare, Store } from 'lucide-react';
import { Abs, Container, Stage } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import SectionHeading from '../../_ui/SectionHeading';
import Reveal from '../../_ui/Reveal';
import { LINKS, MANAGE } from '../../_content/home';
import CreateServiceScreen from './screens/CreateServiceScreen';

/* Each tab plays an animated screen of the redesigned app. */
const ProjectScreen = dynamic(() => import('./screens/ProjectScreen'), { ssr: false });

const ICONS = [Store, MessagesSquare, CircleCheckBig];

/* Soft brand-green backdrop behind the product window (replaces the photo). */
const BACKDROP =
  'radial-gradient(110% 85% at 0% 0%, #F6FCF9 0%, rgba(246,252,249,0) 60%), radial-gradient(80% 75% at 100% 100%, #6FD3B4 0%, rgba(111,211,180,0) 70%), radial-gradient(60% 55% at 85% 10%, #D7F0FF 0%, rgba(215,240,255,0) 70%), linear-gradient(135deg, #E8F7F1 0%, #BDE8D8 100%)';

function Visual({ active }: { active: string }) {
  return (
    <div className="relative w-full max-w-[760px] overflow-hidden rounded-xl">
      <Stage w={760} h={598}>
        <div aria-hidden className="absolute inset-0 rounded-xl" style={{ background: BACKDROP }} />
        {/* App window: 616 x 476 keeps the screens' 960 x 742 shape. */}
        <Abs x={72} y={61} w={616} h={476} className="overflow-hidden rounded-xl bg-white shadow-[0_18px_50px_rgba(16,60,46,0.22)] ring-1 ring-black/5">
          {active === 'publish' && <CreateServiceScreen />}
          {active !== 'publish' && <ProjectScreen key={active} mode={active === 'close' ? 'close' : 'shared'} />}
        </Abs>
      </Stage>
    </div>
  );
}

/** "Manage your business with Taskip…": three tabs on the left, the animated product screen on the right. */
export default function ManageBusiness() {
  const [active, setActive] = useState(MANAGE.items[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Up / Down (and Left / Right) arrows move between the tabs.
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = MANAGE.items.findIndex((it) => it.id === active);
    const next = (i + step + MANAGE.items.length) % MANAGE.items.length;
    setActive(MANAGE.items[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="pt-16 lg:pt-[100px]">
      <Container>
        <Reveal className="flex max-w-[865px] flex-col items-start gap-6">
          <SectionHeading title={MANAGE.title} />
          <PillButton href={LINKS.register} arrow external>
            {MANAGE.cta}
          </PillButton>
        </Reveal>

        <div className="mt-10 flex flex-col items-stretch gap-8 rounded-xl bg-home-shade p-4 sm:p-8 lg:h-[742px] lg:flex-row lg:items-center lg:gap-12 lg:p-12 xl:gap-[60px] xl:p-[72px]">
          <div role="tablist" aria-label="What you can do" aria-orientation="vertical" className="flex w-full flex-col gap-3 lg:w-[349px] lg:shrink-0" onKeyDown={onKeyDown}>
            {MANAGE.items.map((item, i) => {
              const on = item.id === active;
              const Icon = ICONS[i];
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={`manage-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="manage-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(item.id)}
                  className={clsx(
                    'group relative flex w-full cursor-pointer items-start gap-4 overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-home-primary sm:p-5',
                    on ? 'border-white bg-white shadow-[0_8px_24px_rgba(16,60,46,0.08)]' : 'border-transparent hover:border-home-line hover:bg-white/60',
                  )}
                >
                  {/* Active marker */}
                  <span aria-hidden className={clsx('absolute inset-y-0 left-0 w-1 bg-home-primary transition-opacity duration-300', on ? 'opacity-100' : 'opacity-0')} />
                  <span
                    aria-hidden
                    className={clsx(
                      'flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300',
                      on ? 'border-home-primary bg-home-primary text-white' : 'border-home-100 bg-white text-home-400 group-hover:text-home-800',
                    )}
                  >
                    <Icon className="size-[18px]" strokeWidth={1.8} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <span className="flex items-center justify-between gap-3">
                      <span className={clsx('text-[18px] leading-[1.3] font-medium transition-colors sm:text-[20px]', on ? 'text-black' : 'text-home-400 group-hover:text-home-800')}>
                        {item.title}
                      </span>
                      <span aria-hidden className={clsx('font-home-mono text-[12px] font-bold transition-colors', on ? 'text-home-primary' : 'text-home-100')}>
                        0{i + 1}
                      </span>
                    </span>
                    {/* The description opens on the active tab only, so it is obvious which one is shown. */}
                    <span className={clsx('grid transition-[grid-template-rows] duration-300', on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                      <span className="overflow-hidden">
                        <span className="block text-[15px] leading-[1.6] text-home-600 sm:text-[16px]">{item.text}</span>
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <div id="manage-panel" role="tabpanel" aria-labelledby={`manage-tab-${active}`} className="flex-1">
            <Visual active={active} />
          </div>
        </div>
      </Container>
    </section>
  );
}
