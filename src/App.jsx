import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IncludedSection from './components/IncludedSection';
import PackagesSection from './components/PackagesSection';
import EnterpriseSection from './components/EnterpriseSection';
import ProcessSection from './components/ProcessSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import TechStackSection from './components/TechStackSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileWhatsAppButton from './components/MobileWhatsAppButton';
import EnquiryModal from './components/EnquiryModal';
import { defaultPackageId } from './data/pricingTiers';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState(defaultPackageId);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const openEnquiry = (packageId) => {
    if (packageId) {
      setSelectedPackageId(packageId);
    }
    setEnquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050816] text-[#CBD5E1] font-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#06B6D4] focus:px-5 focus:py-3 focus:font-heading focus:text-xs focus:font-bold focus:uppercase focus:text-[#031018] focus:shadow-cyan-glow"
        >
          Skip to content
        </a>

        <Navbar onOpenEnquiry={openEnquiry} />

        <main id="main-content">
          <Hero />
          <IncludedSection />
          <PackagesSection onOpenEnquiry={openEnquiry} />
          <EnterpriseSection onOpenEnquiry={openEnquiry} />
          <ProcessSection />
          <CapabilitiesSection />
          <TechStackSection />
          <FaqSection />
          <ContactSection selectedPackageId={selectedPackageId} />
        </main>

        <Footer />
        <MobileWhatsAppButton />
        <EnquiryModal
          open={enquiryOpen}
          onClose={() => setEnquiryOpen(false)}
          selectedPackageId={selectedPackageId}
        />
      </div>
    </MotionConfig>
  );
}