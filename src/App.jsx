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
import PortfolioSection from './components/PortfolioSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileWhatsAppButton from './components/MobileWhatsAppButton';
import EnquiryModal from './components/EnquiryModal';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState('Growth ($49.99/mo)');
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const openEnquiry = (packageLabel) => {
    if (packageLabel) {
      setSelectedPackage(packageLabel);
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
          <PackagesSection />
          <EnterpriseSection onOpenEnquiry={openEnquiry} />
          <ProcessSection />
          <CapabilitiesSection />
          <TechStackSection />
          <PortfolioSection />
          <FaqSection />
          <ContactSection selectedPackage={selectedPackage} />
        </main>

        <Footer />
        <MobileWhatsAppButton />
        <EnquiryModal
          open={enquiryOpen}
          onClose={() => setEnquiryOpen(false)}
          selectedPackage={selectedPackage}
        />
      </div>
    </MotionConfig>
  );
}
