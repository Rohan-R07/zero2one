import React, { useEffect, useRef, useState } from 'react';
import { EVENT_RULES, JUDGING_RUBRIC } from '../data/siteContent';
import Reveal from '../components/Reveal';

const BAR_COLORS = [
  'bg-electric-gold',
  'bg-neon-purple',
  'bg-off-white',
  'bg-purple-tint',
  'bg-electric-gold',
  'bg-neon-purple',
  'bg-off-white',
];

export default function Prizes() {
  const rubricRef = useRef(null);
  const [barsVisible, setBarsVisible] = useState(false);

  useEffect(() => {
    const el = rubricRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBarsVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setBarsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="prizes" className="bg-ink-black border-b-[3px] border-brutal-black">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <Reveal variant="up" className="mb-gutter-xl">
          <span className="font-mono text-mono-sm text-electric-gold uppercase">
            EVALUATION, PRIZES &amp; RULES
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
            100-POINT JUDGING &amp; BOUNTIES
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Left column: Prize highlights stacked cleanly */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <Reveal variant="pop" delay={0} className="relative flex-1">
              <span
                aria-hidden="true"
                style={{ '--sticker-rot': '4deg' }}
                className="animate-float-reverse hidden sm:inline-block absolute -top-4 -right-2 z-10 font-mono text-[11px] font-bold uppercase bg-off-white text-ink-black px-3 py-1 border-[3px] border-brutal-black brutal-shadow-sm"
              >
                ★ TOP 8 FINALE
              </span>
              <div className="bg-electric-gold text-on-electric-gold border-[3px] border-brutal-black p-gutter-xl brutal-shadow-lg brutal-card h-full flex flex-col justify-between gap-gutter-md">
                <span className="font-mono text-mono-sm uppercase bg-ink-black text-off-white px-gutter-sm py-gutter-xs w-fit border-2 border-brutal-black">
                  PRIZES &amp; SWAG
                </span>
                <div>
                  <p className="font-display text-[36px] md:text-[48px] leading-none uppercase">
                    COMING SOON
                  </p>
                  <div className="mt-gutter-sm h-2.5 w-full hazard-stripe border-2 border-brutal-black" />
                  <span className="inline-block font-mono text-[11px] uppercase mt-1 opacity-85">
                    ANNOUNCED WITH PARTNER REVEALS
                  </span>
                </div>
                <p className="font-body text-body-md">
                  Trophies, certificates, swag kits, and partner bounties for the winning squads at
                  the Main Auditorium finale.
                </p>
              </div>
            </Reveal>

            <Reveal variant="pop" delay={100}>
              <div className="bg-neon-purple text-on-neon-purple border-[3px] border-brutal-black p-gutter-lg brutal-shadow-md brutal-card flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm uppercase bg-ink-black text-off-white px-gutter-sm py-gutter-xs w-fit border-2 border-brutal-black">
                  DEMO FORMAT
                </span>
                <p className="font-headline text-title-lg uppercase leading-snug">
                  ROUND 1: 3-MIN PITCH + 2-MIN Q&amp;A
                </p>
                <p className="font-body text-body-md">
                  Table-to-table demos on Day 2 (9:15–10:30 AM). Top 8 finalists pitch live on stage
                  in the Main Auditorium.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right column: Official 7-criterion 100-point rubric */}
          <Reveal variant="pop" delay={160} className="lg:col-span-7 h-full">
            <div
              ref={rubricRef}
              className="bg-deep-purple text-on-deep-purple border-[3px] border-brutal-black p-gutter-lg md:p-gutter-xl brutal-shadow-md brutal-card-gold h-full flex flex-col justify-between gap-gutter-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm uppercase bg-electric-gold text-on-electric-gold px-gutter-sm py-gutter-xs border-2 border-brutal-black">
                  OFFICIAL JUDGING RUBRIC
                </span>
                <span className="font-mono text-mono-sm uppercase text-purple-tint tabular-nums">
                  TOTAL // 100 PTS
                </span>
              </div>
              <ul className="font-mono text-[12px] flex flex-col gap-gutter-md">
                {JUDGING_RUBRIC.map((item, idx) => (
                  <li key={item.criterion} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-off-white">{item.criterion}</span>
                      <span className="text-electric-gold tabular-nums whitespace-nowrap">
                        {item.points} PTS
                      </span>
                    </div>
                    <div className="h-3.5 w-full bg-ink-black border-2 border-brutal-black overflow-hidden">
                      <div
                        className={`h-full rubric-bar-fill ${BAR_COLORS[idx] || 'bg-electric-gold'}`}
                        style={{
                          width: barsVisible ? `${item.points * 3.2}%` : '0%',
                          maxWidth: '100%',
                          transitionDelay: `${idx * 90}ms`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Basic Rules & Overnight Safety Strip */}
        <Reveal variant="up" delay={120} className="mt-gutter-lg">
          <div className="bg-deep-purple border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm">
            <span className="inline-block font-mono text-mono-sm uppercase bg-ink-black text-electric-gold px-gutter-sm py-gutter-xs border-2 border-brutal-black mb-gutter-md">
              BASIC RULES &amp; OVERNIGHT SAFETY
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {EVENT_RULES.map((rule, idx) => (
                <div
                  key={rule}
                  className="flex items-start gap-gutter-sm bg-ink-black border-2 border-brutal-black p-gutter-md"
                >
                  <span className="font-mono text-[12px] text-electric-gold font-bold shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="font-body text-body-md text-muted-lavender">{rule}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
