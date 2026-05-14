import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustLogos from '@/components/TrustLogos';
import Features from '@/components/Features';
import ProductShowcase from '@/components/ProductShowcase';
import Benefits from '@/components/Benefits';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col selection:bg-primary/30 selection:text-primary-foreground">
      <Navbar />
      
      {/* We wrap the content to allow relative positioning without overflow issues */}
      <div className="flex-1 w-full flex flex-col">
        <Hero />
        <TrustLogos />
        <Features />
        <ProductShowcase />
        <Benefits />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </div>
      
      <Footer />
    </main>
  );
}
