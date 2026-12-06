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

export const revalidate = 60;

export default async function Home() {
  const items = await getPortfolioItems();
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
        <Services />
        <TiltWorkList />
        <Work allItems={items} />
        <Pricing />
        <Experience />
        <Process />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
