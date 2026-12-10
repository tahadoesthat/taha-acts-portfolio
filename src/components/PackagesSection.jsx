import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteContent } from '../data/siteContent';
import { pricingTiers } from '../data/pricingTiers';
import {
  Button,
  SectionHeader,
  staggerContainer,
  staggerItem,
} from './ui/Primitives';

const TERMS = [
  {
    value: 'monthly',
    label: 'Monthly',
    suffix: '/mo',
    billingNote: 'Billed monthly',
    microNote: '6-month minimum commitment',
  },
  {
    value: 'six-month',
    label: '6 months',
    suffix: '/mo',
    billingNote: 'Billed as a 6-month commitment',
    microNote: 'Setup included with 6-month plan',
  },
];

export default function PackagesSection({ onOpenEnquiry }) {
  const { packages } = siteContent;
  const [term, setTerm] = useState('monthly');

  const activeTerm = TERMS.find((option) => option.value === term) ?? TERMS[0];
  const isSixMonth = term === 'six-month';

  const handleEnquire = (tier) => {
    if (onOpenEnquiry) {
      onOpenEnquiry(tier.packageLabel);
      return;
    }
    const contact = document.getElementById('contact');
    if (contact) contact.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="packages"
      className="bg-[#050816] bg-network-mesh py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)]"
    >
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow={packages.eyebrow}
          heading={packages.heading}
          subtext={packages.subtext}
        />

        {/* Commitment toggle */}
        <div className="flex justify-center mb-10">
          <div
            role="group"
            aria-label="Plan term"
            className="inline-flex items-center gap-1 rounded-full border border-[rgba(34,211,238,0.22)] bg-white/[0.04] p-1"
          >
            {TERMS.map((option) => {
              const isActive = option.value === term;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setTerm(option.value)}
                  aria-pressed={isActive}
                  className={`rounded-full px-5 py-2 font-heading text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive
                      ? 'bg-[#06B6D4] text-[#031018]'
                      : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch"
        >
          {pricingTiers.map((tier) => {
            const isFeatured = tier.featured;

            return (
              <motion.div
                key={tier.id}
                variants={staggerItem}
                className={`flex flex-col ${
                  isFeatured ? 'order-first lg:order-none lg:-translate-y-3' : ''
                }`}
              >
                <div
                  className={`relative flex-1 flex flex-col rounded-[20px] p-[1px] transition-all duration-200 hover:-translate-y-1 ${
                    isFeatured
                      ? 'bg-gradient-accent shadow-cyan-glow'
                      : 'bg-[rgba(34,211,238,0.15)] hover:bg-[rgba(34,211,238,0.4)] hover:shadow-card-hover'
                  }`}
                >
                  <div className="flex-1 flex flex-col rounded-[19px] bg-[#0A0F24] p-7 sm:p-8">
                    {/* Header row */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#22D3EE]">
                        {tier.name}
                      </span>
                      {tier.popularBadge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gradient-accent px-3 py-1 text-[11px] font-heading font-bold uppercase tracking-wider text-[#031018]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          {tier.popularBadge}
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-medium text-[#CBD5E1]">
                      {tier.description}
                    </p>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-heading text-4xl sm:text-5xl font-bold text-[#F8FAFC]">
                        {tier.price}
                      </span>
                      <span className="text-base text-[#94A3B8]">
                        {activeTerm.suffix}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {activeTerm.billingNote}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2.5 pb-6 border-b border-white/10">
                      {isSixMonth ? (
                        <span className="text-sm text-[#94A3B8] line-through">
                          {tier.setupPrice} setup
                        </span>
                      ) : (
                        <span className="text-sm text-[#E2E8F0]">
                          {tier.setupPrice} one-time setup
                        </span>
                      )}
                      <span className="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                        {isSixMonth ? 'Included with 6-month plan' : tier.setupBadge}
                      </span>
                    </div>

                    {/* Features */}
                    <ul className="mt-6 space-y-3 flex-1">
                      {tier.features.map((feature) => (
                        <li
                          key={feature.text}
                          className={`flex items-start gap-3 text-sm ${
                            feature.isPlus
                              ? 'rounded-xl bg-cyan-400/10 border border-cyan-400/25 px-3 py-2.5 text-[#F8FAFC] font-medium'
                              : 'text-[#CBD5E1] px-1'
                          }`}
                        >
                          <Check
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              feature.isPlus ? 'text-[#A3E635]' : 'text-[#22D3EE]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feature.text}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="mt-8 pt-2">
                      <Button
                        variant={isFeatured ? 'primary' : 'secondary'}
                        onClick={() => handleEnquire(tier)}
                        aria-label={`Enquire about ${tier.name}`}
                        className="w-full"
                      >
                        {tier.ctaLabel}
                      </Button>
                      <p className="mt-3 text-center text-xs text-[#64748B]">
                        No online payment. We&apos;ll send an invoice after a quick consultation.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="mt-8 text-center text-sm text-[#94A3B8]">
          {packages.microcopy}
        </p>
      </div>
    </section>
  );
}