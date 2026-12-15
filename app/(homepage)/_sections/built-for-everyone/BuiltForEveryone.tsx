'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Container } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import SectionHeading from '../../_ui/SectionHeading';
import SegmentedTabs from '../../_ui/SegmentedTabs';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { BUILT_FOR, LINKS } from '../../_content/home';
import { AgreementStill, DashboardStill, InboxStill, InvoiceStill, KanbanStill } from '../../_mockups/app/Stills';
import { G2_REVIEWS_URL } from '@/lib/site';

const B = ASSETS.builtFor;

type Story =
  | { kind: 'figma' }
  | { kind: 'case'; brand: string; stat: string; label: string; person: string; role: string; photo: 'panze' | 'codermoon'; href: string }
  | { kind: 'review'; quote: string; person: string; role: string };

/* One app screen per industry, each from the redesigned app. */
const SCREENS: Record<string, { el: ReactNode; label: string }> = {
  dashboard: { el: <DashboardStill h={1080} nav="rail" />, label: 'Taskip dashboard with revenue, contacts and project status' },
  agreement: { el: <AgreementStill />, label: 'Signed statement of work in Taskip Doc & Sign' },
  kanban: { el: <KanbanStill />, label: 'Project Kanban board in Taskip' },
  inbox: { el: <InboxStill />, label: 'Client feedback in a shared project inbox in Taskip' },
  invoice: { el: <InvoiceStill />, label: 'Milestone invoice in the Taskip invoice editor' },
};

/** The industry's app screen framed on the purple backdrop (Figma "Mask group"). */
function Screen({ screen }: { screen: string }) {
  const sc = SCREENS[screen] ?? SCREENS.dashboard;
  return (
    <div className="relative aspect-[534/283] w-full overflow-hidden rounded-2xl">
      <span className="absolute left-0" style={{ width: '135.26%', height: '170.38%', top: '-28.11%' }}>
        <Image src={B.screenBg} alt="" fill sizes="(min-width: 1024px) 720px, 135vw" className="object-cover" />
      </span>
      <div key={screen} role="img" aria-label={sc.label} className="absolute animate-[fadeSlideUp_0.5s_ease-out] overflow-hidden rounded-lg" style={{ left: '5.99%', top: '11.31%', width: '165.5%' }}>
        {sc.el}
      </div>
    </div>
  );
}

function CtaLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <Link
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="flex h-[39px] shrink-0 items-center justify-center gap-1 rounded-[30px] bg-white px-6 text-[14px] leading-[1.4] whitespace-nowrap text-black hover:bg-white/85"
    >
      {children}
      <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.5} />
    </Link>
  );
}

/** Square picture beside the story card: the customer's photo, or a G2 review tile. */
function StoryPicture({ story }: { story: Story }) {
  if (story.kind === 'review') {
    return (
      <div className="flex aspect-square w-full flex-col items-start justify-between rounded-2xl bg-white p-5 sm:w-[49.5%] sm:shrink-0">
        <Image src={ASSETS.icons.g2} alt="G2" width={40} height={40} className="size-10" />
        <div className="flex flex-col gap-2">
          <span className="flex gap-0.5 text-[22px] leading-none text-[#FF492C]" aria-label="5 out of 5 stars">
            ★★★★★
          </span>
          <p className="text-[15px] leading-[1.4] text-home-800">Verified review on G2</p>
          <p className="text-[14px] leading-[1.4] text-black/60">
            {story.person}
            <br />
            {story.role}
          </p>
        </div>
      </div>
    );
  }
  const src = story.kind === 'case' ? B[story.photo] : B.photo;
  const alt = story.kind === 'case' ? `${story.person}, ${story.role} of ${story.brand}` : '';
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl sm:w-[49.5%] sm:shrink-0">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 265px, 50vw" className="object-cover" />
    </div>
  );
}

/** Photo (or G2 tile) + green customer story card for the industry. */
function StoryRow({ story }: { story: Story }) {
  const s = BUILT_FOR.story;
  return (
    <div className="flex flex-col gap-1 sm:flex-row">
      <StoryPicture story={story} />
      <div className="flex flex-1 flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl bg-home-primary p-5">
        {story.kind === 'figma' && (
          <>
            <Image src={B.storyLogo} alt="invarion" width={120} height={24} className="h-6 w-auto" />
            <p className="text-[16px] leading-[1.7] text-white">{s.quote}</p>
            <CtaLink href={s.href}>{s.cta}</CtaLink>
          </>
        )}
        {story.kind === 'case' && (
          <>
            <p className="text-[20px] leading-[1.2] font-medium text-white">{story.brand}</p>
            <div className="flex flex-col gap-1">
              <p className="text-[44px] leading-none font-medium tracking-[-0.02em] text-white">{story.stat}</p>
              <p className="text-[15px] leading-[1.45] text-white/85">{story.label}</p>
            </div>
            <CtaLink href={story.href}>{s.cta}</CtaLink>
          </>
        )}
        {story.kind === 'review' && (
          <>
            <p className="text-[16px] leading-[1.6] text-white">{story.quote}</p>
            <CtaLink href={G2_REVIEWS_URL} external>
              {BUILT_FOR.reviewCta}
            </CtaLink>
          </>
        )}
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
            <Screen screen={ind.screen} />
            <div key={ind.id} className="animate-[fadeSlideUp_0.5s_ease-out]">
              <StoryRow story={ind.story as Story} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
