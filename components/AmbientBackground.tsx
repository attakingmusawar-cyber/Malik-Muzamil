'use client';

import React, { useEffect, useRef } from 'react';

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const particleCount = Math.min(34, Math.floor(width / 42));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.38 + 0.12,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 106, 255, ${p.alpha})`;
        ctx.fill();
      }
      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Moving subtle technical grid */}
      <div
        className="absolute -inset-12 animate-grid-drift opacity-[0.16]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(139, 61, 255, 0.22) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(139, 61, 255, 0.22) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse 80% 65% at 50% 25%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 65% at 50% 25%, #000 35%, transparent 100%)',
        }}
      />

      {/* Ambient violet glow orbs */}
      <div
        className="absolute -top-44 right-[8%] w-[540px] h-[540px] rounded-full animate-pulse-soft"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 61, 255, 0.22) 0%, rgba(109, 91, 255, 0.08) 45%, transparent 72%)',
          filter: 'blur(48px)',
        }}
      />
      <div
        className="absolute top-[42%] -left-48 w-[460px] h-[460px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(180, 106, 255, 0.14) 0%, rgba(139, 61, 255, 0.04) 50%, transparent 72%)',
          filter: 'blur(54px)',
        }}
      />
      <div
        className="absolute bottom-[-180px] right-[18%] w-[500px] h-[500px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(109, 91, 255, 0.16) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Lightweight subtle particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
