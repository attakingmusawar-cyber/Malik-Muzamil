'use client';

import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, Layers, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/portfolio-data';

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
        >
          {/* Left Column: About Copy & CV Personal Details */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#B46AFF] mb-2">
              01. Profile Overview
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
              About Me
            </h2>

            <div className="mt-6 space-y-4 text-base text-[#B7B1C8] leading-relaxed">
              <p>
                I am Muzamil Mudassar, a dedicated and results-orientated
                professional with experience in Amazon Campaign Management and
                Human Resource Operations. I have developed practical skills in
                managing Amazon advertising campaigns, keyword research, budget
                optimisation, employee coordination, recruitment support, and
                administrative operations.
              </p>
              <p>
                I believe in continuous learning, professional growth, and
                delivering quality results.
              </p>
            </div>

            {/* Clean Hairline Personal Info Rows from CV */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              <div>
                <p className="text-xs text-[#B7B1C8]">Full Name</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {PERSONAL_INFO.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#B7B1C8]">Qualification</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {PERSONAL_INFO.qualification}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#B7B1C8]">Nationality</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {PERSONAL_INFO.nationality}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#B7B1C8]">Location</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {PERSONAL_INFO.location}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs text-[#B7B1C8]">References</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {PERSONAL_INFO.reference}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Dual-Discipline Architectural Cards */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl bg-[#100B20]/85 backdrop-blur-md border border-[#B46AFF]/20 p-6 sm:p-7 hover:border-[#B46AFF]/45 transition-colors duration-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B3DFF]/25 to-[#6D5BFF]/20 border border-[#B46AFF]/30 flex items-center justify-center text-[#B46AFF] shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#B46AFF]">
                    <span className="font-mono tabular-nums">01</span>
                    <span aria-hidden="true">·</span>
                    <span>E-Commerce Advertising</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    Amazon Campaign Strategy
                  </h3>
                  <p className="mt-2 text-sm text-[#B7B1C8] leading-relaxed">
                    Hands-on execution of Sponsored Products, Sponsored Brands,
                    and Sponsored Display campaigns, balancing keyword discovery,
                    bid discipline, and profitability metrics (ACOS, ROAS, CTR).
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#100B20]/85 backdrop-blur-md border border-[#B46AFF]/20 p-6 sm:p-7 hover:border-[#B46AFF]/45 transition-colors duration-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B3DFF]/25 to-[#6D5BFF]/20 border border-[#B46AFF]/30 flex items-center justify-center text-[#B46AFF] shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#B46AFF]">
                    <span className="font-mono tabular-nums">02</span>
                    <span aria-hidden="true">·</span>
                    <span>People &amp; Administration</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    HR Operations &amp; Coordination
                  </h3>
                  <p className="mt-2 text-sm text-[#B7B1C8] leading-relaxed">
                    Structured support across recruitment, onboarding, employee
                    records, attendance and leave documentation, payroll
                    assistance, and day-to-day team coordination.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#100B20]/85 backdrop-blur-md border border-white/10 p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Layers className="w-5 h-5 text-[#B46AFF]" />
                <span className="text-sm font-medium text-white">
                  Dual-Domain Operational Versatility
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#B7B1C8]">
                <CheckCircle2 className="w-4 h-4 text-[#B46AFF]" />
                <span>Ready for Growth-Focused Teams</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
