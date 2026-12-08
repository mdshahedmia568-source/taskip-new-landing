'use client';

import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useRef, type KeyboardEvent } from 'react';

export type TabItem = { id: string; label: string };

/**
 * White floating pill bar with dark active tab ("Tab Button" / "Tab Button with BG").
 * Scrolls sideways on narrow screens; arrow keys move between tabs.
 */
export default function SegmentedTabs({
  tabs,
  value,
  onChange,
  label,
  idPrefix,
  variant = 'floating',
  className,
}: {
  tabs: TabItem[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  idPrefix: string;
  /** floating: white pill bar with glow (hero, billing). plain: loose pills (industries). */
  variant?: 'floating' | 'plain';
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (index + dir + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  }

  return (
    <div className={twMerge(clsx('max-w-full overflow-x-auto px-3 py-6 [scrollbar-width:none]', className))}>
      <div
        role="tablist"
        aria-label={label}
        className={clsx(
          'mx-auto flex w-max items-center',
          variant === 'floating' ? 'gap-1 rounded-[40px] bg-white p-2 [filter:drop-shadow(0_0_25px_rgba(18,77,75,0.3))]' : 'gap-2',
        )}
      >
        {tabs.map((tab, i) => {
          const active = tab.id === value;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${idPrefix}-tab-${tab.id}`}
              aria-selected={active}
              aria-controls={`${idPrefix}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={clsx(
                'flex h-[39px] shrink-0 items-center justify-center rounded-[30px] border px-4 text-[13px] leading-[1.4] font-medium whitespace-nowrap transition-colors duration-200 sm:px-6 sm:text-[14px]',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-home-primary',
                active
                  ? variant === 'floating'
                    ? 'border-home-line bg-home-900 text-white'
                    : 'border-black bg-black text-white'
                  : variant === 'floating'
                    ? 'border-home-line bg-white text-black hover:bg-home-shade'
                    : 'border-home-line bg-transparent text-black hover:bg-white',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
