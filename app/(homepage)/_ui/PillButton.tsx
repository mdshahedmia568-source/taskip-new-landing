import Link from 'next/link';
import clsx from 'clsx';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'glass' | 'outline' | 'dark' | 'light' | 'soft';
type Size = 'lg' | 'md' | 'sm';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-home-primary text-white hover:bg-[#00a07b]',
  glass: 'border border-white/70 bg-white/35 text-black backdrop-blur-sm hover:bg-white/60',
  outline: 'border border-home-line bg-transparent text-black hover:bg-black/[0.03]',
  dark: 'bg-black text-white hover:bg-home-800',
  light: 'bg-white text-black hover:bg-white/85',
  soft: 'border border-home-line bg-[#EFEFEF] text-black hover:bg-[#E7E7E7]',
};

const SIZES: Record<Size, string> = {
  lg: 'h-12 px-7 text-[14px]',
  md: 'h-11 px-6 text-[14px]',
  sm: 'h-10 px-5 text-[14px]',
};

/** Rounded pill buttons from the Figma kit ("Button Big", "Button Small", "... with BG & Icon"). */
export default function PillButton({
  href,
  variant = 'primary',
  size = 'lg',
  arrow = false,
  external = false,
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const classes = clsx(
    'inline-flex shrink-0 items-center justify-center gap-1 rounded-full leading-[1.4] whitespace-nowrap transition-colors duration-200',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-home-primary',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.5} />}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
