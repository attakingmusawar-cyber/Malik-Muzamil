'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MMLogo } from './MMLogo';
import { NAV_LINKS } from '@/lib/portfolio-data';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveHash(`#${sectionIds[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveHash(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#070510]/85 backdrop-blur-xl border-b border-[#B46AFF]/15 shadow-[0_8px_32px_rgba(7,5,16,0.65)]'
          : 'bg-[#070510]/45 backdrop-blur-md border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Animated MM logo + Brand Name */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF] rounded-lg pr-1"
        >
          <MMLogo size="sm" />
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-white group-hover:text-[#B46AFF] transition-colors">
            Muzamil Mudassar
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF] rounded ${
                  isActive
                    ? 'text-white'
                    : 'text-[#B7B1C8] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#8B3DFF] to-[#B46AFF] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => handleNavClick('#contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] hover:from-[#9B55FF] hover:to-[#7E6EFF] shadow-[0_0_24px_rgba(139,61,255,0.45)] hover:shadow-[0_0_32px_rgba(180,106,255,0.65)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 bg-[#100B20]/80 text-white hover:border-[#B46AFF]/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#070510]/95 backdrop-blur-xl border-b border-[#B46AFF]/20 px-4 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-3 rounded-xl text-base font-medium transition-colors min-h-[44px] flex items-center justify-between ${
                    isActive
                      ? 'bg-[#8B3DFF]/15 text-white border border-[#8B3DFF]/40'
                      : 'text-[#B7B1C8] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#B46AFF]">Active</span>
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => handleNavClick('#contact')}
              className="mt-3 px-4 py-3 rounded-xl text-base font-semibold text-white text-center bg-gradient-to-r from-[#8B3DFF] to-[#6D5BFF] shadow-[0_0_24px_rgba(139,61,255,0.4)] min-h-[44px] flex items-center justify-center gap-2"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
