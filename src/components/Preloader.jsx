import React, { useEffect, useState } from 'react';

const BOOT_MESSAGES = [
  'SAPTHAGIRI NPS UNIVERSITY...',
  '26–27 MARCH 2027...',
  'SYNCING 24H CLOCK...',
  'READY TO BUILD.',
];

/**
 * Kinetic zine opening preloader with staggered brutalist shutter exit.
 */
export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  const triggerExit = () => {
    setProgress(100);
    setExiting(true);
    setTimeout(() => {
      setDone(true);
      if (onComplete) onComplete();
    }, 680);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      if (onComplete) onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = 1450;
    const start = performance.now();
    let rafId;
    let exited = false;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Fast start, slight pause around 82%, snappy finish to 100
      const eased = t < 0.7 ? t * 1.15 : 0.805 + (t - 0.7) * (0.195 / 0.3);
      const nextPct = Math.min(100, Math.round(eased * 100));
      setProgress(nextPct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!exited) {
        exited = true;
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            document.body.style.overflow = prevOverflow;
            setDone(true);
            if (onComplete) onComplete();
          }, 680);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  const msgIndex = Math.min(
    BOOT_MESSAGES.length - 1,
    Math.floor((progress / 100) * BOOT_MESSAGES.length)
  );
  const displayPct = String(progress).padStart(3, '0');

  return (
    <div
      className={`fixed inset-0 z-[200] ${exiting ? 'pointer-events-none' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading ZERO2ONE"
    >
      {/* 4 staggered vertical shutter panels that sweep upward on exit */}
      <div className="absolute inset-0 grid grid-cols-4">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            style={{
              transitionDelay: `${idx * 65}ms`,
              transform: exiting ? 'translateY(-102%)' : 'translateY(0%)',
            }}
            className={`h-full border-r-[3px] last:border-r-0 border-brutal-black transition-transform duration-[520ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              idx % 2 === 0 ? 'bg-ink-black halftone-ink' : 'bg-deep-purple'
            }`}
          />
        ))}
      </div>

      {/* Centered kinetic loading interface */}
      <div
        className={`relative z-10 h-full w-full flex flex-col justify-between p-gutter-lg md:p-gutter-xl transition-all duration-300 ${
          exiting ? 'opacity-0 -translate-y-8' : 'opacity-100 translate-y-0'
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-gutter-md">
          <span className="inline-flex items-center gap-2 font-mono text-mono-sm uppercase bg-electric-gold text-ink-black px-3 py-1 border-[3px] border-brutal-black brutal-shadow-sm">
            <span className="w-2 h-2 rounded-full bg-ink-black animate-pulse" />
            ED. 01 // 26–27 MAR 2027
          </span>
          <button
            type="button"
            onClick={triggerExit}
            className="font-mono text-mono-sm uppercase text-off-white bg-ink-black border-2 border-brutal-black px-3 py-1 hover:bg-neon-purple hover:text-ink-black transition-colors"
          >
            SKIP ↗
          </button>
        </div>

        {/* Centerpiece wordmark + giant counter */}
        <div className="max-w-3xl mx-auto w-full flex flex-col items-center text-center gap-gutter-md">
          <div className="inline-block bg-neon-purple text-ink-black font-mono text-mono-sm font-bold uppercase px-3 py-1 border-[3px] border-brutal-black -rotate-2 brutal-shadow-sm">
            {BOOT_MESSAGES[msgIndex]}
          </div>

          <h2 className="font-display text-[52px] sm:text-[82px] md:text-[112px] leading-none tracking-[-3px] uppercase text-off-white text-shadow-brutal select-none">
            ZERO<span className="text-stroke-gold">2</span>ONE
          </h2>

          {/* Progress Bar + Numerical Readout */}
          <div className="w-full max-w-md mt-gutter-sm">
            <div className="flex items-end justify-between font-mono mb-2">
              <span className="text-mono-sm uppercase text-muted-lavender">
                LOADING SYSTEM
              </span>
              <span className="font-display text-[40px] leading-none text-electric-gold tabular-nums">
                {displayPct}%
              </span>
            </div>
            <div className="h-5 w-full bg-ink-black border-[3px] border-brutal-black p-[3px] brutal-shadow-gold">
              <div
                className="h-full bg-electric-gold relative shimmer-bar overflow-hidden transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Bottom hazard accent strip */}
        <div className="flex items-center justify-between gap-gutter-md">
          <span className="font-mono text-[11px] uppercase text-muted-lavender">
            24-HOUR HACKATHON
          </span>
          <div className="hidden sm:block h-2.5 flex-1 max-w-xs hazard-stripe border-2 border-brutal-black" />
          <span className="font-mono text-[11px] uppercase text-purple-tint">
            09:00 AM → 09:00 AM
          </span>
        </div>
      </div>
    </div>
  );
}
