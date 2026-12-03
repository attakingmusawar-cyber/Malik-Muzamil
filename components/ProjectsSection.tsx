'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X, Check, FolderKanban } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type ProjectFilter,
} from '@/lib/portfolio-data';

const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'Amazon Advertising',
  'HR Operations',
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioCategory | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    filter === 'All'
      ? PORTFOLIO_CATEGORIES
      : PORTFOLIO_CATEGORIES.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="relative z-10 py-20 sm:py-24 border-t border-white/[0.06]"
    >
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
              04. Portfolio Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
              Core Service &amp; Project Areas
            </h2>
            <p className="mt-3 text-base text-[#B7B1C8] max-w-2xl">
              Specialized workflow categories representing hands-on Amazon
              campaign execution and HR operations. Select any category to view
              scope details.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter portfolio categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#100B20] border border-white/10 self-start lg:self-auto"
          >
            {PROJECT_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF] ${
                    active
                      ? 'bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] text-white shadow-[0_0_18px_rgba(139,61,255,0.45)]'
                      : 'text-[#B7B1C8] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const isBroken = brokenImages[project.id];
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl bg-[#100B20]/85 backdrop-blur-md border border-white/10 hover:border-[#B46AFF]/55 overflow-hidden flex flex-col transition-colors duration-200 shadow-[0_10px_32px_rgba(7,5,16,0.5)]"
              >
                {/* Media Container */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#160E2B] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
                >
                  {!isBroken ? (
                    <img
                      src={project.image.src}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1238] to-[#070510] p-6 text-center">
                      <FolderKanban className="w-8 h-8 text-[#B46AFF] mb-2" />
                      <span className="text-sm font-medium text-white">
                        {project.title}
                      </span>
                    </div>
                  )}

                  {/* Measured bottom gradient scrim */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(7,5,16,0.8) 0%, rgba(7,5,16,0.18) 50%, transparent 100%)',
                    }}
                  />

                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs">
                    <span className="font-mono text-[#E5D4FF] tabular-nums">
                      {project.index} · {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-white/90 group-hover:text-[#B46AFF] transition-colors font-medium">
                      View Scope <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>

                {/* Card Copy */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-[#E5D4FF] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#B7B1C8] leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                    <span className="text-xs text-[#B7B1C8]">
                      Portfolio Category
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-[#B46AFF] hover:text-white transition-colors inline-flex items-center gap-1 py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF] rounded"
                    >
                      <span>Explore Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#070510]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-2xl bg-[#100B20] border border-[#B46AFF]/35 shadow-[0_24px_80px_rgba(7,5,16,0.9)] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-xl bg-[#070510]/80 border border-white/15 text-white hover:border-[#B46AFF] flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/9] w-full bg-[#160E2B]">
                {!brokenImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image.src}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1C1238] to-[#070510]">
                    <FolderKanban className="w-10 h-10 text-[#B46AFF]" />
                  </div>
                )}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, #100B20 0%, rgba(16,11,32,0.2) 55%, transparent 100%)',
                  }}
                />
              </div>

              <div className="p-6 sm:p-8 -mt-6 relative z-10">
                <div className="flex items-center gap-2 text-xs text-[#B46AFF] font-mono tabular-nums">
                  <span>{selectedProject.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.category}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base text-[#B7B1C8] leading-relaxed">
                  {selectedProject.detailedScope}
                </p>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-xs font-medium text-white mb-3">
                    Key Workflow Focus Areas
                  </p>
                  <ul className="space-y-2.5">
                    {selectedProject.keyFocusAreas.map((focus) => (
                      <li
                        key={focus}
                        className="flex items-start gap-2.5 text-sm text-[#B7B1C8]"
                      >
                        <Check className="w-4 h-4 text-[#B46AFF] shrink-0 mt-0.5" />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                  <span className="text-xs text-[#B7B1C8]">
                    Service capability category · Verified experience summary
                  </span>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] hover:from-[#9B55FF] hover:to-[#7E6EFF] transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Discuss This Scope</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
