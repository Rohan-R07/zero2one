import React, { useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal';

const STATS = [
  { target: 24, suffix: 'H', label: 'Active Hacking', pad: 'lg:pb-6' },
  { target: 200, suffix: '', label: 'Shortlisted Builders', pad: 'lg:pb-12' },
  { target: 100, suffix: '', label: 'Rubric Points', pad: 'lg:pb-20' },
  { target: 8, suffix: '', label: 'Top Finalist Teams', pad: 'lg:pb-28' },
];

function CountStat({ target, suffix, label, started, index, pad }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    const duration = 900;
    const startTime = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target]);

  return (
    <div
      className={`bg-ink-black text-off-white border-[3px] border-brutal-black p-gutter-md brutal-shadow-md brutal-card-purple flex flex-col justify-between ${pad}`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-display text-headline-lg md:text-[52px] md:leading-none text-electric-gold tabular-nums">
          {val}
          {suffix}
        </p>
        <span className="font-mono text-[11px] text-purple-tint opacity-75">
          0{index + 1}
        </span>
      </div>
      <p className="font-mono text-mono-sm uppercase text-muted-lavender mt-gutter-sm border-t-2 border-secondary-purple pt-gutter-xs">
        {label}
      </p>
    </div>
  );
}

export default function Intro({ hasChai, onCollectStamp }) {
  const statsRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="intro"
      className="relative bg-electric-gold halftone-gold text-on-electric-gold border-b-[3px] border-brutal-black overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <Reveal variant="left" className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-block font-mono text-mono-sm uppercase bg-ink-black text-off-white px-gutter-sm py-gutter-xs border-2 border-brutal-black -rotate-1">
                INTRODUCTION
              </span>
              {/* Hidden Collectible Stamp #1 */}
              <button
                type="button"
                onClick={() => onCollectStamp('chai')}
                title="Collect hidden stamp!"
                className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase px-2.5 py-1 border-2 border-brutal-black rotate-2 transition-transform hover:scale-110 ${
                  hasChai
                    ? 'bg-neon-purple text-ink-black brutal-shadow-sm'
                    : 'bg-off-white text-ink-black border-dashed animate-pulse'
                }`}
              >
                <span>☕</span>
                <span>{hasChai ? 'CHAI ✓' : 'TAP STAMP'}</span>
              </button>
            </div>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase mt-gutter-md text-balance">
              BENGALURU’S LOUDEST 24-HOUR BUILDER FESTIVAL.
            </h2>
          </Reveal>
          <Reveal
            variant="right"
            delay={120}
            className="lg:col-span-4 bg-ink-black text-on-ink-black border-[3px] border-brutal-black p-gutter-lg brutal-shadow-md brutal-card-purple"
          >
            <p className="font-body text-body-md text-muted-lavender text-pretty">
              Hosted at Sapthagiri NPS University, Bengaluru with ERROR ZERO Technical Club. Apply
              online—the top 200 shortlisted builders join us on campus for 24 hours of building and
              live judging.
            </p>
          </Reveal>
        </div>

        {/* Diagonal Stepped Stat Staircase (inspired by UofTHacks riser depth) */}
        <div
          ref={statsRef}
          className="mt-gutter-xl grid grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:items-end"
        >
          {STATS.map((stat, idx) => (
            <CountStat key={stat.label} {...stat} index={idx} started={started} />
          ))}
        </div>
      </div>
    </section>
  );
}
