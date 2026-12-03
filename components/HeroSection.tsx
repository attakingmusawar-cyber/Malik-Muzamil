'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Download,
  Mail,
  TrendingUp,
  Users,
  Target,
  Briefcase,
} from 'lucide-react';
import {
  HERO_TITLES,
  HERO_FLOATING_TAGS,
  PROFILE_MEDIA,
} from '@/lib/portfolio-data';

export function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % HERO_TITLES.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  const floatingIcons = [TrendingUp, Briefcase, Users, Target];

  return (
    <section
      id="home"
      className="relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Side: Typographic Hierarchy & Primary CTAs */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-medium tracking-wide text-[#B46AFF] mb-4">
              Welcome to my professional portfolio
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance] max-w-2xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-white via-[#E5D4FF] to-[#B46AFF] bg-clip-text text-transparent">
                Muzamil Mudassar
              </span>
              .
            </h1>

            {/* Animated Professional Title */}
            <div className="mt-4 h-10 sm:h-11 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={HERO_TITLES[titleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-xl sm:text-2xl font-semibold text-[#B46AFF]"
                >
                  {HERO_TITLES[titleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-5 text-base sm:text-lg text-[#B7B1C8] leading-relaxed max-w-xl">
              Results-driven professional with experience in Amazon Campaign
              Management and HR Operations. Passionate about optimising
              advertising campaigns, improving business performance, managing
              people, and delivering measurable results.
            </p>

            {/* Hero Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] hover:from-[#9B55FF] hover:to-[#7E6EFF] shadow-[0_0_28px_rgba(139,61,255,0.48)] hover:shadow-[0_0_38px_rgba(180,106,255,0.7)] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE_MEDIA.downloadableCvPdf}
                download="Muzamil_Mudassar_CV.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-medium text-white bg-[#100B20]/90 border border-[#B46AFF]/35 hover:border-[#B46AFF]/75 hover:bg-[#8B3DFF]/15 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
              >
                <Download className="w-4 h-4 text-[#B46AFF]" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-medium text-[#B7B1C8] hover:text-white border border-white/10 hover:border-white/25 bg-white/[0.02] transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
              >
                <Mail className="w-4 h-4 text-[#B46AFF]" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Side: Muzamil's Real Profile Photograph in Premium Neon Frame */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-center justify-center"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[410px] mx-auto">
              {/* Outer Ambient Neon Aura */}
              <div
                className="absolute -inset-4 rounded-[34px] opacity-65 blur-2xl pointer-events-none"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(139,61,255,0.55) 0%, rgba(109,91,255,0.28) 50%, rgba(180,106,255,0.45) 100%)',
                }}
              />

              {/* Outer Neon Border Ring */}
              <div className="relative rounded-[28px] p-[2px] bg-gradient-to-br from-[#B46AFF] via-[#8B3DFF] to-[#6D5BFF] shadow-[0_0_48px_rgba(139,61,255,0.4)]">
                {/* Inner Dark Studio Container */}
                <div className="relative rounded-[26px] bg-[#100B20] p-2.5 overflow-hidden">
                  <div className="relative aspect-[4/4.6] w-full rounded-[20px] overflow-hidden bg-[#17112B] border border-white/10">
                    {!imgError ? (
                      <img
                        src={PROFILE_MEDIA.portraitSrc}
                        alt="Muzamil Mudassar — Amazon Campaign Manager and HR Executive"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top scale-[1.03] contrast-[1.02] brightness-[1.01]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1236] to-[#070510] p-6 text-center">
                        <span className="font-display text-3xl font-bold text-white">
                          MM
                        </span>
                        <span className="mt-2 text-sm text-[#B7B1C8]">
                          Muzamil Mudassar
                        </span>
                      </div>
                    )}

                    {/* Subtle lower violet scrim so bottom edge blends cleanly */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(7,5,16,0.72) 0%, rgba(7,5,16,0.22) 55%, transparent 100%)',
                      }}
                    />

                    {/* Subtle bottom nameplate inside frame */}
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/95">
                      <span className="font-medium tracking-wide">
                        Muzamil Mudassar
                      </span>
                      <span className="text-[#B46AFF] font-mono">
                        Pakistan
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Glass Cards — Positioned around frame perimeter on sm+ without obscuring portrait */}
              <div className="hidden sm:block">
                {/* Top Left */}
                <div className="animate-float-slow absolute -top-4 -left-8 z-20 rounded-2xl bg-[#100B20]/90 backdrop-blur-xl border border-[#B46AFF]/35 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(7,5,16,0.75)] flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#8B3DFF]/20 border border-[#B46AFF]/30 flex items-center justify-center text-[#B46AFF]">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white whitespace-nowrap">
                      {HERO_FLOATING_TAGS[0].label}
                    </p>
                    <p className="text-[11px] text-[#B7B1C8]">
                      {HERO_FLOATING_TAGS[0].sub}
                    </p>
                  </div>
                </div>

                {/* Top Right */}
                <div className="animate-float-slow-reverse absolute top-10 -right-8 z-20 rounded-2xl bg-[#100B20]/90 backdrop-blur-xl border border-[#B46AFF]/35 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(7,5,16,0.75)] flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#6D5BFF]/20 border border-[#6D5BFF]/40 flex items-center justify-center text-[#B46AFF]">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white whitespace-nowrap tabular-nums">
                      {HERO_FLOATING_TAGS[1].label}
                    </p>
                    <p className="text-[11px] text-[#B7B1C8]">
                      {HERO_FLOATING_TAGS[1].sub}
                    </p>
                  </div>
                </div>

                {/* Bottom Left */}
                <div className="animate-float-slow-reverse absolute bottom-16 -left-9 z-20 rounded-2xl bg-[#100B20]/90 backdrop-blur-xl border border-[#B46AFF]/35 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(7,5,16,0.75)] flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#8B3DFF]/20 border border-[#B46AFF]/30 flex items-center justify-center text-[#B46AFF]">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white whitespace-nowrap">
                      {HERO_FLOATING_TAGS[2].label}
                    </p>
                    <p className="text-[11px] text-[#B7B1C8]">
                      {HERO_FLOATING_TAGS[2].sub}
                    </p>
                  </div>
                </div>

                {/* Bottom Right */}
                <div className="animate-float-slow absolute -bottom-4 -right-6 z-20 rounded-2xl bg-[#100B20]/90 backdrop-blur-xl border border-[#B46AFF]/35 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(7,5,16,0.75)] flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#6D5BFF]/20 border border-[#6D5BFF]/40 flex items-center justify-center text-[#B46AFF]">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white whitespace-nowrap">
                      {HERO_FLOATING_TAGS[3].label}
                    </p>
                    <p className="text-[11px] text-[#B7B1C8]">
                      {HERO_FLOATING_TAGS[3].sub}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile-only clean 2x2 highlight cards below portrait */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-[380px] mt-6 sm:hidden">
              {HERO_FLOATING_TAGS.map((item, idx) => {
                const Icon = floatingIcons[idx];
                return (
                  <div
                    key={item.label}
                    className="rounded-xl bg-[#100B20]/90 border border-[#B46AFF]/25 p-3 flex items-start gap-2.5"
                  >
                    <Icon className="w-4 h-4 text-[#B46AFF] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white leading-snug">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#B7B1C8] mt-0.5">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Full-Width Career Summary Strip Below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 sm:mt-16 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          <div>
            <p className="font-mono text-2xl font-semibold text-white tabular-nums">
              2 Years
            </p>
            <p className="mt-1 text-sm text-[#B7B1C8]">
              Amazon Campaign Management
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-white tabular-nums">
              2 Years
            </p>
            <p className="mt-1 text-sm text-[#B7B1C8]">
              HR Department (HR Executive)
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-white">
              PPC &amp; Sponsored Ads
            </p>
            <p className="mt-1 text-sm text-[#B7B1C8]">
              Products, Brands &amp; Display
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-semibold text-white">
              Pakistan
            </p>
            <p className="mt-1 text-sm text-[#B7B1C8]">
              Open to International &amp; Local Roles
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
