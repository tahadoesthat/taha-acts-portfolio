import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

export default function EnquiryModal({ open, onClose, selectedPackage }) {
  const panelRef = useRef(null);
  const previouslyFocused = useRef(null);

  // Close on Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  // Lock body scroll and move focus into the dialog while open.
  useEffect(() => {
    if (!open) return undefined;

    previouslyFocused.current = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const firstField = panelRef.current?.querySelector(
        'input, select, textarea'
      );
      (firstField || panelRef.current)?.focus();
    }, 50);

    return () => {
      document.body.style.overflow = overflow;
      window.clearTimeout(focusTimer);
      if (previouslyFocused.current instanceof HTMLElement) {
        previouslyFocused.current.focus();
      }
    };
  }, [open]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="enquiry-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center overflow-y-auto p-4 sm:p-6"
        >
          <div
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            key="enquiry-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative w-full max-w-2xl my-4 sm:my-8 rounded-[20px] border border-[rgba(34,211,238,0.28)] bg-[#0A0F24] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="eyebrow-label block mb-2">GET STARTED</span>
                <h2
                  id="enquiry-modal-title"
                  className="font-heading text-xl sm:text-2xl font-semibold text-[#F8FAFC]"
                >
                  Send us an enquiry
                </h2>
                <p className="mt-2 text-sm text-[#94A3B8]">
                  Tell us about your project and the best way to reach you.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry form"
                className="shrink-0 inline-flex items-center justify-center h-10 w-10 rounded-full border border-[rgba(34,211,238,0.2)] bg-white/[0.04] text-[#F8FAFC] hover:border-[rgba(34,211,238,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <EnquiryForm selectedPackage={selectedPackage} idPrefix="modal" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
