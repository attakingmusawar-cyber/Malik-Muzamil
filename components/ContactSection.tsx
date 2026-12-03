'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  MapPin,
  Copy,
  Check,
  Send,
  AlertCircle,
  ExternalLink,
  Linkedin,
  Globe,
  MessageCircle,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/portfolio-data';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [validatedResult, setValidatedResult] = useState<{
    message: string;
    mailtoUrl: string;
    formattedText: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const validateClient = (): ValidationErrors => {
    const next: ValidationErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setValidatedResult(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setServerError(
          data.message || 'Please check the form fields and try again.'
        );
        return;
      }

      setValidatedResult({
        message: data.message,
        mailtoUrl: data.mailtoUrl,
        formattedText: data.formattedText,
      });
    } catch {
      setServerError(
        'Network error while validating your inquiry. Please contact Muzamil directly via email or phone.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocialPlaceholderClick = (platform: string) => {
    setSocialNotice(
      `${platform} profile URL has not been added yet. Please reach out directly via email (${PERSONAL_INFO.email}) or phone (${PERSONAL_INFO.phone}).`
    );
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="text-sm font-medium text-[#B46AFF] mb-2">
            08. Direct Communication
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
            Let&apos;s Work Together
          </h2>
          <p className="mt-3 text-base text-[#B7B1C8] max-w-2xl">
            Have an opportunity or project in mind? Let&apos;s connect and
            discuss how I can contribute to your business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Contact Details & Quick Actions */}
          <div className="lg:col-span-5 space-y-5">
            {/* Phone Card */}
            <div className="rounded-2xl bg-[#100B20]/85 border border-white/10 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#8B3DFF]/15 border border-[#B46AFF]/30 flex items-center justify-center text-[#B46AFF] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#B7B1C8]">Phone Number</p>
                    <p className="mt-1 font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
                      {PERSONAL_INFO.phone}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', PERSONAL_INFO.phone)}
                  aria-label="Copy phone number"
                  className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-[#B7B1C8] hover:text-white transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-[#B46AFF]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-white/[0.08]">
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/[0.05] hover:bg-[#8B3DFF]/20 border border-white/10 hover:border-[#B46AFF]/50 transition-all min-h-[42px]"
                >
                  <Phone className="w-4 h-4 text-[#B46AFF]" />
                  <span>Call {PERSONAL_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="rounded-2xl bg-[#100B20]/85 border border-white/10 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#8B3DFF]/15 border border-[#B46AFF]/30 flex items-center justify-center text-[#B46AFF] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#B7B1C8]">Email Address</p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-white break-all">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('email', PERSONAL_INFO.email)}
                  aria-label="Copy email address"
                  className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-[#B7B1C8] hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#B46AFF]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-white/[0.08]">
                <a
                  href={PERSONAL_INFO.emailHref}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] hover:from-[#9B55FF] hover:to-[#7E6EFF] shadow-[0_0_22px_rgba(139,61,255,0.4)] transition-all min-h-[42px]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Email</span>
                </a>
              </div>
            </div>

            {/* Location & Social Placeholders */}
            <div className="rounded-2xl bg-[#100B20]/85 border border-white/10 p-5 sm:p-6">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#8B3DFF]/15 border border-[#B46AFF]/30 flex items-center justify-center text-[#B46AFF] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#B7B1C8]">Location</p>
                  <p className="mt-0.5 text-base font-semibold text-white">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-white/[0.08]">
                <p className="text-xs text-[#B7B1C8] mb-3">
                  Social Profile Placeholders
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSocialPlaceholderClick('LinkedIn')}
                    aria-label="LinkedIn profile placeholder"
                    className="w-11 h-11 rounded-xl bg-white/[0.04] hover:bg-[#8B3DFF]/20 border border-white/10 hover:border-[#B46AFF]/50 text-[#B7B1C8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Linkedin className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialPlaceholderClick('Messaging')}
                    aria-label="Messaging profile placeholder"
                    className="w-11 h-11 rounded-xl bg-white/[0.04] hover:bg-[#8B3DFF]/20 border border-white/10 hover:border-[#B46AFF]/50 text-[#B7B1C8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialPlaceholderClick('Portfolio Network')}
                    aria-label="Portfolio network placeholder"
                    className="w-11 h-11 rounded-xl bg-white/[0.04] hover:bg-[#8B3DFF]/20 border border-white/10 hover:border-[#B46AFF]/50 text-[#B7B1C8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Globe className="w-5 h-5" />
                  </button>
                </div>

                {socialNotice && (
                  <p className="mt-3 text-xs text-[#E5D4FF] leading-relaxed bg-[#8B3DFF]/10 border border-[#B46AFF]/25 rounded-lg p-3">
                    {socialNotice}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#100B20]/90 border border-[#B46AFF]/20 p-6 sm:p-8 shadow-[0_12px_40px_rgba(7,5,16,0.6)] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-[#070510]/85 border border-white/15 focus:border-[#B46AFF] px-4 py-3 text-sm text-white placeholder:text-[#B7B1C8]/50 focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]/40 transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#070510]/85 border border-white/15 focus:border-[#B46AFF] px-4 py-3 text-sm text-white placeholder:text-[#B7B1C8]/50 focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]/40 transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) {
                      setErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                  placeholder="Amazon PPC Campaign Role / HR Opportunity"
                  className="w-full rounded-xl bg-[#070510]/85 border border-white/15 focus:border-[#B46AFF] px-4 py-3 text-sm text-white placeholder:text-[#B7B1C8]/50 focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]/40 transition-colors"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Share details about your opportunity, team, or campaign requirements..."
                  className="w-full rounded-xl bg-[#070510]/85 border border-white/15 focus:border-[#B46AFF] px-4 py-3 text-sm text-white placeholder:text-[#B7B1C8]/50 focus:outline-none focus:ring-2 focus:ring-[#8B3DFF]/40 transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 flex items-start gap-3 text-sm text-rose-200"
                >
                  <AlertCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
                  <span>{serverError}</span>
                </div>
              )}

              {validatedResult && (
                <div
                  role="status"
                  className="rounded-xl bg-[#8B3DFF]/12 border border-[#B46AFF]/40 p-4 sm:p-5 space-y-3 text-sm"
                >
                  <div className="flex items-start gap-2.5 text-[#E5D4FF]">
                    <Check className="w-5 h-5 text-[#B46AFF] shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{validatedResult.message}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={validatedResult.mailtoUrl}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] hover:from-[#9B55FF] hover:to-[#7E6EFF] transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('inquiry', validatedResult.formattedText)
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 transition-colors cursor-pointer"
                    >
                      {copiedField === 'inquiry' ? (
                        <Check className="w-4 h-4 text-[#B46AFF]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                      <span>
                        {copiedField === 'inquiry'
                          ? 'Copied Inquiry'
                          : 'Copy Message'}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#B7B1C8]">
                  Direct response via {PERSONAL_INFO.email}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] hover:from-[#9B55FF] hover:to-[#7E6EFF] disabled:opacity-60 shadow-[0_0_26px_rgba(139,61,255,0.45)] hover:shadow-[0_0_36px_rgba(180,106,255,0.65)] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Validating...' : 'Prepare Inquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
