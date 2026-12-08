import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { SectionHeader, Reveal } from './ui/Primitives';

export default function FaqSection() {
  const { faq } = siteContent;
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="bg-[#050816] py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)]">
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow={faq.eyebrow}
          heading={faq.heading}
          subtext={faq.subtext}
        />

        <Reveal className="max-w-3xl mx-auto space-y-3.5">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const btnId = `faq-btn-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <div
                key={item.question}
                className={`rounded-[20px] border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-white/[0.05] border-[rgba(34,211,238,0.35)]'
                    : 'bg-white/[0.03] border-[rgba(34,211,238,0.15)] hover:border-[rgba(34,211,238,0.3)]'
                }`}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                    className="w-full min-h-[56px] px-6 py-4 flex items-center justify-between gap-4 text-left font-heading text-base sm:text-lg font-semibold text-[#F8FAFC] rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`h-8 w-8 rounded-full border border-[rgba(34,211,238,0.25)] flex items-center justify-center shrink-0 text-[#22D3EE] transition-transform duration-200 ${
                        isOpen ? 'rotate-45 bg-cyan-400/10' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#CBD5E1] max-w-[65ch]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
