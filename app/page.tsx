import ScrollProgress from '@/components/ScrollProgress';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ToolMarquee from '@/components/ToolMarquee';
import About from '@/components/About';
import Services from '@/components/Services';
import Work from '@/components/Work';
import Process from '@/components/Process';
import Experience from '@/components/Experience';
import Pricing from '@/components/Pricing';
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
        <Hero />
        <DeckShowcase />
        <ToolMarquee />
        <About portfolioCount={items.length} />
        <FactCards />
        <Services services={content.services} />
        <TiltWorkList />
        <Work allItems={items} />
        <Pricing pricing={content.pricing} />
        <Experience experience={content.experience} />
        <Process />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
