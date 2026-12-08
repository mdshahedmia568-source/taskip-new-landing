import Image from 'next/image';
import { Container } from '../../_ui/layout';
import SectionHeading from '../../_ui/SectionHeading';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { RESULTS } from '../../_content/home';

/** "Focus on growth" stats bento with a customer quote. */
export default function Results() {
  const [a, b, c, d] = RESULTS.stats;
  const q = RESULTS.quote;
  return (
    <section className="pt-16 lg:pt-[140px]">
      <Container>
        <Reveal>
          <SectionHeading
            title={[RESULTS.title]}
            sub={RESULTS.sub}
            className="max-w-[654px]"
            titleClassName="tracking-[-0.02em]"
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-5">
          {[a, b, c, d].map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className="flex min-h-[220px] flex-col justify-between rounded-3xl py-8 pr-6 pl-8 lg:h-[280px] lg:pl-[9.17%]"
              style={{ background: s.bg }}
            >
              <p className="text-[48px] leading-[1.1] font-medium tracking-[-0.02em] text-black lg:text-[56px]">{s.value}</p>
              <p className="max-w-[224px] text-[16px] leading-[1.7] text-black">{s.label}</p>
            </Reveal>
          ))}
          <Reveal delay={320} className="flex min-h-[260px] flex-col justify-between gap-10 rounded-3xl bg-[#F4E1D0] p-8 sm:col-span-2 lg:h-[280px] lg:pl-[2.95%]">
            <blockquote className="max-w-[655px] text-[18px] leading-[1.3] font-medium text-black lg:text-[20px]">{q.text}</blockquote>
            <figure className="flex items-center gap-[9px]">
              <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-[#E8E6E3]">
                <span className="absolute" style={{ top: '-35.2%', right: '-67.2%', bottom: '-35%', left: '-88%' }}>
                  <Image src={ASSETS.results.avatar} alt={q.name} fill sizes="120px" className="object-cover" />
                </span>
              </span>
              <figcaption className="flex flex-col whitespace-nowrap">
                <span className="text-[16px] leading-[1.7] text-black">{q.name}</span>
                <span className="text-[14px] leading-[1.4] text-black/60">{q.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
