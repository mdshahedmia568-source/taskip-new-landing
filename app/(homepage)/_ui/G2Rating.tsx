import Image from 'next/image';
import clsx from 'clsx';
import { ArrowUpRight, Star } from 'lucide-react';
import { G2_REVIEWS_URL } from '@/lib/site';
import { ASSETS } from '../_content/assets';

/** G2 logo, five red stars, and the rating line, linked to the G2 reviews page. */
export default function G2Rating({
  score,
  label,
  className,
}: {
  /** e.g. "4.9/5". Omit to show the label only. */
  score?: string;
  label: string;
  className?: string;
}) {
  return (
    <a
      href={G2_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx('group inline-flex items-center gap-[7px]', className)}
    >
      <Image src={ASSETS.icons.g2} alt="G2" width={28} height={28} className="size-7 shrink-0" />
      <span className="flex flex-col gap-1">
        <span className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} aria-hidden className="size-3.5 fill-home-g2 text-home-g2" strokeWidth={0} />
          ))}
        </span>
        <span className="flex items-center gap-1 text-[14px] leading-[1.4]">
          {score && <span className="text-black/50">{score}</span>}
          <span className="flex items-center text-home-400 group-hover:text-home-900">
            {label}
            <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.5} />
          </span>
        </span>
      </span>
    </a>
  );
}
