'use client';

import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { MMLogo } from './MMLogo';
import { NAV_LINKS, PERSONAL_INFO } from '@/lib/portfolio-data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#070510]/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.08]">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B46AFF] rounded-lg"
            >
              <MMLogo size="md" />
              <span className="font-display text-xl font-bold text-white group-hover:text-[#B46AFF] transition-colors">
                {PERSONAL_INFO.name}
              </span>
            </a>
            <p className="mt-4 text-sm text-[#B7B1C8] leading-relaxed max-w-sm">
              {PERSONAL_INFO.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white mb-4">
              Quick Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#B7B1C8] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-white mb-4">
              Contact Details
            </p>
            <ul className="space-y-3 text-sm text-[#B7B1C8]">
              <li>
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#B46AFF] shrink-0" />
                  <span>{PERSONAL_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#B46AFF] shrink-0" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#B46AFF] shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B7B1C8]">
          <p className="tabular-nums">
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>Amazon Campaign Manager · HR Executive</p>
        </div>
      </div>
    </footer>
  );
}
