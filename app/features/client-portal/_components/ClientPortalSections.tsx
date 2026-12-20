import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { PLANS } from '@/data/pricing';
import { COMPARISONS } from '@/data/comparisons';

/** Month the competitor cells below were last checked on each vendor's pricing page. Update with the cells. */
const PRICES_CHECKED = 'October 2026';

const SEE_VENDOR = 'See vendor site';

const COMPETITORS = ['Taskip', 'SuiteDash', 'Kitchen.co', 'Assembly (formerly Copilot)', 'AgencyHandy'];

const COMPARISON_ROWS: { label: string; cells: string[] }[] = [
  {
    label: 'Starting price',
    cells: [
      '$12/mo (Freelancer, billed monthly)',
      '$19/mo (START)',
      'Free (max 2 internal users); Agency White-label $29 per internal user/mo',
      'Free (5 active contacts); Starter $29/mo billed annually ($49 monthly)',
      '$29/mo (Freelancer, billed monthly)',
    ],
  },
  {
    label: 'White-label',
    cells: [
      'Included on Growing Agency ($59) and Agency Pro ($89); paid add-on on Freelancer and Startup Team',
      '"Extreme White Labeling" on every plan',
      'Advanced branding and unbranded emails on Agency White-label',
      `"Remove Assembly badge" on Professional (price: ${SEE_VENDOR})`,
      'Custom branding on Freelancer and up',
    ],
  },
  {
    label: 'Custom domain',
    cells: ['Included on every paid plan', SEE_VENDOR, 'Agency White-label plan', 'Professional plan', 'Team Starter ($99/mo) and up'],
  },
  {
    label: 'Invoicing & payments',
    cells: [
      'Included on all plans (Stripe, PayPal, bank; no transaction fees)',
      'Yes (Billing + Packages, Payments + Subscriptions)',
      'Invoices and price quotes on Free; recurring invoices on paid plans',
      'Billing and payments on all plans (processing fees apply)',
      'Invoicing and subscriptions on all plans',
    ],
  },
  {
    label: 'Project boards',
    cells: ['Yes (task boards by stage)', 'Project and task management', 'Tasks and boards on Free', SEE_VENDOR, 'Project and task management'],
  },
  {
    label: 'Mobile app',
    cells: ['iOS and Android apps on all plans', 'Custom branded mobile app (listed on START)', SEE_VENDOR, SEE_VENDOR, SEE_VENDOR],
  },
  {
    label: 'Free plan / trial',
    cells: ['7-day trial', '14-day free trial, no free plan', 'Free plan + 14-day trial of Agency White-label', 'Free plan (5 active contacts)', '7-day free trial'],
  },
];

const VS_PAGES = ['taskip-vs-suitedash', 'taskip-vs-kitchen-co', 'taskip-vs-wayfront', 'taskip-vs-agencyhandy', 'taskip-vs-manyrequests'];

const GUIDES = [
  { href: '/client-portal-setup-checklist-7-days/', label: '7-day client portal setup checklist' },
  { href: '/client-portal-onboarding-guide/', label: 'Client portal onboarding guide' },
  { href: '/client-portal-roi-calculator-freelancers/', label: 'Client portal ROI calculator for freelancers' },
  { href: '/client-portal-software/', label: 'Best client portal software' },
];

const TH = 'px-4 py-3 text-[11px] font-bold uppercase tracking-widest text-gray-400';
const TD = 'px-4 py-3 text-[13px] leading-relaxed text-gray-700 align-top';

