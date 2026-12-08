import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ElementType } from 'react';
import type { RichText } from '../_content/home';

/** Renders a heading string with coloured words ({ text, color } parts). */
export function Rich({ parts }: { parts: RichText }) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          <span key={i}>{p}</span>
        ) : (
          <span key={i} style={{ color: p.color }}>
            {p.text}
          </span>
        ),
      )}
    </>
  );
}

/** Section title (Figma: Inter Tight Medium 48 / 1.15, -1% tracking) with optional subtitle. */
export default function SectionHeading({
  title,
  sub,
  align = 'left',
  as: Tag = 'h2',
  className,
  titleClassName,
  subClassName,
}: {
  title: RichText;
  sub?: string;
  align?: 'left' | 'center';
  as?: ElementType;
  className?: string;
  titleClassName?: string;
  subClassName?: string;
}) {
  return (
    <div className={clsx('flex flex-col gap-4', align === 'center' && 'items-center text-center', className)}>
      <Tag
        className={twMerge(
          'text-[32px] leading-[1.15] font-medium tracking-[-0.01em] text-home-800 sm:text-[40px] lg:text-[48px]',
          titleClassName,
        )}
      >
        <Rich parts={title} />
      </Tag>
      {sub && <p className={twMerge('text-[15px] leading-[1.7] text-home-600 sm:text-[16px]', subClassName)}>{sub}</p>}
    </div>
  );
}
