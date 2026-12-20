'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FEATURES, FEATURE_CATEGORIES, type Feature } from '@/data/features';
import { FEATURE_CATEGORY_BADGE } from './feature-meta';

const CATEGORIES = ['All', ...FEATURE_CATEGORIES] as const;

export default function FeaturesGrid() {
  const [active, setActive] = useState<string>('All');

  const list = active === 'All' ? FEATURES : FEATURES.filter((f) => f.category === active);

  return (
    <section className="bg-white pb-24">
      <div className="container">
        {/* Category filter */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const count = cat === 'All' ? FEATURES.length : FEATURES.filter((f) => f.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  active === cat ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
                <span className="ml-1.5 text-[11px] opacity-60">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mx-auto grid max-w-[980px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((feature, i) => (
            <FeatureCard key={feature.slug} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const badgeClass = FEATURE_CATEGORY_BADGE[feature.category] ?? 'bg-gray-100 text-gray-600';

  return (
    <Link
      href={`/features/${feature.slug}/`}
      className="group flex flex-col rounded-2xl border border-gray-200 p-6 transition-shadow hover:shadow-lg"
      style={{ animation: `fadeSlideUp 0.5s ease ${index * 60}ms both` }}
    >
      <div className="flex items-center gap-1.5">
        <span className={`inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}>
          {feature.category}
        </span>
        {feature.slug === 'mcp-server' && (
          <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-red-600">
            New
          </span>
        )}
      </div>

      <h2 className="mt-3 text-[17px] font-semibold text-gray-900">{feature.name}</h2>
      <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-gray-500">{feature.hero.sub}</p>

      <span className="mt-5 flex items-center gap-1 text-[13.5px] font-semibold text-gray-500 transition-colors group-hover:text-brand">
        Learn more
        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
