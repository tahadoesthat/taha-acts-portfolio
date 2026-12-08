import React from 'react';
import {
  Globe,
  CalendarCheck,
  ShieldCheck,
  Clock,
  MapPin,
  BarChart3,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { Card, SectionHeader, staggerContainer, staggerItem } from './ui/Primitives';

const iconMap = {
  Globe,
  CalendarCheck,
  ShieldCheck,
  Clock,
  MapPin,
  BarChart3,
};

export default function IncludedSection() {
  const { included } = siteContent;

  return (
    <section
      id="services"
      className="bg-[#0A0F24] py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)]"
    >
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow={included.eyebrow}
          heading={included.heading}
          subtext={included.subtext}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {included.items.map((item) => {
            const Icon = iconMap[item.icon] || Globe;
            return (
              <motion.div key={item.title} variants={staggerItem}>
                <Card className="p-6 h-full flex flex-col">
                  <div className="h-11 w-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-[#22D3EE] mb-5">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#CBD5E1]">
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
