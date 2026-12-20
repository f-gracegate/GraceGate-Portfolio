import ScrollProgress from '@/components/ScrollProgress';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Capabilities from '@/components/Capabilities';
import Work from '@/components/Work';
import Process from '@/components/Process';
import Experience from '@/components/Experience';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import ChecklistPromo from '@/components/ChecklistPromo';
import CTA from '@/components/CTA';
import DeckShowcase from '@/components/showcase/DeckShowcase';
import TiltWorkList from '@/components/showcase/TiltWorkList';
import FactCards from '@/components/showcase/FactCards';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import MobileTabBar from '@/components/MobileTabBar';
import SideDock from '@/components/SideDock';
import { getPortfolioItems } from '@/lib/portfolio';
import { getSiteContent } from '@/lib/siteContent';

export const revalidate = 60;

export default async function Home() {
  const [items, content] = await Promise.all([getPortfolioItems(), getSiteContent()]);
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative scroll-mt-24 outline-none">
        <Hero hero={content.hero} />
        {/* Motion showcase: a few things I've made, in motion on scroll. */}
        <DeckShowcase />
        {/* Recent highlights: three featured pieces that tilt up on scroll. */}
        <TiltWorkList />
        <Work allItems={items} />
        <Services services={content.services} />
        <Capabilities />
        <ChecklistPromo />
        <About about={content.about} portfolioCount={items.length} />
        <FactCards />
        <Pricing pricing={content.pricing} />
        <Process />
        <Experience experience={content.experience} />
        {content.testimonials.visible && content.testimonials.items.length > 0 && (
          <Testimonials items={content.testimonials.items} />
        )}
        <Faq />
        <CTA />
      </main>
      <Footer />
      {/* Clearance so the fixed mobile tab bar never covers footer content. */}
      <div aria-hidden className="h-24 md:hidden" />
      <FloatingActions />
      <MobileTabBar />
      <SideDock />
    </>
  );
}
