import { Routes, Route } from 'react-router-dom';
import Navbar from '@/features/landing/components/Navbar';
import HeroRoutingSection from '@/features/landing/components/HeroRoutingSection';
import TickerStrip from '@/features/landing/components/TickerStrip';
import ArchitectureSection from '@/features/landing/components/ArchitectureSection';
import VerticalsSection from '@/features/landing/components/VerticalsSection';
import PricingSection from '@/features/landing/components/PricingSection';
import FaqSection from '@/features/landing/components/FaqSection';
import ContactSection from '@/features/landing/components/ContactSection';
import Footer from '@/features/landing/components/Footer';
import CommercePage from '@/features/commerce/CommercePage';

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />
      <main id="top" className="flex-1 flex flex-col">
        <HeroRoutingSection />
        <TickerStrip />
        <ArchitectureSection />
        <VerticalsSection />
        <PricingSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/commerce" element={<CommercePage />} />
    </Routes>
  );
}
