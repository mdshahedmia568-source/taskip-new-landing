import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

/* Inner-page hero — shared by case-study and legal pages, homepage design language */
export default function PageHero({
  title,
  intro,
  crumbs,
  badge,
}: {
  title: string;
  intro?: string;
  crumbs?: { label: string; href?: string }[];
  /** Optional element shown above the title, e.g. a sale badge. */
  badge?: React.ReactNode;
}) {
  return (
    <section className="bg-white">
      <div
        className="container px-6 py-16 text-center"
        style={{ animation: 'fadeSlideUp 0.5s ease both' }}
      >
        {crumbs && crumbs.length > 0 && (
          <nav className="mb-5 flex items-center justify-center gap-1.5 text-[13px] text-gray-400">
            <Link href="/" className="hover:text-gray-700 transition-colors">Home</Link>
            {crumbs.map(({ label, href }) => (
              <span key={label} className="flex items-center gap-1.5">
                <ChevronRight size={13} className="text-gray-300" />
                {href ? (
                  <Link href={href} className="hover:text-gray-700 transition-colors">{label}</Link>
                ) : (
                  <span className="text-gray-600">{label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {badge && <div className="mb-5 flex justify-center">{badge}</div>}
        <h1 className="w-heading mx-auto text-[28px] font-medium leading-[1.15] tracking-[-0.5px] text-gray-950 sm:text-[36px] sm:tracking-[-1px] lg:text-[48px] lg:leading-[1.1] lg:tracking-[-1.5px]">
          {title}
        </h1>
        {intro && (
          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-relaxed text-gray-500">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
