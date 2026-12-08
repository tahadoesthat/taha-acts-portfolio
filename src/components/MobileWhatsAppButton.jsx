import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { siteContent } from '../data/siteContent';

export default function MobileWhatsAppButton() {
  const [hidden, setHidden] = useState(false);
  const { brand, hero } = siteContent;

  useEffect(() => {
    const contactEl = document.getElementById('contact');
    const footerEl = document.getElementById('site-footer');
    const targets = [contactEl, footerEl].filter(Boolean);
    if (targets.length === 0) return;

    const visibleSet = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        });
        setHidden(visibleSet.size > 0);
      },
      { threshold: 0.05 }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;

  const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    hero.whatsappGreeting
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Taha Acts on WhatsApp"
      className="md:hidden fixed bottom-5 right-4 z-40 inline-flex items-center gap-2 rounded-full min-h-[48px] px-5 bg-[#06B6D4] text-[#031018] font-heading text-xs font-bold uppercase tracking-wider shadow-cyan-glow-lg active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816]"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
