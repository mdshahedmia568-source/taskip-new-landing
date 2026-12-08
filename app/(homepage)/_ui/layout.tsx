import clsx from 'clsx';
import type { CSSProperties, ElementType, ReactNode } from 'react';

/** 1320px content column from the Figma page, with side padding below desktop. */
export function Container({
  as: Tag = 'div',
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={clsx('mx-auto w-full max-w-[1320px] px-5 sm:px-8 wide:px-0', className)}>
      {children}
    </Tag>
  );
}

/** Full-bleed 1px hairline (#E5E5E5), the horizontal rules that run edge to edge in the design. */
export function HRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={clsx(
        'pointer-events-none relative left-1/2 h-px w-screen -translate-x-1/2 bg-home-line',
        className,
      )}
    />
  );
}

/**
 * Page wrapper: Figma background colour plus the two vertical guide lines that sit on the
 * edges of the 1320px column. The lines only show where the column has room on both sides.
 */
export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-x-clip bg-home-bg text-home-900">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden w-[1323px] -translate-x-1/2 border-x border-home-line wide:block"
      />
      {children}
    </div>
  );
}

/* ── Stage: fixed-size Figma compositions that scale down as one piece ──
 * Product shots with floating cards are laid out in design pixels. `u(n)` turns a design
 * pixel value into a length that scales with the stage width (pure CSS, no JS), so the
 * whole composition shrinks proportionally on tablet and mobile. */

export const u = (n: number) => `calc(var(--u) * ${n})`;

export function Stage({
  w,
  h,
  className,
  innerClassName,
  children,
}: {
  w: number;
  h: number;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className={clsx('@container w-full', className)} style={{ maxWidth: w }}>
      <div
        className={clsx('relative w-full', innerClassName)}
        style={{ '--u': `calc(100cqw / ${w})`, aspectRatio: `${w} / ${h}` } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

/** Absolutely positioned box inside a Stage, in design pixels. */
export function Abs({
  x,
  y,
  w,
  h,
  className,
  style,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      className={clsx('absolute', className)}
      style={{
        left: u(x),
        top: u(y),
        width: w !== undefined ? u(w) : undefined,
        height: h !== undefined ? u(h) : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
