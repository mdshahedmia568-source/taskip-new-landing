import Image from 'next/image';
import { Container } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import G2Rating from '../../_ui/G2Rating';
import { ASSETS } from '../../_content/assets';
import { HERO, LINKS } from '../../_content/home';
import ToolOrbit from './ToolOrbit';
import HeroPreview from './HeroPreview';

/** Small vertical gradient ticks floating near the column edges (desktop only). */
function Tick({ offset, top }: { offset: number; top: number }) {
  return (
    <div
      aria-hidden
      className="absolute hidden h-[70px] w-px bg-linear-to-b from-[#EEEEEE] to-home-primary wide:block"
      style={{ left: `calc(50% + ${offset}px)`, top }}
    />
  );
}

export default function Hero() {
  const [line1, line2] = HERO.titleLines;
  return (
    <section className="relative pb-16 lg:pb-[100px]">
      {/* Soft colour circle (Figma "Ellipse 2192", node 2380:2089). The image already carries its
          blur, so it is drawn at its exported size around the 936x1096 ellipse box, rotated
          -147.6deg, centred 22.5px left of the page centre and 534px below the navbar. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute"
          style={{
            left: 'calc(50% - 22.5px)',
            top: 534.4,
            width: 936.151,
            height: 1095.534,
            transform: 'translate(-50%, -50%) rotate(-147.6deg)',
          }}
        >
          <span className="absolute" style={{ left: '-53.41%', top: '-45.64%', width: '206.82%', height: '191.28%' }}>
            {/* A small (~50 KB) WebP: the glow is a soft blur, so it scales up without visible loss.
                Served as-is (no on-the-fly resizing) and fetched eagerly so it shows with the page. */}
            <Image src={ASSETS.hero.glow} alt="" fill unoptimized loading="eager" fetchPriority="high" className="max-w-none" />
          </span>
        </div>
      </div>
      <Tick offset={-529} top={413} />
      <Tick offset={551} top={227} />

      <Container className="relative pt-6 pb-12 lg:pt-[33px] lg:pb-[84px]">
        <div className="mx-auto flex max-w-[787px] flex-col items-center gap-5">
          <ToolOrbit />
          <div className="flex w-full max-w-[718px] flex-col items-center gap-6">
            <div className="flex w-full flex-col items-center gap-8">
              <div className="flex w-full flex-col items-center gap-4">
                <h1 className="text-center text-[38px] leading-[1.1] font-semibold tracking-[-0.02em] text-home-900 sm:text-[52px] lg:text-[64px]">
                  {line1}
                  <br />
                  <span className="relative inline-block">
                    {line2}
                    <span
                      aria-hidden
                      className="absolute top-[0.29em] left-full ml-[0.2em] inline-block -rotate-3 rounded-[0.11em] bg-[#FFF6BF] px-[0.17em] py-[0.08em] font-home-mono text-[0.3375em] leading-[1.08] font-bold whitespace-nowrap text-[#7A5900] shadow-[0_3px_0_rgba(245,158,11,0.25)] max-sm:top-[0.35em] max-sm:ml-[0.15em]"
                    >
                      {HERO.badge}
                    </span>
                  </span>
                </h1>
                <p className="max-w-[634px] text-center text-[15px] leading-[1.7] text-home-600 sm:text-[16px]">{HERO.sub}</p>
              </div>
              <div className="flex flex-wrap items-start justify-center gap-2">
                <PillButton href={LINKS.register} arrow external>
                  {HERO.primaryCta}
                </PillButton>
                <PillButton href={LINKS.demo} variant="glass">
                  {HERO.secondaryCta}
                </PillButton>
              </div>
            </div>
            <G2Rating score={HERO.g2.score} label={HERO.g2.label} />
          </div>
        </div>
      </Container>

      <HeroPreview />
    </section>
  );
}
