/* Route-level loading skeleton for the feature detail template (app/features/[slug]/page.tsx).
   Mirrors the real page: hero (badge, headline, sub, CTAs, G2) → hero mockup → logos strip → first "How it Works" row.
   Shimmer sweep via the sk-shimmer keyframe below. */

function Bar({ className = '' }: { className?: string }) {
  return <div className={`sk-shimmer rounded-md ${className}`} />;
}

export default function FeatureDetailLoading() {
  return (
    <div aria-hidden className="animate-[fadeIn_0.3s_ease]">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes sk-sweep { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            .sk-shimmer {
              background: linear-gradient(100deg, #EEF0F2 30%, #F7F8F9 50%, #EEF0F2 70%);
              background-size: 200% 100%;
              animation: sk-sweep 1.4s ease-in-out infinite;
            }
          `,
        }}
      />

      {/* Hero */}
      <section className="bg-white text-center">
        <div className="container flex flex-col items-center px-6 py-20">
          <Bar className="mb-6 h-9 w-32 rounded-full" />
          <Bar className="h-11 w-[80%] max-w-[680px]" />
          <Bar className="mt-4 h-11 w-[60%] max-w-[520px]" />
          <Bar className="mt-8 h-4 w-[70%] max-w-[600px] rounded" />
          <Bar className="mt-2.5 h-4 w-[50%] max-w-[440px] rounded" />
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Bar className="h-12 w-40 rounded-full" />
            <Bar className="h-12 w-36 rounded-full" />
          </div>
          <Bar className="mt-5 h-4 w-48 rounded" />
        </div>

        {/* Hero mockup */}
        <div className="container pb-20">
          <div className="mx-auto max-w-[980px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-4 py-3">
              <div className="h-2.5 w-2.5 rounded-full bg-gray-200" />
              <div className="h-2.5 w-2.5 rounded-full bg-gray-200" />
              <div className="h-2.5 w-2.5 rounded-full bg-gray-200" />
              <Bar className="ml-1 h-2.5 w-40 rounded" />
            </div>
            <div className="grid gap-3 p-5 sm:grid-cols-3">
              {[0, 1, 2].map((c) => (
                <div key={c} className="space-y-2.5 rounded-xl border border-gray-100 p-3">
                  <Bar className="h-3 w-24 rounded" />
                  {[0, 1, 2].map((r) => (
                    <div key={r} className="space-y-2 rounded-lg border border-gray-100 p-2.5">
                      <Bar className="h-2.5 w-[85%] rounded" />
                      <Bar className="h-2 w-[55%] rounded" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Logos strip */}
      <div className="border-y border-gray-100 bg-white py-10">
        <div className="container flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Bar key={i} className="h-6 w-28 rounded" />
          ))}
        </div>
      </div>

      {/* First "How it Works" row */}
      <section className="bg-white py-20">
        <div className="container">
          <Bar className="mx-auto mb-16 h-8 w-72 max-w-[80%] rounded" />
          <div className="mx-auto grid grid-cols-1 max-w-[980px] items-center gap-12 md:grid-cols-2">
            <div>
              <Bar className="h-10 w-10 rounded-xl" />
              <Bar className="mt-4 h-6 w-[70%] rounded" />
              <Bar className="mt-3 h-3.5 w-full rounded" />
              <Bar className="mt-2 h-3.5 w-[88%] rounded" />
              <div className="mt-6 space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <div className="h-3.5 w-3.5 shrink-0 rounded-full bg-gray-200" />
                    <Bar className={`h-3.5 rounded ${['w-40', 'w-52', 'w-44', 'w-36'][i]}`} />
                  </div>
                ))}
              </div>
            </div>
            <div className="h-[340px] rounded-2xl border border-gray-200 sk-shimmer" />
          </div>
        </div>
      </section>
    </div>
  );
}
