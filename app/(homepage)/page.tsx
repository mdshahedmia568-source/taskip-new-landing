import { PageFrame } from './_ui/layout';
import HomeNavbar from './_sections/navbar/HomeNavbar';
import Hero from './_sections/hero/Hero';
import LogoWall from './_sections/logo-wall/LogoWall';
import ManageBusiness from './_sections/manage-business/ManageBusiness';
import LeadsPipeline from './_sections/leads-pipeline/LeadsPipeline';
import DocSignPayment from './_sections/doc-sign-payment/DocSignPayment';
import Results from './_sections/results/Results';
import ReplaceTools from './_sections/replace-tools/ReplaceTools';
import BuiltForEveryone from './_sections/built-for-everyone/BuiltForEveryone';
import Integrations from './_sections/integrations/Integrations';
import CaseStudy from './_sections/case-study/CaseStudy';
import Languages from './_sections/languages/Languages';
import DownloadApps from './_sections/download-apps/DownloadApps';
import Testimonials from './_sections/testimonials/Testimonials';
import Faq from './_sections/faq/Faq';
import HomeFooter from './_sections/footer/HomeFooter';

const APP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Taskip',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, iOS, Android',
  description:
    'AI-first client portal software for agencies: manage clients, projects, invoicing, and support with a built-in AI agent and MCP server.',
  url: 'https://taskip.net/',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Free trial, no credit card required',
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_SCHEMA) }}
      />
      <PageFrame>
        <HomeNavbar />
        <Hero />
        <LogoWall />
        <ManageBusiness />
        <LeadsPipeline />
        <DocSignPayment />
        <Results />
        <ReplaceTools />
        <BuiltForEveryone />
        <Integrations />
        <CaseStudy />
        <Languages />
        <DownloadApps />
        <Testimonials />
        <Faq />
        <HomeFooter />
      </PageFrame>
    </>
  );
}
