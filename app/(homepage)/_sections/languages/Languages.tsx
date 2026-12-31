import Image from 'next/image';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Container } from '../../_ui/layout';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { LANGUAGES, LINKS } from '../../_content/home';
import LanguagesGlobe from './LanguagesGlobe';

const F = ASSETS.languages.flags;

/** "We support 13+ languages": animated dot globe with the heading floating over it, then the country list, 13 countries and the Request button in two rows of 7 on desktop. */
export default function Languages() {
  return (
    <section className="pt-16 xl:pt-[140px]">
      <Container>
        <div className="relative">
          <div className="xl:mt-[53px]">
            <LanguagesGlobe />
          </div>
          <Reveal className="relative z-10 mx-auto flex max-w-[650px] flex-col items-center gap-6 py-[22px] text-center backdrop-blur-[22.7px] max-xl:-mt-8 xl:absolute xl:inset-x-0 xl:top-0">
            <h2 className="text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-home-800 sm:text-[40px] xl:text-[48px]">{LANGUAGES.title}</h2>
            <p className="text-[15px] leading-[1.7] text-home-600 sm:text-[16px]">{LANGUAGES.sub}</p>
          </Reveal>
        </div>

        <ul className="mx-auto mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:mt-[72px] xl:grid-cols-[repeat(7,auto)] xl:justify-between xl:gap-x-4 xl:gap-y-14">
          {LANGUAGES.countries.map((c) => (
            <li key={c.name} className="flex items-center gap-3">
              <span className="relative size-10 shrink-0 overflow-hidden rounded-full border border-home-line sm:size-12 xl:size-10 wide:size-12">
                <Image src={F[c.flag as keyof typeof F]} alt="" width={96} height={96} className="size-full object-cover" />
              </span>
              <span className="text-[20px] leading-[1.15] tracking-[-0.02em] text-black sm:text-[26px] xl:text-[20px] wide:text-[24px]">{c.name}</span>
            </li>
          ))}
          <li className="flex items-center">
            <Link
              href={LINKS.support}
              className="flex h-[39px] items-center gap-1 rounded-[30px] border border-home-line px-[18px] text-[16px] leading-[1.4] font-medium text-black hover:bg-white"
            >
              <Plus aria-hidden className="size-5" strokeWidth={1.5} />
              {LANGUAGES.request}
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}
