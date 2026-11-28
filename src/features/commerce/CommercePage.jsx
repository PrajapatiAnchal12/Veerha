import { useEffect } from 'react';
import Navbar from '@/features/landing/components/Navbar';
import Footer from '@/features/landing/components/Footer';
import CommerceHeroBanner from '@/features/commerce/components/CommerceHeroBanner';
import CommerceDemoStage from '@/features/commerce/components/CommerceDemoStage';
import CommerceCapabilities from '@/features/commerce/components/CommerceCapabilities';
import CommercePricingFaq from '@/features/commerce/components/CommercePricingFaq';

export default function CommercePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />
      <main id="top" className="flex-1 flex flex-col">
        <CommerceHeroBanner />
        <CommerceDemoStage />
        <CommerceCapabilities />
        <CommercePricingFaq />
      </main>
      <Footer />
    </div>
  );
}
