'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Target,
  Search,
  SlidersHorizontal,
  Image as ImageIcon,
  Palette,
  Building2,
  UserPlus,
  Users,
  MessageSquare,
  FileSpreadsheet,
  Lightbulb,
  Clock,
  Award,
} from 'lucide-react';
import { SKILLS, type SkillCategory, type SkillItem } from '@/lib/portfolio-data';

const FILTER_OPTIONS: SkillCategory[] = [
  'All',
  'Amazon & E-Commerce',
  'HR & Operations',
  'Design & Productivity',
];

const ICON_MAP: Record<SkillItem['iconName'], React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  Target,
  Search,
  SlidersHorizontal,
  Image: ImageIcon,
  Palette,
  Building2,
  UserPlus,
  Users,
  MessageSquare,
  FileSpreadsheet,
  Lightbulb,
  Clock,
  Award,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-sm font-medium text-[#B46AFF] mb-2">
              02. Core Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
              Professional Skills
            </h2>
            <p className="mt-3 text-base text-[#B7B1C8] max-w-2xl">
              Practical competencies spanning Amazon advertising management,
              human resource administration, creative visual tools, and business
              productivity.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#100B20] border border-white/10 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF] ${
                    active
                      ? 'bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] text-white shadow-[0_0_18px_rgba(139,61,255,0.45)]'
                      : 'text-[#B7B1C8] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {visibleSkills.map((skill, idx) => {
            const Icon = ICON_MAP[skill.iconName];
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.03, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
                className="group rounded-2xl bg-[#100B20]/80 backdrop-blur-md border border-white/[0.09] hover:border-[#B46AFF]/50 p-5 transition-colors duration-200 shadow-[0_6px_24px_rgba(7,5,16,0.45)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#8B3DFF]/15 border border-[#B46AFF]/25 flex items-center justify-center text-[#B46AFF] group-hover:bg-[#8B3DFF]/25 group-hover:scale-105 transition-all duration-200 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-medium text-[#B7B1C8]/80 text-right">
                    {skill.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold text-white leading-snug group-hover:text-[#E5D4FF] transition-colors">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#B7B1C8] leading-relaxed">
                  {skill.focus}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
