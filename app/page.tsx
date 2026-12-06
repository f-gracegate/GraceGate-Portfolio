import ScrollProgress from '@/components/ScrollProgress';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ToolMarquee from '@/components/ToolMarquee';
import About from '@/components/About';
import Services from '@/components/Services';
import Capabilities from '@/components/Capabilities';
import Work from '@/components/Work';
import Process from '@/components/Process';
import Experience from '@/components/Experience';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import WhyChoose from '@/components/WhyChoose';
import CTA from '@/components/CTA';
import DeckShowcase from '@/components/showcase/DeckShowcase';
import FactCards from '@/components/showcase/FactCards';
import TiltWorkList from '@/components/showcase/TiltWorkList';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import { getPortfolioItems } from '@/lib/portfolio';
import { getSiteContent } from '@/lib/siteContent';

export const revalidate = 60;

export default async function Home() {
  const [items, content] = await Promise.all([getPortfolioItems(), getSiteContent()]);
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="relative">
        <Hero hero={content.hero} />
        <DeckShowcase />
        <ToolMarquee />
        <About about={content.about} portfolioCount={items.length} />
        <FactCards />
        <Services services={content.services} />
        <Capabilities />
        <TiltWorkList />
        <Work allItems={items} />
        <Pricing pricing={content.pricing} />
        <Experience experience={content.experience} />
        {content.testimonials.visible && content.testimonials.items.length > 0 && (
          <Testimonials items={content.testimonials.items} />
        )}
        <Process />
        <WhyChoose />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
