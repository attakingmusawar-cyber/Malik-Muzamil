'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Eye, FileText, X } from 'lucide-react';
import { PROFILE_MEDIA, PERSONAL_INFO } from '@/lib/portfolio-data';

export function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [cvImgBroken, setCvImgBroken] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="resume"
      className="relative z-10 py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-gradient-to-br from-[#100B20] via-[#130C27] to-[#0B0718] border border-[#B46AFF]/25 p-8 sm:p-12 shadow-[0_18px_60px_rgba(7,5,16,0.75)] relative overflow-hidden"
        >
          {/* Subtle corner radial accent */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(139,61,255,0.22) 0%, transparent 70%)',
              filter: 'blur(32px)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#B46AFF] mb-2">
                07. Curriculum Vitae
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
                My Professional Resume
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#B7B1C8] leading-relaxed max-w-2xl">
                Explore my professional background, experience, qualifications,
                and skills.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE_MEDIA.downloadableCvPdf}
                  download="Muzamil_Mudassar_CV.pdf"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] hover:from-[#9B55FF] hover:to-[#7E6EFF] shadow-[0_0_28px_rgba(139,61,255,0.5)] hover:shadow-[0_0_40px_rgba(180,106,255,0.75)] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download My CV</span>
                </a>

                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-medium text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-[#B46AFF]/50 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
                >
                  <Eye className="w-4 h-4 text-[#B46AFF]" />
                  <span>Preview Original CV</span>
                </button>
              </div>
            </div>

            {/* Right: Clean CV Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#070510]/70 border border-white/10 p-6 space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-[#8B3DFF]/20 border border-[#B46AFF]/30 flex items-center justify-center text-[#B46AFF] shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      Muzamil_Mudassar_CV.pdf
                    </p>
                    <p className="text-xs text-[#B7B1C8]">
                      Official Curriculum Vitae · A4 PDF
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#B7B1C8]">Candidate</span>
                    <span className="font-medium text-white">
                      {PERSONAL_INFO.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#B7B1C8]">Focus Areas</span>
                    <span className="font-medium text-white text-right">
                      Amazon PPC &amp; HR Ops
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#B7B1C8]">Qualification</span>
                    <span className="font-medium text-white">
                      {PERSONAL_INFO.qualification}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#B7B1C8]">Location</span>
                    <span className="font-medium text-white">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Original CV Preview Lightbox */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#070510]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setPreviewOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Original Curriculum Vitae Preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl bg-[#100B20] border border-[#B46AFF]/35 shadow-[0_24px_80px_rgba(7,5,16,0.9)] overflow-hidden flex flex-col max-h-[92vh]"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                    Muzamil Mudassar — Curriculum Vitae
                  </h3>
                  <p className="text-xs text-[#B7B1C8]">
                    Uploaded Original Document Preview
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={PROFILE_MEDIA.downloadableCvPdf}
                    download="Muzamil_Mudassar_CV.pdf"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] hover:from-[#9B55FF] hover:to-[#7E6EFF] whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    aria-label="Close CV preview"
                    className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 overflow-y-auto flex justify-center bg-[#070510]/60">
                {!cvImgBroken ? (
                  <img
                    src={PROFILE_MEDIA.originalCvImageSrc}
                    alt="Muzamil Mudassar Original Curriculum Vitae"
                    referrerPolicy="no-referrer"
                    onError={() => setCvImgBroken(true)}
                    className="w-full max-w-xl rounded-xl border border-white/10 shadow-2xl object-contain"
                  />
                ) : (
                  <div className="py-16 text-center text-sm text-[#B7B1C8]">
                    Preview image unavailable. Please use the Download PDF
                    button above.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
