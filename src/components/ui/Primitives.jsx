import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { siteContent } from '../../data/siteContent';

export function LogoMark({ className = 'h-9 w-9' }) {
  const [imgFailed, setImgFailed] = useState(false);
  // SVG ids must be unique when the logo is rendered more than once.
  const gradientId = `taLogoGrad-${useId().replace(/:/g, '')}`;

  if (!imgFailed && siteContent.brand.logoPath) {
    return (
      <img
        src={siteContent.brand.logoPath}
        alt="Taha Acts monogram logo"
        className={`${className} object-contain`}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Taha Acts monogram logo"
      role="img"
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="6" x2="44" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="40%" stopColor="#22D3EE" />
          <stop offset="75%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#A3E635" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill="#0A0F24"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
      />
      <path
        d="M11 16H25M18 16V33M27 33L32.5 16L38 33M29 27.5H36"
        stroke={`url(#${gradientId})`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2.5 rounded-full min-h-[48px] px-6 font-heading text-sm font-semibold tracking-wide transition-all duration-200 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary:
      'bg-[#06B6D4] text-[#031018] shadow-cyan-glow hover:bg-[#22D3EE] hover:-translate-y-0.5 hover:shadow-cyan-glow-lg',
    secondary:
      'bg-white/[0.04] text-[#F8FAFC] border border-[rgba(34,211,238,0.22)] hover:border-[rgba(34,211,238,0.5)] hover:bg-white/[0.08] hover:-translate-y-0.5',
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}

export function Card({ children, className = '', interactive = true }) {
  return (
    <div
      className={`rounded-[20px] bg-white/[0.03] border border-[rgba(34,211,238,0.15)] backdrop-blur-sm ${
        interactive
          ? 'transition-all duration-200 hover:border-[rgba(34,211,238,0.4)] hover:-translate-y-1 hover:shadow-card-hover'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Chip({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-[#0A0F24]/90 border border-[rgba(34,211,238,0.18)] px-4 py-2 text-xs sm:text-sm font-medium text-[#CBD5E1] ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionHeader({ eyebrow, heading, subtext, align = 'center' }) {
  const alignClasses =
    align === 'left'
      ? 'text-left items-start'
      : 'text-center items-center mx-auto';

  return (
    <div className={`flex flex-col max-w-2xl mb-12 lg:mb-14 ${alignClasses}`}>
      {eyebrow && <span className="eyebrow-label mb-3">{eyebrow}</span>}
      <h2 className="text-[#F8FAFC]">{heading}</h2>
      {subtext && (
        <p className="mt-4 text-base sm:text-lg text-[#94A3B8] max-w-[65ch]">
          {subtext}
        </p>
      )}
    </div>
  );
}

export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: 'easeOut' },
  },
};
