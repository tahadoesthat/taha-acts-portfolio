import React from 'react';
import { siteContent } from '../data/siteContent';
import { Chip, SectionHeader, Reveal } from './ui/Primitives';

export default function TechStackSection() {
  const { techStack } = siteContent;

  return (
    <section
      id="tech-stack"
      className="bg-[#050816] py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)] overflow-hidden"
    >
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow={techStack.eyebrow}
          heading={techStack.heading}
          subtext={techStack.subtext}
        />

        {/* Mobile & Tablet: clean wrapping row; also used when reduced-motion is preferred */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-3 lg:hidden">
            {techStack.items.map((item) => (
              <Chip key={item} className="px-5 py-2.5 text-sm font-heading">
                <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                {item}
              </Chip>
            ))}
          </div>

          {/* Desktop: subtle marquee that pauses on hover and stops for reduced motion */}
          <div className="hidden lg:block relative overflow-hidden py-2 group">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050816] to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050816] to-transparent z-10"
            />
            <div className="flex w-max gap-4 animate-marquee group-hover:[animation-play-state:paused]">
              {[...techStack.items, ...techStack.items].map((item, idx) => (
                <Chip
                  key={`${item}-${idx}`}
                  className="px-6 py-3 text-sm font-heading shrink-0"
                >
                  <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                  {item}
                </Chip>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
