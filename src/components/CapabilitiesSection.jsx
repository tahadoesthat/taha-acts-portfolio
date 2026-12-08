import React from 'react';
import { Code2, CloudCog, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { Card, SectionHeader, staggerContainer, staggerItem } from './ui/Primitives';

const iconMap = {
  Code2,
  CloudCog,
  Sparkles,
};

export default function CapabilitiesSection() {
  const { capabilities } = siteContent;

  return (
    <section className="bg-[#0A0F24] py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)]">
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow={capabilities.eyebrow}
          heading={capabilities.heading}
          subtext={capabilities.subtext}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {capabilities.items.map((item) => {
            const Icon = iconMap[item.icon] || Code2;
            return (
              <motion.div key={item.title} variants={staggerItem}>
                <Card className="p-7 h-full flex flex-col">
                  <div className="h-12 w-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-[#22D3EE] mb-6">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#CBD5E1]">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
