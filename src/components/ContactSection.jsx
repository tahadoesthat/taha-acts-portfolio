import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { Card, SectionHeader, Reveal } from './ui/Primitives';
import EnquiryForm from './EnquiryForm';

export default function ContactSection({ selectedPackageId }) {
  const { contact, brand } = siteContent;

  return (
    <section
      id="contact"
      className="bg-[#0A0F24] py-16 lg:py-24 border-b border-[rgba(34,211,238,0.08)]"
    >
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow={contact.eyebrow}
          heading={contact.heading}
          subtext={contact.subtext}
        />

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <Card interactive={false} className="lg:col-span-7 p-6 sm:p-8">
            <EnquiryForm selectedPackageId={selectedPackageId} idPrefix="contact" />
          </Card>

          {/* Direct Contact Details */}
          <Card interactive={false} className="lg:col-span-5 p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-heading text-xl font-semibold text-[#F8FAFC]">
                {contact.detailsTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
                {contact.detailsSubtext}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-white/10">
              <a
                href={`https://wa.me/${brand.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3 -mx-3 rounded-xl hover:bg-white/[0.04] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="h-11 w-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-[#22D3EE] shrink-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-heading uppercase tracking-wider text-[#94A3B8]">
                    Phone / WhatsApp
                  </span>
                  <span className="text-base font-medium text-[#F8FAFC]">
                    {brand.phone}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-4 p-3 -mx-3 rounded-xl hover:bg-white/[0.04] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="h-11 w-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-[#22D3EE] shrink-0">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-heading uppercase tracking-wider text-[#94A3B8]">
                    Email
                  </span>
                  <span className="text-base font-medium text-[#F8FAFC]">
                    {brand.email}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-3 -mx-3">
                <div className="h-11 w-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-[#22D3EE] shrink-0">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-heading uppercase tracking-wider text-[#94A3B8]">
                    Location
                  </span>
                  <span className="text-base font-medium text-[#F8FAFC]">
                    {brand.location}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
