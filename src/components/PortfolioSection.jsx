import React from 'react';
import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { Card, SectionHeader, staggerContainer, staggerItem } from './ui/Primitives';

export default function PortfolioSection() {
  const { portfolio } = siteContent;

  return (
    <section className="bg-[#0A0F24] py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)]">
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow={portfolio.eyebrow}
          heading={portfolio.heading}
          subtext={portfolio.subtext}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolio.items.map((item, idx) => (
            <motion.div key={item.id} variants={staggerItem}>
              <Card className="overflow-hidden h-full flex flex-col">
                {/* Abstract placeholder visual */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${item.accent} bg-[#050816] border-b border-[rgba(34,211,238,0.12)] p-5 flex flex-col justify-between`}
                  role="img"
                  aria-label={`Abstract layout preview for ${item.title}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-full bg-[#0A0F24]/90 border border-[rgba(34,211,238,0.25)] px-3 py-1 text-[11px] font-heading font-semibold uppercase tracking-wider text-[#22D3EE]">
                      {item.tag}
                    </span>
                    <span className="font-heading text-xs text-[#94A3B8]">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Abstract wireframe bars */}
                  <div className="space-y-2.5">
                    <div className="h-3 w-2/3 rounded-full bg-white/15" />
                    <div className="h-2.5 w-1/2 rounded-full bg-white/10" />
                    <div className="flex gap-2 pt-1">
                      <div className="h-6 w-16 rounded-full bg-cyan-400/30" />
                      <div className="h-6 w-14 rounded-full bg-white/10" />
                    </div>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#CBD5E1]">{item.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
