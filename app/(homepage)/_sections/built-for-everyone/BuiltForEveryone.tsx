'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Container } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import SectionHeading from '../../_ui/SectionHeading';
import SegmentedTabs from '../../_ui/SegmentedTabs';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { BUILT_FOR, LINKS } from '../../_content/home';

const B = ASSETS.builtFor;

/** Kanban screenshot framed on the purple backdrop (Figma "Mask group"). */
function Screen() {
  return (
    <div className="relative aspect-[534/283] w-full overflow-hidden rounded-2xl">
      <span className="absolute left-0" style={{ width: '135.26%', height: '170.38%', top: '-28.11%' }}>
        <Image src={B.screenBg} alt="" fill sizes="(min-width: 1024px) 720px, 135vw" className="object-cover" />
      </span>
      <div className="absolute overflow-hidden rounded-lg" style={{ left: '5.99%', top: '11.31%', width: '165.5%', height: '234.3%' }}>
        <Image src={B.kanban} alt="Task Kanban board in Taskip" fill sizes="(min-width: 1024px) 884px, 160vw" className="object-cover object-top-left" />
      </div>
    </div>
  );
}

/** Photo + green customer story card. */
function StoryRow() {
  const s = BUILT_FOR.story;
  return (
    <div className="flex flex-col gap-1 sm:flex-row">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl sm:w-[49.5%] sm:shrink-0">
        <Image src={B.photo} alt="" fill sizes="(min-width: 1024px) 265px, 50vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-home-primary p-5">
        <Image src={B.storyLogo} alt="invarion" width={120} height={24} className="h-6 w-auto" />
        <p className="text-[16px] leading-[1.7] text-white">{s.quote}</p>
        <Link href={s.href} className="flex h-[39px] items-center justify-center gap-1 rounded-[30px] bg-white px-6 text-[14px] leading-[1.4] text-black hover:bg-white/85">
          {s.cta}
          <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}

/** "Built for Everyone Who Works with Clients" with industry tabs. */
export default function BuiltForEveryone() {
  const [tab, setTab] = useState(BUILT_FOR.defaultTab);
  const ind = BUILT_FOR.industries.find((i) => i.id === tab) ?? BUILT_FOR.industries[0];

  return (
    <section className="pt-16 lg:pt-[140px]">
      <Container>
        <Reveal className="mx-auto flex max-w-[912px] flex-col items-center gap-8">
          <SectionHeading title={[BUILT_FOR.title]} sub={BUILT_FOR.sub} align="center" className="max-w-[654px]" titleClassName="tracking-[-0.02em]" />
          <SegmentedTabs
            tabs={BUILT_FOR.industries.map(({ id, label }) => ({ id, label }))}
            value={tab}
            onChange={setTab}
            label="Industries"
            idPrefix="industry"
            variant="plain"
            className="w-full py-0"
          />
        </Reveal>

        <div
          id="industry-panel"
          role="tabpanel"
          aria-labelledby={`industry-tab-${tab}`}
          className="mt-12 flex flex-col gap-12 lg:mt-[87px] lg:flex-row lg:items-center lg:justify-between"
        >
          <div key={ind.id} className="flex flex-col gap-10 animate-[fadeSlideUp_0.5s_ease-out] lg:w-[46%] lg:gap-14 wide:w-[502px]">
            <div className="flex flex-col items-start gap-8">
              <div className="flex flex-col gap-3">
                <p className="text-[14px] leading-[1.4] text-black/60">{ind.eyebrow}</p>
                <h3 className="max-w-[462px] text-[28px] leading-[1.15] font-normal tracking-[-0.02em] text-home-800 sm:text-[36px]">{ind.heading}</h3>
              </div>
              <PillButton href={LINKS.register} arrow external>
                {BUILT_FOR.cta}
              </PillButton>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-[16px] leading-[1.7] text-home-600">{ind.desc}</p>
              <ul className="flex flex-col gap-1">
                {ind.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-1.5 text-[16px] leading-[1.7] text-home-800">
                    <Image src={B.check} alt="" width={20} height={20} className="mt-[3px] size-5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Reveal className="flex w-full flex-col gap-1 lg:w-[48%] lg:shrink-0 wide:w-[534px]">
            <Screen />
            <StoryRow />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
