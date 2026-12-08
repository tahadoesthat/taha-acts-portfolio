import React, { useState, useEffect } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { sendQuery } from '../lib/discord';
import { Button } from './ui/Primitives';

const inputBase =
  'w-full min-h-[48px] rounded-xl bg-[#050816] border px-4 text-sm sm:text-base text-[#F8FAFC] placeholder:text-[#94A3B8]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400';
const labelBase =
  'block font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#CBD5E1] mb-2';

export default function EnquiryForm({
  selectedPackage,
  idPrefix = 'enquiry',
  onSuccess,
}) {
  const { contact } = siteContent;

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    businessName: '',
    packageName: contact.packageOptions[1], // Default to Growth
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error' | 'submitError'

  useEffect(() => {
    if (selectedPackage) {
      setFormData((prev) => ({ ...prev, packageName: selectedPackage }));
    }
  }, [selectedPackage]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.contact.trim()) {
      nextErrors.contact = 'Please enter a number or email so we can reach you.';
    }
    if (!formData.packageName) {
      nextErrors.packageName = 'Please select a package.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      nextErrors.message = 'Please share a short note (at least 8 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    if (!validate()) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      await sendQuery({
        name: formData.name,
        contact: formData.contact,
        businessName: formData.businessName,
        packageName: formData.packageName,
        message: formData.message,
      });
      setStatus('success');
      setFormData((prev) => ({
        ...prev,
        name: '',
        contact: '',
        businessName: '',
        message: '',
      }));
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error('Failed to send query:', err);
      setStatus('submitError');
    }
  };

  const fieldClasses = (hasError) =>
    `${inputBase} ${
      hasError
        ? 'border-rose-400/70'
        : 'border-[rgba(34,211,238,0.2)] focus:border-cyan-400'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelBase}>
            Your Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Ayesha Khan"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            className={fieldClasses(errors.name)}
          />
          {errors.name && (
            <p id={`${idPrefix}-name-error`} className="mt-1.5 text-xs text-rose-300">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-contact`} className={labelBase}>
            Contact *
          </label>
          <input
            id={`${idPrefix}-contact`}
            name="contact"
            type="text"
            autoComplete="tel"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Number/Email"
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? `${idPrefix}-contact-error` : undefined}
            className={fieldClasses(errors.contact)}
          />
          {errors.contact && (
            <p id={`${idPrefix}-contact-error`} className="mt-1.5 text-xs text-rose-300">
              {errors.contact}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${idPrefix}-business`} className={labelBase}>
            Business Name{' '}
            <span className="font-body normal-case tracking-normal text-[#94A3B8]">
              (optional)
            </span>
          </label>
          <input
            id={`${idPrefix}-business`}
            name="businessName"
            type="text"
            autoComplete="organization"
            value={formData.businessName}
            onChange={handleChange}
            placeholder="e.g. Studio Bloom"
            className={fieldClasses(false)}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-package`} className={labelBase}>
            Package *
          </label>
          <select
            id={`${idPrefix}-package`}
            name="packageName"
            value={formData.packageName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.packageName)}
            className={fieldClasses(errors.packageName)}
          >
            {contact.packageOptions.map((option) => (
              <option key={option} value={option} className="bg-[#0A0F24] text-[#F8FAFC]">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className={labelBase}>
          Tell us about your business *
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="What do you sell or offer, and when would you like to launch?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
          className={`w-full rounded-xl bg-[#050816] border p-4 text-sm sm:text-base text-[#F8FAFC] placeholder:text-[#94A3B8]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
            errors.message
              ? 'border-rose-400/70'
              : 'border-[rgba(34,211,238,0.2)] focus:border-cyan-400'
          }`}
        />
        {errors.message && (
          <p id={`${idPrefix}-message-error`} className="mt-1.5 text-xs text-rose-300">
            {errors.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl bg-rose-500/10 border border-rose-400/30 px-4 py-3 text-sm text-rose-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          <span>Please fix the highlighted fields above before sending.</span>
        </div>
      )}

      {status === 'submitError' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl bg-rose-500/10 border border-rose-400/30 px-4 py-3 text-sm text-rose-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-300" aria-hidden="true" />
          <span>
            Something went wrong sending your message. Please try again, or reach us directly
            on WhatsApp or email.
          </span>
        </div>
      )}

      {status === 'success' && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 px-4 py-3 text-sm text-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
          <span>Thanks! Your enquiry is on its way — we'll get back to you soon.</span>
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={status === 'submitting'}
        className="w-full sm:w-auto"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
}
