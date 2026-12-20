import { ArrowUpRight } from 'lucide-react';
import { REGISTER_URL } from '@/lib/site';

export default function FinalCTA() {
  return (
    <section className="border-b border-white/10" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="container py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-[560px] text-[34px] font-medium leading-[1.25] tracking-[-0.5px] sm:text-[40px]">
            <span className="text-white">Transform your workflow,</span>
            <br />
            <span className="text-gray-500">
              Smart automation, insights &amp; tasks your team can rely on...
            </span>
          </h2>

          <div className="max-w-[320px]">
            <p className="text-[14px] leading-relaxed text-gray-300">
              See how Taskip helps your team manage work faster, stay organised,
              and get better results without extra effort.
            </p>
            <a
              href={REGISTER_URL}
              className="mt-6 inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#1DB894' }}
            >
              Try for free <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
