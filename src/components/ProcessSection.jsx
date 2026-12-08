import React from 'react';
import { PhoneCall, Layers, Send, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { Card, SectionHeader, staggerContainer, staggerItem } from './ui/Primitives';

const iconMap = {
  PhoneCall,
  Layers,
  Send,
  TrendingUp,
};

export default function ProcessSection() {
  const { process } = siteContent;

  return (
    <section
      id="process"
      className="bg-[#050816] py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)]"
    >
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow={process.eyebrow}
          heading={process.heading}
          subtext={process.subtext}
        />

        <div className="relative">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#06B6D4]/40 via-[#22D3EE]/50 to-[#A3E635]/40"
          />

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          >
            {process.steps.map((step) => {
              const Icon = iconMap[step.icon] || PhoneCall;
              return (
                <motion.li key={step.number} variants={staggerItem} className="relative">
                  <Card className="p-6 h-full flex flex-col items-start">
                    <div className="flex items-center justify-between w-full mb-5">
                      <div className="h-12 w-12 rounded-full bg-[#0A0F24] border border-[rgba(34,211,238,0.35)] flex items-center justify-center text-[#22D3EE] shadow-cyan-glow">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-heading text-xs font-bold tracking-[0.18em] text-[#94A3B8]">
                        STEP {step.number}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#CBD5E1]">{step.description}</p>
                  </Card>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
