'use client';

import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';

/** FAQ accordion in the homepage style; the first answer starts open. */
export default function FeatureFaq({ faqs }: { faqs: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <div className="divide-y divide-home-line border-y border-home-line">
      {faqs.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${base}-${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] leading-[1.4] font-medium text-home-900 hover:text-home-primary"
              >
                {f.q}
                <ChevronDown aria-hidden className={clsx('size-5 shrink-0 transition-transform duration-300', on && 'rotate-180')} strokeWidth={1.5} />
              </button>
            </h3>
            <div id={`${base}-${i}`} className="grid transition-[grid-template-rows] duration-300 ease-out" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
              <div className="overflow-hidden">
                <p className="pb-5 text-[15px] leading-[1.7] text-home-600">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
