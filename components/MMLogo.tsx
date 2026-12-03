'use client';

import React from 'react';
import { motion } from 'motion/react';

interface MMLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function MMLogo({ size = 'md', className = '' }: MMLogoProps) {
  const dimensions =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  const gradientId = React.useId();
  const glowId = React.useId();

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${dimensions} ${className}`}
      aria-hidden="true"
    >
      {/* Subtle rotating outer orbital accent */}
      <div
        className="absolute inset-0 rounded-xl border border-[#8B3DFF]/40 animate-orbit-spin pointer-events-none"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, rgba(180,106,255,0.45) 60deg, transparent 140deg)',
          maskImage:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1.5px',
        }}
      />

      {/* Core dark obsidian badge */}
      <div className="relative w-full h-full rounded-xl bg-[#100B20] border border-[#B46AFF]/25 flex items-center justify-center shadow-[0_0_20px_rgba(139,61,255,0.28)] overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(180,106,255,0.45), transparent 70%)',
          }}
        />
        <motion.svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-[68%] h-[68%] relative z-10"
          initial={{ opacity: 0.9 }}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <defs>
            <linearGradient id={gradientId} x1="4" y1="8" x2="44" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B46AFF" />
              <stop offset="50%" stopColor="#8B3DFF" />
              <stop offset="100%" stopColor="#6D5BFF" />
            </linearGradient>
            <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left M */}
          <motion.path
            d="M6 36V13L13.5 24.5L21 13V36"
            stroke={`url(#${gradientId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#${glowId})`}
            initial={{ pathLength: 0.2, opacity: 0.6 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Right M interlocking */}
          <motion.path
            d="M27 36V13L34.5 24.5L42 13V36"
            stroke="#FFFFFF"
            strokeOpacity="0.92"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.2, opacity: 0.6 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.25, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Center connector node */}
          <circle cx="24" cy="36" r="1.8" fill="#B46AFF" />
        </motion.svg>
      </div>
    </div>
  );
}
