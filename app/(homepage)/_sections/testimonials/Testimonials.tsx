import Image from 'next/image';
import { Star } from 'lucide-react';
import { Container } from '../../_ui/layout';
import SectionHeading from '../../_ui/SectionHeading';
import Reveal from '../../_ui/Reveal';
import { ASSETS } from '../../_content/assets';
import { TESTIMONIALS, type Review } from '../../_content/home';

const T = ASSETS.testimonials;

function Source({ source }: { source: Review['source'] }) {
  if (source === 'g2') {
    return (
      <span className="flex items-center gap-2">
        <Image src={ASSETS.icons.g2} alt="G2 review" width={28} height={28} className="size-7" />
        <span className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} aria-hidden className="size-3.5 fill-home-g2 text-home-g2" strokeWidth={0} />
          ))}
        </span>
      </span>
    );
  }
  if (source === 'gmail') return <Image src={T.gmail} alt="Sent by email" width={56} height={56} className="size-7" />;
  return <Image src={T.quoteMark} alt="" width={40} height={40} className="size-10" />;
}

function ReviewCard({ review, delay }: { review: Review; delay: number }) {
  return (
    <Reveal delay={delay} as="figure" className="flex flex-col justify-between gap-8 rounded-xl bg-home-shade p-6 lg:min-h-[353px]">
      <div className="flex flex-col gap-8">
        <Source source={review.source} />
        <blockquote className="text-[18px] leading-[1.3] text-home-800 lg:text-[20px]">{review.text}</blockquote>
      </div>
      <figcaption className="flex items-center gap-3">
        {review.avatar && (
          <Image src={T.avatars[review.avatar]} alt="" width={96} height={96} className="size-12 shrink-0 rounded-full object-cover" />
        )}
        <span className="flex flex-col">
          <span className="text-[17px] leading-[1.7] text-black lg:text-[19.4px]">{review.name}</span>
          <span className="text-[15px] leading-[1.4] text-black/60 lg:text-[17px]">{review.role}</span>
        </span>
      </figcaption>
    </Reveal>
  );
}

/** "Agencies Love Taskip" review wall, three columns on desktop. */
export default function Testimonials() {
  return (
    <section className="pt-16 lg:pt-[140px]">
      <Container>
        <Reveal>
          <SectionHeading
            title={[TESTIMONIALS.title]}
            sub={TESTIMONIALS.sub}
            align="center"
            className="mx-auto max-w-[654px]"
            subClassName="max-w-[520px]"
            titleClassName="tracking-[-0.02em]"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-[72px] lg:grid-cols-3">
          {TESTIMONIALS.columns.map((col, c) => (
            <div key={c} className="flex flex-col gap-6">
              {col.map((r, i) => (
                <ReviewCard key={r.name} review={r} delay={(c + i) * 80} />
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
