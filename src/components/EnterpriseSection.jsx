import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { enterpriseTier } from '../data/pricingTiers';
import { Button, Reveal } from './ui/Primitives';

export default function EnterpriseSection({ onOpenEnquiry }) {
  const { enterprise } = siteContent;

  const handleBook = () => {
    if (onOpenEnquiry) {
      onOpenEnquiry(enterpriseTier.id);
    }
  };

  return (
    <section className="bg-[#0A0F24] py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)]">
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="rounded-[20px] p-[1px] bg-gradient-to-r from-[#06B6D4] via-[#22D3EE] to-[#A3E635]">
            <div className="rounded-[19px] bg-[#050816] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="eyebrow-label block mb-3">{enterprise.eyebrow}</span>
                <h2 className="text-[#F8FAFC]">{enterprise.title}</h2>
                <div className="mt-3 flex flex-wrap items-baseline gap-3">
                  <span className="font-heading text-2xl sm:text-3xl font-bold text-gradient-accent">
                    {enterprise.price}
                  </span>
                  <span className="text-sm text-[#94A3B8]">{enterprise.terms}</span>
                </div>
                <p className="mt-4 text-base text-[#CBD5E1] max-w-[65ch]">
                  {enterprise.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {enterprise.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <Check
                        className="h-4 w-4 text-[#22D3EE] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex lg:justify-end">
                <Button
                  variant="primary"
                  onClick={handleBook}
                  className="w-full sm:w-auto"
                >
                  {enterprise.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
