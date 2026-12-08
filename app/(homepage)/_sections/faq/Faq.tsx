'use client';

import Image from 'next/image';
import clsx from 'clsx';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { Container } from '../../_ui/layout';
import SectionHeading from '../../_ui/SectionHeading';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { FAQ } from '../../_content/home';

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

/** FAQ accordion plus the "Sharifur here" Discord support pill. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(FAQ.defaultOpen);
  const baseId = useId();
  const s = FAQ.support;

  return (
    <section className="pt-16 lg:pt-[140px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <Container>
        <div className="mx-auto flex max-w-[904px] flex-col gap-12 lg:gap-[72px]">
          <Reveal>
            <SectionHeading
              title={[FAQ.title]}
              sub={FAQ.sub}
              align="center"
              className="mx-auto max-w-[654px]"
              titleClassName="text-black tracking-[-0.02em]"
            />
          </Reveal>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-1.5">
              {FAQ.items.map((item, i) => {
                const isOpen = open === i;
                const btnId = `${baseId}-q${i}`;
                const panelId = `${baseId}-a${i}`;
                return (
                  <div key={item.q} className="rounded-md bg-home-shade">
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className={clsx('flex w-full items-center justify-between gap-4 p-5 text-left text-[16px] leading-[1.7] text-black transition-[padding] duration-300 sm:p-6 sm:text-[18px]', isOpen && 'pb-2 sm:pb-2')}
                      >
                        {item.q}
                        <ChevronDown aria-hidden className={clsx('size-6 shrink-0 transition-transform duration-300', isOpen && 'rotate-180')} strokeWidth={1.5} />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className={clsx('grid transition-[grid-template-rows] duration-300 ease-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[702px] px-5 pb-6 text-[15px] leading-[1.7] text-black/60 sm:px-6 sm:text-[16px]">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mx-auto flex w-full max-w-[525px] items-center gap-4 rounded-[1200px] bg-black py-3 pr-4 pl-3 sm:gap-6 sm:pr-9">
              <Image src={ASSETS.faq.sharifur} alt="Sharifur" width={144} height={144} className="size-14 shrink-0 rounded-full object-cover sm:size-[72px]" />
              <p className="min-w-0 flex-1 text-[14px] leading-[1.7] text-white sm:text-[16px]">
                {s.name}
                {s.wave}
                <br />
                <span className="text-white/60">{s.text}</span>
              </p>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 shrink-0 items-center gap-1 rounded-full bg-home-primary px-4 text-[14px] leading-[1.4] text-white hover:bg-[#00a07b] sm:px-5"
              >
                {s.cta}
                <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
