import Navbar from '@/app/(homepage)/_components/Navbar';
import FinalCTA from '@/app/(homepage)/_components/FinalCTA';
import Footer from '@/app/(homepage)/_components/Footer';
import FooterBottom from '@/app/(homepage)/_components/FooterBottom';

/* The feature pages keep the site chrome they have on taskip.net (taskip-next's SiteChrome):
   navbar, closing CTA, footer. The root layout already offsets the promo bar, so this adds
   only the navbar's 68px. */
export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 68 }}>{children}</div>
      <footer>
        <FinalCTA />
        <Footer />
        <FooterBottom />
      </footer>
    </>
  );
}