export function ClientPortalPricing() {
  return (
    <section className="bg-white pb-16">
      <div className="container">
        <div className="mx-auto max-w-[980px]">
          <h2 className="mb-2 text-[22px] font-semibold tracking-[-0.5px] text-gray-900">Client Portal Pricing</h2>
          <p className="mb-6 max-w-[720px] text-[14.5px] leading-relaxed text-gray-500">
            The client portal is included on every Taskip plan, with unlimited client accounts and a custom portal domain. Full white label is included on Growing Agency and Agency Pro.
          </p>
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-200" style={{ backgroundColor: '#F4F4F4' }}>
                    {['Plan', 'Price (monthly)', 'Users', 'Client portal', 'Custom domain', 'White-label branding'].map((h) => (
                      <th key={h} scope="col" className={TH}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PLANS.map((plan, i) => {
                    const users = plan.limits.find((l) => /user/i.test(l))?.replace(/ Users?$/, '') ?? '';
                    const whiteLabel = plan.features.includes('White Label');
                    return (
                      <tr key={plan.id} className={i !== PLANS.length - 1 ? 'border-b border-gray-100' : ''}>
                        <th scope="row" className={`${TD} font-semibold text-gray-900`}>{plan.name}</th>
                        <td className={TD}>${plan.monthly}/mo</td>
                        <td className={TD}>{users}</td>
                        <td className={TD}><Check size={14} className="mr-1 inline text-brand" strokeWidth={2.5} />Unlimited clients</td>
                        <td className={TD}><Check size={14} className="text-brand" strokeWidth={2.5} aria-label="Included" /></td>
                        <td className={TD}>
                          {whiteLabel ? <><Check size={14} className="mr-1 inline text-brand" strokeWidth={2.5} />Included</> : 'Paid add-on'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-[13px] text-gray-500">
            A free Starter plan is also available. 30-day money-back guarantee on every paid plan.{' '}
            <Link href="/price-plan/" className="font-medium text-brand hover:underline">See full pricing</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function ClientPortalComparison() {
  const pages = VS_PAGES.map((slug) => COMPARISONS.find((c) => c.slug === slug)).filter((c): c is (typeof COMPARISONS)[number] => Boolean(c));
  return (
    <section className="bg-white pb-16">
      <div className="container">
        <div className="mx-auto max-w-[980px]">
          <h2 className="mb-2 text-[22px] font-semibold tracking-[-0.5px] text-gray-900">How Taskip Compares to Other Client Portal Software</h2>
          <p className="mb-6 max-w-[720px] text-[14.5px] leading-relaxed text-gray-500">
            Here&apos;s how Taskip&apos;s client portal stacks up against popular alternatives on the features agencies ask about most.
          </p>
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-200" style={{ backgroundColor: '#F4F4F4' }}>
                    <th scope="col" className={TH}>&nbsp;</th>
                    {COMPETITORS.map((c, i) => (
                      <th key={c} scope="col" className={`${TH} ${i === 0 ? '!text-brand' : ''}`}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map(({ label, cells }, i) => (
                    <tr key={label} className={i !== COMPARISON_ROWS.length - 1 ? 'border-b border-gray-100' : ''}>
                      <th scope="row" className={`${TD} font-semibold text-gray-900`}>{label}</th>
                      {cells.map((cell, j) => (
                        <td key={j} className={TD}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-3 text-[12.5px] text-gray-500">
            {`Prices checked ${PRICES_CHECKED} on each vendor's pricing page. Plans and prices change, so confirm on the vendor's site before you buy.`}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {pages.map((c) => (
              <Link
                key={c.slug}
                href={`/comparison/${c.slug}/`}
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-[14px] font-medium text-gray-700 transition-colors hover:border-brand/40 hover:text-brand"
              >
                Taskip vs {c.competitorName} <ArrowUpRight size={13} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ClientPortalGuides() {
  return (
    <section className="bg-white pb-12">
      <div className="container">
        <div className="mx-auto max-w-[980px]">
          <h2 className="mb-4 text-[22px] font-semibold tracking-[-0.5px] text-gray-900">Client portal guides</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {GUIDES.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-[14px] font-medium text-gray-800 transition-colors hover:border-brand/40 hover:text-brand"
                >
                  {label}
                  <ArrowUpRight size={13} className="shrink-0 opacity-50 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
