'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import clsx from 'clsx';
import { useState } from 'react';
import { Abs, Container, Stage } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import SectionHeading from '../../_ui/SectionHeading';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { LINKS, MANAGE } from '../../_content/home';
import CreateServiceScreen from './screens/CreateServiceScreen';

/* "Publish Services" is the Figma screen, animated; the other two drive the live site's project mockup. */
const ProjectMockup = dynamic(() => import('./ProjectMockup'), { ssr: false });

function Visual({ active }: { active: string }) {
  return (
    <div className="relative w-full max-w-[760px] overflow-hidden rounded-xl">
      <Stage w={760} h={598}>
        <Image src={ASSETS.manage.background} alt="" fill sizes="(min-width: 1024px) 760px, 100vw" className="rounded-xl object-cover" />
        {active === 'publish' && (
          <Abs x={82} y={69} w={596} h={461} className="overflow-hidden rounded-xl bg-white shadow-[0_0_50px_rgba(177,177,177,0.3)]">
            <CreateServiceScreen />
          </Abs>
        )}
      </Stage>
      {active !== 'publish' && (
        <div className="absolute overflow-hidden rounded-xl bg-white shadow-[0_0_50px_rgba(177,177,177,0.3)]" style={{ left: '10.79%', top: '11.54%', width: '78.42%', height: '77.09%' }}>
          <ProjectMockup done={active === 'close'} />
        </div>
      )}
    </div>
  );
}

/** "Manage your business with Taskip…" with the three-step list and product visual. */
export default function ManageBusiness() {
  const [active, setActive] = useState(MANAGE.items[0].id);

  return (
    <section className="pt-16 lg:pt-[100px]">
      <Container>
        <Reveal className="flex max-w-[865px] flex-col items-start gap-6">
          <SectionHeading title={MANAGE.title} />
          <PillButton href={LINKS.register} arrow external>
            {MANAGE.cta}
          </PillButton>
        </Reveal>

        <div className="mt-10 flex flex-col items-stretch gap-10 rounded-xl bg-home-shade p-5 sm:p-10 lg:h-[742px] lg:flex-row lg:items-center lg:gap-[67px] lg:p-[72px]">
          <div role="tablist" aria-label="What you can do" className="flex w-full flex-col gap-8 lg:w-[349px] lg:shrink-0">
            {MANAGE.items.map((item, i) => {
              const on = item.id === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="manage-panel"
                  onClick={() => setActive(item.id)}
                  className={clsx(
                    'flex flex-col gap-2.5 text-left transition-colors',
                    on ? 'text-black' : 'text-home-400 hover:text-home-800',
                  )}
                >
                  <span className="flex max-w-[332px] flex-col gap-2">
                    <span className="text-[20px] leading-[1.3] font-medium">{item.title}</span>
                    <span className="text-[16px] leading-[1.7]">{item.text}</span>
                  </span>
                  <span aria-hidden className={clsx('h-px w-full bg-black transition-opacity', on ? 'opacity-100' : 'opacity-0', i === MANAGE.items.length - 1 && !on && 'hidden')} />
                </button>
              );
            })}
          </div>
          <div id="manage-panel" role="tabpanel" className="flex-1">
            <Visual active={active} />
          </div>
        </div>
      </Container>
    </section>
  );
}
