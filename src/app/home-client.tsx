import Header from '@/components/header';
import HeroSection from '@/components/sections/hero';
import CredibilityBand from '@/components/sections/credibility';
import ServicesSection from '@/components/sections/services';
import ProductsSection from '@/components/sections/products';
import ClientsSection from '@/components/sections/clients';
import VisionSection from '@/components/sections/vision';
import TrinitySection from '@/components/sections/trinity';
import FounderHighlight from '@/components/sections/founder-highlight';
import BlogSection from '@/components/sections/blog';
import Footer from '@/components/footer';

export default function HomeClient() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-foreground">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <CredibilityBand />
        <ServicesSection />
        <ProductsSection />
        <ClientsSection />
        <VisionSection />
        <TrinitySection />
        <FounderHighlight />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
