import React, { useCallback, useEffect, useRef, useState } from 'react';
import { DAY1_SCHEDULE, DAY2_SCHEDULE, SCHEDULE_PHASES } from '../data/siteContent';
import Reveal from '../components/Reveal';

const PHASE_CODES = ['00', '01', '02', '03'];
const PHASE_HOURS = ['DAY 1 AM', 'BUILD DAY', 'DAY 2 AM', 'FINALE'];
const PHASE_TAGS = ['CHECK-IN', 'MENTORING', 'DEVPOST', 'TOP 8 LIVE'];
const STICKY_TOP_OFFSET = 80; // matches sticky navbar height (h-20)

/**
 * Scroll-driven active-inverted 4-block workflow + interactive Day 1 / Day 2 Official Timetable.
 * Pins on desktop while the user scrolls through phases 00 → 03, then releases to continue scrolling.
 */
export default function Experience({ onPhaseSelect }) {
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeDay, setActiveDay] = useState('day1');

  const computeScrollProgress = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const isDesktop = window.innerWidth >= 1024;

    let raw;
    if (isDesktop) {
      // Sticky travel distance: total track height minus the visible sticky viewport area
      const scrollable = Math.max(1, el.offsetHeight - (window.innerHeight - STICKY_TOP_OFFSET));
      raw = (STICKY_TOP_OFFSET - rect.top) / scrollable;
    } else {
      // On mobile/tablet, scrub smoothly as the 4-block container passes through the viewport
      const total = Math.max(1, window.innerHeight * 0.45 + rect.height * 0.55);
      raw = (window.innerHeight * 0.72 - rect.top) / total;
    }

    const clamped = Math.min(1, Math.max(0, raw));
    setScrollProgress(clamped);

    const nextIdx = Math.min(
      SCHEDULE_PHASES.length - 1,
      Math.floor(clamped * SCHEDULE_PHASES.length)
    );
    setActiveIdx(nextIdx);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        computeScrollProgress();
      });
    };

    computeScrollProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [computeScrollProgress]);

  const handleSelect = (idx) => {
    const el = trackRef.current;
    if (el && window.innerWidth >= 1024) {
      const scrollable = Math.max(1, el.offsetHeight - (window.innerHeight - STICKY_TOP_OFFSET));
      const trackTop = el.getBoundingClientRect().top + window.scrollY;
      // Target the middle of the selected phase segment so scroll & active block stay in sync
      const targetProgress = (idx + 0.5) / SCHEDULE_PHASES.length;
      const targetY = trackTop - STICKY_TOP_OFFSET + targetProgress * scrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      setActiveIdx(idx);
      setScrollProgress((idx + 1) / SCHEDULE_PHASES.length);
    }
    if (onPhaseSelect) onPhaseSelect();
  };

  const progressPct = scrollProgress * 100;
  const rows = activeDay === 'day1' ? DAY1_SCHEDULE : DAY2_SCHEDULE;

  return (
    <section
      id="experience"
      className="bg-deep-purple border-b-[3px] border-brutal-black overflow-x-clip"
    >
      {/* Scroll-scrubbed pinned track for the 4-block workflow */}
      <div ref={trackRef} className="relative lg:h-[260vh]">
        <div className="lg:sticky lg:top-[80px] lg:min-h-[calc(100vh-80px)] lg:flex lg:items-center">
          <div className="max-w-[1360px] w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
            <Reveal
              variant="up"
              className="mb-gutter-lg flex flex-col md:flex-row md:items-end justify-between gap-gutter-md"
            >
              <div>
                <span className="font-mono text-mono-sm text-electric-gold uppercase">
                  26–27 MARCH 2027 // OFFICIAL RUN OF SHOW
                </span>
                <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
                  FOUR BLOCKS TO SHIP.
                </h2>
              </div>
              <span className="inline-block w-fit font-mono text-mono-sm bg-ink-black text-purple-tint border-2 border-brutal-black px-gutter-md py-gutter-xs uppercase brutal-shadow-sm">
                [SCROLL TO SCRUB]
              </span>
            </Reveal>

            {/* Horizontal Progress Rail */}
            <div className="mb-gutter-lg">
              <div className="flex justify-between font-mono text-[11px] uppercase text-muted-lavender mb-2">
                {PHASE_HOURS.map((hr, idx) => (
                  <button
                    key={hr}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    className={`transition-colors ${
                      idx === activeIdx ? 'text-electric-gold font-bold' : 'hover:text-off-white'
                    }`}
                  >
                    {hr}
                  </button>
                ))}
              </div>
              <div className="h-3 w-full bg-ink-black border-[3px] border-brutal-black overflow-hidden">
                <div
                  className="h-full bg-electric-gold relative shimmer-bar transition-[width] duration-100 ease-linear"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Active-Inverted 4-Block Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {SCHEDULE_PHASES.map((phase, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <Reveal key={phase.time} variant="up" delay={idx * 70} className="h-full">
                    <button
                      type="button"
                      onClick={() => handleSelect(idx)}
                      aria-pressed={isActive}
                      className={`w-full h-full text-left border-[3px] border-brutal-black p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-electric-gold text-ink-black brutal-shadow-lg -translate-y-2'
                          : 'bg-ink-black text-off-white brutal-shadow-sm hover:-translate-y-1 hover:border-electric-gold'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`font-display text-[64px] leading-none tabular-nums tracking-[-2px] ${
                              isActive ? 'text-ink-black' : 'text-secondary-purple'
                            }`}
                          >
                            {PHASE_CODES[idx]}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase px-2 py-1 border-2 border-brutal-black ${
                              isActive
                                ? 'bg-ink-black text-electric-gold'
                                : 'bg-deep-purple text-muted-lavender'
                            }`}
                          >
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-electric-gold animate-pulse" />
                            )}
                            {PHASE_HOURS[idx]}
                          </span>
                        </div>

                        <h3
                          className={`font-headline text-title-lg uppercase mt-gutter-md leading-tight ${
                            isActive ? 'text-ink-black' : 'text-off-white'
                          }`}
                        >
                          {phase.title}
                        </h3>
                        <p
                          className={`font-body text-body-md mt-gutter-sm ${
                            isActive ? 'text-ink-black/90' : 'text-muted-lavender'
                          }`}
                        >
                          {phase.description}
                        </p>
                      </div>

                      <div
                        className={`flex items-center justify-between pt-gutter-sm border-t-2 border-dashed font-mono text-[11px] uppercase ${
                          isActive
                            ? 'border-ink-black/40 text-ink-black font-bold'
                            : 'border-secondary-purple text-purple-tint'
                        }`}
                      >
                        <span>{PHASE_TAGS[idx]}</span>
                        <span>{isActive ? 'ACTIVE ●' : 'SELECT →'}</span>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full Day 1 / Day 2 Official Schedule Switcher */}
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg pb-gutter-xl md:pb-section">
        <Reveal variant="up" delay={140}>
          <div className="bg-ink-black border-[3px] border-brutal-black brutal-shadow-gold overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm p-gutter-md border-b-[3px] border-brutal-black bg-deep-purple">
              <span className="font-mono text-mono-sm uppercase text-electric-gold">
                FULL SCHEDULE // IST
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveDay('day1');
                    if (onPhaseSelect) onPhaseSelect();
                  }}
                  className={`font-mono text-[11px] font-bold uppercase px-3 py-1.5 border-2 border-brutal-black transition-colors ${
                    activeDay === 'day1'
                      ? 'bg-electric-gold text-ink-black brutal-shadow-sm'
                      : 'bg-ink-black text-off-white hover:bg-neon-purple hover:text-ink-black'
                  }`}
                >
                  DAY 1 • FRI 26 MAR
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveDay('day2');
                    if (onPhaseSelect) onPhaseSelect();
                  }}
                  className={`font-mono text-[11px] font-bold uppercase px-3 py-1.5 border-2 border-brutal-black transition-colors ${
                    activeDay === 'day2'
                      ? 'bg-electric-gold text-ink-black brutal-shadow-sm'
                      : 'bg-ink-black text-off-white hover:bg-neon-purple hover:text-ink-black'
                  }`}
                >
                  DAY 2 • SAT 27 MAR
                </button>
              </div>
            </div>

            <div className="divide-y-2 divide-secondary-purple/70">
              {rows.map((row) => (
                <div
                  key={`${activeDay}-${row.time}`}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-gutter-md px-gutter-md py-3.5 items-center hover:bg-deep-purple/60 transition-colors"
                >
                  <span className="md:col-span-3 font-mono text-[12px] text-electric-gold uppercase tabular-nums">
                    {row.time}
                  </span>
                  <span className="md:col-span-4 font-headline text-title-md uppercase text-off-white">
                    {row.activity}
                  </span>
                  <span className="md:col-span-5 font-body text-body-md text-muted-lavender">
                    {row.details}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
