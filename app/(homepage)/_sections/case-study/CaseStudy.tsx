'use client';

import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Container } from '../../_ui/layout';
import { ASSETS } from '../../_content/assets';
import { CASE_STUDY } from '../../_content/home';

/** Case study carousel on the green panel under Integrations. Slide 1 is the Figma design. */
export default function CaseStudy() {
  const [i, setI] = useState(0);
  const n = CASE_STUDY.slides.length;
  const slide = CASE_STUDY.slides[i];
  const img = slide.image === 'figma:rivera' ? ASSETS.caseStudy.rivera : slide.image;

  return (
    <section aria-roledescription="carousel" aria-label="Customer case studies">
      <Container>
        <div className="relative overflow-hidden rounded-b-xl p-4 sm:p-8 lg:h-[677px] lg:p-[48.5px]">
          <Image src={ASSETS.caseStudy.background} alt="" fill sizes="(min-width: 1400px) 1320px, 100vw" className="object-cover" />
          <div className="relative flex flex-col gap-6">
            <div
              key={i}
              aria-live="polite"
              className="flex animate-[fadeSlideUp_0.45s_ease-out] flex-col gap-8 rounded-[29px] bg-white p-6 sm:p-10 lg:h-[450px] lg:flex-row lg:items-end lg:justify-between lg:p-[39.5px]"
            >
              <div className="flex flex-col justify-between gap-10 lg:h-full lg:flex-1 wide:w-[531px] wide:flex-none">
                <div className="flex flex-col gap-[14.5px]">
                  <p className="text-[17px] leading-[1.7] text-black/60 lg:text-[19.4px]">{CASE_STUDY.eyebrow}</p>
                  <div className="flex flex-col gap-4 wide:w-[548px]">
                    <h3 className="text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-home-800 sm:text-[34px] lg:text-[40px]">{slide.title}</h3>
                    {slide.quote && <p className="text-[16px] leading-[1.7] text-black/60">{slide.quote}</p>}
                  </div>
                </div>
                <div className="flex flex-col whitespace-nowrap">
                  <span className="text-[17px] leading-[1.7] text-black lg:text-[19.4px]">{slide.person}</span>
                  <span className="text-[15px] leading-[1.4] text-black/60 lg:text-[17px]">{slide.role}</span>
                </div>
              </div>
              <div className="relative aspect-[564/370] w-full shrink-0 overflow-hidden lg:w-[46%] wide:w-[564px]">
                <Image src={img} alt={`${slide.person}, ${slide.role}`} fill sizes="(min-width: 1024px) 564px, 92vw" className="object-cover" />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <Link
                href={slide.href}
                className="flex h-12 items-center gap-1 rounded-full bg-black px-5 text-[14px] leading-[1.4] whitespace-nowrap text-white hover:bg-home-800 sm:px-6 sm:text-[15px] lg:h-[58px] lg:px-[34px] lg:text-[17px]"
              >
                {CASE_STUDY.cta}
                <ArrowUpRight aria-hidden className="size-6" strokeWidth={1.5} />
              </Link>
              <div className="flex items-center gap-2.5">
                {[
                  { label: 'Previous case study', step: -1, Icon: ArrowUpLeft, dark: false },
                  { label: 'Next case study', step: 1, Icon: ArrowUpRight, dark: true },
                ].map(({ label, step, Icon, dark }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    onClick={() => setI((cur) => (cur + step + n) % n)}
                    className={clsx(
                      'flex h-12 items-center justify-center rounded-full px-4 transition-colors sm:px-5 lg:h-[58px] lg:px-[34px]',
                      dark ? 'bg-black text-white hover:bg-home-800' : 'bg-white text-black hover:bg-white/85',
                    )}
                  >
                    <Icon aria-hidden className="size-6" strokeWidth={1.5} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
