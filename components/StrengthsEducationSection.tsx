'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  BrainCircuit,
  FolderCheck,
  ScanEye,
  Compass,
  ShieldCheck,
  Flag,
  UsersRound,
  GraduationCap,
} from 'lucide-react';
import { PERSONAL_STRENGTHS, EDUCATION } from '@/lib/portfolio-data';

const STRENGTH_ICONS = [
  BrainCircuit,
  FolderCheck,
  ScanEye,
  Compass,
  ShieldCheck,
  Flag,
  UsersRound,
];

export function StrengthsEducationSection() {
  return (
    <section
      id="strengths"
      className="relative z-10 py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Personal Strengths (7 items) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-sm font-medium text-[#B46AFF] mb-2">
              05. Core Attributes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
              Personal Strengths
            </h2>
            <p className="mt-3 text-base text-[#B7B1C8] max-w-xl">
              Work ethic and interpersonal traits demonstrated across daily
              campaign management and HR operations.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PERSONAL_STRENGTHS.map((strength, idx) => {
                const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
                return (
                  <motion.div
                    key={strength}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.15 }}
                    className="rounded-xl bg-[#100B20]/80 border border-white/[0.09] hover:border-[#B46AFF]/45 px-5 py-4 flex items-center gap-3.5 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#8B3DFF]/15 border border-[#B46AFF]/25 flex items-center justify-center text-[#B46AFF] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm sm:text-base font-medium text-white">
                      {strength}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Education */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-sm font-medium text-[#B46AFF] mb-2">
              06. Academic Background
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Education
            </h2>

            <div className="mt-8 rounded-2xl bg-[#100B20]/90 border border-[#B46AFF]/25 p-6 sm:p-7 shadow-[0_12px_36px_rgba(7,5,16,0.55)]">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B3DFF]/25 to-[#6D5BFF]/20 border border-[#B46AFF]/35 flex items-center justify-center text-[#B46AFF]">
                <GraduationCap className="w-6 h-6" />
              </div>

              <div className="mt-5">
                <p className="text-xs text-[#B46AFF] font-medium">
                  Academic Qualification
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                  {EDUCATION.title}
                </h3>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#B7B1C8]">Qualification</span>
                  <span className="font-semibold text-white">
                    {EDUCATION.qualification}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#B7B1C8]">Status</span>
                  <span className="font-semibold text-white">
                    {EDUCATION.status}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
