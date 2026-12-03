'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Users, Check } from 'lucide-react';
import { EXPERIENCES } from '@/lib/portfolio-data';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 sm:mb-14"
        >
          <p className="text-sm font-medium text-[#B46AFF] mb-2">
            03. Career Timeline
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
            Professional Experience
          </h2>
          <p className="mt-3 text-base text-[#B7B1C8] max-w-2xl">
            Proven track record across Amazon PPC campaign execution and
            day-to-day human resource operations.
          </p>
        </motion.div>

        {/* Timeline Wrapper */}
        <div className="relative pl-6 sm:pl-10 space-y-10">
          {/* Vertical Glowing Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[19px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#8B3DFF] via-[#B46AFF]/50 to-[#6D5BFF]/15"
          />

          {EXPERIENCES.map((exp, idx) => {
            const Icon = idx === 0 ? Briefcase : Users;
            return (
              <motion.article
                key={exp.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Glowing Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute -left-6 sm:-left-10 top-6 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-[#100B20] border-2 border-[#B46AFF] shadow-[0_0_20px_rgba(139,61,255,0.65)] flex items-center justify-center text-[#B46AFF]"
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>

                {/* Experience Card */}
                <div className="rounded-2xl bg-[#100B20]/85 backdrop-blur-md border border-[#B46AFF]/20 hover:border-[#B46AFF]/45 p-6 sm:p-8 transition-colors duration-200 shadow-[0_10px_36px_rgba(7,5,16,0.55)]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#B46AFF]">
                        <span className="font-mono tabular-nums">
                          Experience {exp.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.domain}</span>
                      </div>
                      <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                        {exp.position}
                      </h3>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      <span className="text-xs text-[#B7B1C8] block">
                        Duration
                      </span>
                      <span className="font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#B7B1C8] leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#B46AFF] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
