import Image from 'next/image';
import { Fragment } from 'react';
import { Container } from '../../_ui/layout';
import PillButton from '../../_ui/PillButton';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { LINKS, REPLACE } from '../../_content/home';

const R = ASSETS.replace;
const G = { teal: ASSETS.leads.glowRight, orange: ASSETS.leads.glowLeft };

function IconBox({ src, size = 24 }: { src: string; size?: number }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-home-shade">
      <Image src={src} alt="" width={size} height={size} className="size-6" />
    </span>
  );
}

/** Left card: the stack of tools Taskip replaces, with their monthly prices. */
function OthersCard() {
  return (
    <div className="w-full rounded-[32px] border-2 border-home-line bg-white p-5 sm:p-8 xl:h-[871px] xl:w-[534px] xl:shrink-0">
      <div className="flex flex-col items-center gap-8">
        <div className="flex items-center gap-1.5 rounded-full bg-home-shade px-6 py-[9px]">
          <Image src={R.others} alt="" width={20} height={20} className="size-5" />
          <span className="text-[16px] leading-[1.7] text-black">{REPLACE.othersLabel}</span>
        </div>
        <ul className="flex w-full flex-col gap-3">
          {REPLACE.tools.map((t) => (
            <Fragment key={t.name}>
              <li className="flex items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-3">
                  <Image src={R.tools[t.icon as keyof typeof R.tools]} alt="" width={80} height={80} className="size-10 shrink-0 rounded-[10px] object-cover" />
                  <span className="flex flex-col">
                    <span className="-mb-0.5 text-[16px] leading-[1.7] text-black">{t.name}</span>
                    <span className="text-[14px] leading-[1.4] text-black/60">{t.kind}</span>
                  </span>
                </span>
                <span className="flex flex-col items-end whitespace-nowrap">
                  <span className="-mb-0.5 text-[16px] leading-[1.7] text-black">{t.price}</span>
                  <span className="text-[14px] leading-[1.4] text-black/60">{t.unit}</span>
                </span>
              </li>
              <li aria-hidden className="h-px bg-home-line" />
            </Fragment>
          ))}
          <li className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-3">
              <IconBox src={R.totalIcon} />
              <span className="text-[16px] leading-[1.7] font-semibold text-black">{REPLACE.total.label}</span>
            </span>
            <span className="flex items-center whitespace-nowrap">
              <span className="-mr-0.5 text-[16px] leading-[1.7] font-semibold text-black">{REPLACE.total.price}</span>
              <span className="text-[14px] leading-[1.4] text-black/60">{REPLACE.total.unit}</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

/** Right card: everything included in Taskip, a white card with a soft teal and orange glow behind it
    (the same glow as the leads section). */
function TaskipCard() {
  const p = REPLACE.price;
  return (
    <div className="relative w-full xl:h-[871px] xl:w-[534px] xl:shrink-0">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Teal on the top left, orange mirrored onto the top right */}
        <Image src={G.teal} alt="" width={686} height={547} className="absolute max-w-none" style={{ left: '-4%', top: '-3.5%', width: '58%', height: '60%' }} />
        <Image src={G.orange} alt="" width={686} height={547} className="absolute max-w-none -scale-x-100" style={{ left: '46%', top: '-3.5%', width: '58%', height: '60%' }} />
      </div>
      <div className="relative flex flex-col items-center gap-6 rounded-[32px] bg-white px-6 py-9 shadow-[0_4px_22px_rgba(0,0,0,0.1)] sm:px-14 sm:py-12 xl:h-full">
        <Image src="/logo.svg" alt="Taskip" width={131} height={40} className="h-10 w-auto" />
        <div className="flex w-full flex-col gap-[18px]">
          <ul className="grid grid-cols-2 gap-2">
            {REPLACE.features.map((f) => (
              <li key={f.lines.join(' ')} className="relative flex h-[72px] items-center gap-2 rounded-2xl border border-home-line bg-white px-2.5 sm:px-4">
                <IconBox src={R.features[f.icon as keyof typeof R.features]} />
                <span className="text-[13px] leading-[1.2] text-black sm:text-[16px]">
                  {f.lines.map((l, i) => (
                    <Fragment key={l}>
                      {i > 0 && <br />}
                      {l}
                    </Fragment>
                  ))}
                </span>
                {f.badge && (
                  <span className="absolute top-1.5 right-1 rounded-full px-2 text-[12px] leading-[1.4]" style={{ background: f.badge.bg, color: f.badge.color }}>
                    {f.badge.text}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col whitespace-nowrap">
              <p className="-mb-0.5 text-black">
                <span className="text-[20px] leading-[1.3]">{p.lead} </span>
                <span className="text-[28px] leading-[1.3] font-semibold">{p.amount}</span>
                <span className="text-[20px] leading-[1.3]"> {p.tail}</span>
              </p>
              <p className="text-[16px] leading-[1.7] text-black/60">{p.note}</p>
            </div>
            <PillButton href={LINKS.register} size="sm" arrow external>
              {REPLACE.cta}
            </PillButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/** "Replace 8+ Tools with One Platform" comparison. */
export default function ReplaceTools() {
  return (
    <section className="pt-16 lg:pt-[140px]">
      <Container>
        <div className="rounded-xl bg-home-shade px-4 py-14 sm:px-10 lg:py-[120px] xl:px-12 wide:px-[116px]">
          <Reveal className="mx-auto flex max-w-[654px] flex-col items-center gap-4 text-center">
            <h2 className="text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-black sm:text-[40px] lg:text-[48px] wide:whitespace-nowrap">{REPLACE.title}</h2>
            <p className="text-[15px] leading-[1.7] text-home-600 sm:text-[16px]">{REPLACE.sub}</p>
          </Reveal>
          <div className="mt-12 flex flex-col items-stretch gap-6 lg:mt-[72px] xl:flex-row xl:items-center xl:justify-between">
            <Reveal className="flex">
              <OthersCard />
            </Reveal>
            <Reveal delay={120} className="flex">
              <TaskipCard />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
