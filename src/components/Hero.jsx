import React from 'react';
import { ArrowRight, MessageCircle, Check } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { Button, Chip, Reveal } from './ui/Primitives';

export default function Hero() {
  const { hero, brand } = siteContent;
  const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    hero.whatsappGreeting
  )}`;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#050816] bg-network-mesh py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)]"
    >
      {/* Soft ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative max-w-container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left copy */}
        <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
          <Reveal>
            <span className="eyebrow-label inline-block mb-4">{hero.eyebrow}</span>
            <h1 className="text-[#F8FAFC]">
              {hero.headingPrefix}{' '}
              <span className="text-gradient-accent">{hero.headingAccent}</span>{' '}
              {hero.headingSuffix}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#CBD5E1] max-w-[65ch]">
              {hero.subtext}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <Button href="#packages" variant="primary" className="w-full sm:w-auto">
                {hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                {hero.secondaryCta}
              </Button>
            </div>

            <div
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
              aria-label="Key plan highlights"
            >
              {hero.trustChips.map((chip) => (
                <Chip key={chip}>
                  <Check className="h-3.5 w-3.5 text-[#22D3EE] shrink-0" aria-hidden="true" />
                  <span>{chip}</span>
                </Chip>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right abstract glass mockup stack (desktop) */}
        <div className="hidden lg:block lg:col-span-5" aria-hidden="true">
          <div className="relative mx-auto max-w-[440px] h-[420px] animate-float-slow">
            {/* Background Website Card */}
            <div className="absolute top-0 left-0 right-8 rounded-[20px] border border-[rgba(34,211,238,0.22)] bg-[#0A0F24]/90 backdrop-blur-xl p-5 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-500/50" />
                </div>
                <div className="h-2.5 w-28 rounded-full bg-white/10" />
              </div>
              <div className="mt-5 space-y-3">
                <div className="h-3 w-20 rounded-full bg-cyan-400/40" />
                <div className="h-5 w-3/4 rounded-md bg-white/15" />
                <div className="h-3 w-5/6 rounded-md bg-white/10" />
                <div className="pt-2 flex gap-2">
                  <div className="h-8 w-24 rounded-full bg-[#06B6D4]/80" />
                  <div className="h-8 w-20 rounded-full border border-cyan-400/30 bg-white/5" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="h-14 rounded-xl bg-white/[0.04] border border-white/10" />
                <div className="h-14 rounded-xl bg-white/[0.04] border border-white/10" />
                <div className="h-14 rounded-xl bg-white/[0.04] border border-white/10" />
              </div>
            </div>

            {/* Social Post Card */}
            <div className="absolute bottom-6 right-0 w-[230px] rounded-[20px] border border-[rgba(34,211,238,0.28)] bg-[#0A0F24]/95 backdrop-blur-xl p-4 shadow-card-hover">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="h-7 w-7 rounded-full bg-gradient-accent shrink-0" />
                <div className="space-y-1 flex-1">
                  <div className="h-2.5 w-20 rounded-full bg-white/20" />
                  <div className="h-2 w-12 rounded-full bg-white/10" />
                </div>
                <span className="text-[10px] font-heading font-semibold uppercase tracking-wider text-[#22D3EE]">
                  Daily
                </span>
              </div>
              <div className="h-28 rounded-xl bg-gradient-to-br from-cyan-500/20 via-emerald-500/10 to-transparent border border-cyan-400/20 flex items-center justify-center">
                <div className="h-10 w-10 rounded-full border border-cyan-300/40 bg-cyan-400/15" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="h-2 w-24 rounded-full bg-white/15" />
                <div className="h-2 w-8 rounded-full bg-emerald-400/50" />
              </div>
            </div>

            {/* Brand Palette Card */}
            <div className="absolute bottom-0 left-4 w-[210px] rounded-[20px] border border-[rgba(34,211,238,0.22)] bg-[#050816]/95 backdrop-blur-xl p-4 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-heading font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
                  Brand Kit
                </span>
                <span className="font-heading text-xs font-bold text-[#F8FAFC]">Aa Bb</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <div className="h-7 rounded-lg bg-[#06B6D4]" />
                <div className="h-7 rounded-lg bg-[#22D3EE]" />
                <div className="h-7 rounded-lg bg-[#22C55E]" />
                <div className="h-7 rounded-lg bg-[#A3E635]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
