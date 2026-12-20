import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const COMPANY = [
  { label: 'About Us', href: '/about-us/' },
  { label: 'Contact Us', href: '/contact/' },
  { label: 'Privacy Policy', href: '/legal/privacy-policy/' },
  { label: 'Terms of Use', href: '/legal/terms-of-use/' },
  { label: 'Refund Policy', href: '/legal/refund-policy/' },
  { label: 'Legal', href: '/legal/' },
];

const IMPORTANT_LINKS = [
  { label: 'Blogs', href: 'https://taskip.net/blog/' },
  { label: 'Integrations', href: '/integrations/' },
  { label: 'Documentation', ext: true, href: 'https://docs.taskip.net/' },
  { label: 'Public API Docs', ext: true, href: 'https://public-api-doc.taskip.net/' },
  { label: 'Roadmap', ext: true, href: 'https://roadmap.taskip.net/' },
  { label: 'Changelog', ext: true, href: 'https://roadmap.taskip.net/t/changelog' },
  { label: 'Migration', href: '/migration/' },
  { label: 'Become an Affiliate', href: '/affiliates/' },
  { label: 'Download Apps', href: '/download/' },
  { label: 'Brand Assets', href: '/brand-assets/' },
  { label: 'Status', ext: true, href: 'https://status.taskip.net/' },
];

const FEATURES = [
  { label: 'Sales Pipeline', href: '/features/sales-pipeline/' },
  { label: 'Invoices', href: '/features/invoicing-software/' },
  { label: 'Leads', href: '/features/lead-management/' },
  { label: 'Quotations', href: '/features/quotation-software/' },
  { label: 'Service Catalog', href: '/features/service-catalog/' },
  { label: 'Client Portal', href: '/features/client-portal/' },
  { label: 'Client portal for agencies', href: '/client-portal/agencies/' },
  { label: 'Teams', href: '/features/team-management/' },
  { label: 'Project Management', href: '/features/project-management/' },
  { label: 'E-Signatures', href: '/features/e-signatures/' },
  { label: 'Forms', href: '/features/form-builder/' },
  { label: 'WhatsApp Inbox', href: '/features/whatsapp/' },
  { label: 'Emails', href: '/features/email-management/' },
  { label: 'Discussion', href: '/features/team-chat/' },
  { label: 'Meeting Scheduler', href: '/features/meeting-scheduler/' },
  { label: 'Support Tickets', href: '/features/support-tickets/' },
  { label: 'Workflow Automation', href: '/features/workflow-automation/' },
  { label: 'Taspi AI Agent', href: '/features/taspi-ai-agent/' },
  { label: 'MCP Server', href: '/features/mcp-server/' },
  { label: 'Embeds', href: '/features/embed-widgets/' },
  { label: 'Reporting & Analytics', href: '/features/reporting-analytics/' },
  { label: 'Project Profitability', href: '/features/project-profitability/' },
  { label: 'Budget Approval', href: '/features/project-budget-approval/' },
];

const COMPARE = [
  { label: 'Taskip vs Bonsai', href: '/comparison/taskip-vs-hello-bonsai/' },
  { label: 'Taskip vs Wayfront', href: '/comparison/taskip-vs-wayfront/' },
  { label: 'Taskip vs Kitchen.co', href: '/comparison/taskip-vs-kitchen-co/' },
  { label: 'Taskip vs Dubsado', href: '/comparison/taskip-vs-dubsado/' },
  { label: 'Taskip vs Honeybook', href: '/comparison/taskip-vs-honeybook/' },
  { label: 'Taskip vs ManyRequest', href: '/comparison/taskip-vs-manyrequests/' },
  { label: 'Taskip vs Moxie', href: '/comparison/taskip-vs-moxie/' },
  { label: 'Taskip vs SuiteDash', href: '/comparison/taskip-vs-suitedash/' },
];

const TOOLS = [
  { label: 'Free Invoice Generator Online', href: '/tools/free-invoice-generator/' },
  { label: 'Free Online Quotation Generator', href: '/tools/free-quotation-generator/' },
  { label: 'Free Online Expense Report Generator', href: '/tools/free-expense-report-generator/' },
  { label: 'Free AI Based Online Contract Generator', href: '/tools/online-contract-generator/' },
];

function LinkGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string; ext?: boolean }[];
}) {
  return (
    <div>
      <h3 className="mb-5 text-[14px] font-semibold uppercase tracking-wide text-white">
        {title}
      </h3>
      <ul className="flex flex-col gap-2">
        {links.map(({ label, href, ext }) => (
          <li key={label}>
            <Link
              href={href}
              target={ext ? '_blank' : undefined}
              rel={ext ? 'noopener noreferrer' : undefined}
              className="text-[13.5px] text-gray-300 transition-colors hover:text-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <div style={{ backgroundColor: '#0A0A0A' }}>
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-[300px_1fr_1fr_1fr] lg:gap-14">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/logo.svg"
                alt="Taskip"
                width={120}
                height={36}
                className="brightness-0 invert"
              />
            </Link>
            <p className="mt-6 text-[13.5px] leading-relaxed text-gray-300">
              Taskip is an all-in-one agency management and client portal
              platform that helps solopreneurs and digital agencies manage
              clients, projects, billing, and support effortlessly.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <a
                href="https://discord.gg/T5d4PVTm9R"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
              >
                Join Discord{' '}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="https://www.facebook.com/groups/946760807258378"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
              >
                Join Facebook Community{' '}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
            <div className="mt-8 flex gap-3">
              <img src="/icons/badge-gdpr.png" alt="GDPR Compliant" width={57} height={92} className="h-[86px] w-auto rounded-md" />
              <img src="/icons/badge-eu-hosting.png" alt="EU Data Hosting" width={57} height={92} className="h-[86px] w-auto rounded-md" />
            </div>
          </div>

          {/* Columns */}
          <div className="flex flex-col gap-12">
            <LinkGroup title="Company" links={COMPANY} />
            <LinkGroup title="Important Links" links={IMPORTANT_LINKS} />
          </div>
          <LinkGroup title="Features" links={FEATURES} />
          <div className="flex flex-col gap-12">
            <LinkGroup title="Compare" links={COMPARE} />
            <LinkGroup title="Tools" links={TOOLS} />
          </div>
        </div>
      </div>
    </div>
  );
}
