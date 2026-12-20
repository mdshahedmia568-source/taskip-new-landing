import { notFound } from 'next/navigation';
import { FEATURES } from '@/data/features';

/** Rejects unknown feature slugs with a real 404 status.
 *
 * page.tsx already calls notFound(), but loading.tsx wraps it in a Suspense boundary, and
 * Next flushes the shell — committing HTTP 200 — as soon as that fallback renders. The 404
 * UI then streams into a response whose status can no longer be changed, so every unknown
 * slug served 200 with 404 content: a soft 404. See the "Status Codes" note in
 * node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/loading.md.
 *
 * A layout renders outside that boundary (loading.js nests inside layout.js and wraps only
 * page.js), so throwing here happens before streaming starts and the status sticks. This is
 * why the guard lives in a layout rather than in page.tsx, and why deleting loading.tsx
 * would also have worked — at the cost of the skeleton on client-side navigation.
 *
 * Reads FEATURES directly rather than a slim slug list: this runs on the server, not the
 * edge, so bundle size is not the constraint it is for proxy.ts and data/template-slugs.ts.
 * That keeps data/features.ts the single source of truth, with no second list to drift. */
export default async function FeatureLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!FEATURES.some((f) => f.slug === slug)) notFound();
  return children;
}
