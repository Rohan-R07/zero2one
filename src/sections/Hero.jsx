import React, { useEffect, useState } from 'react';
import Button from '../components/Button';
import HeroGlyphCanvas from '../components/HeroGlyphCanvas';
import mlhLogoColor from '../assets/mlh/mlh-logo-color.svg';

const BARCODE_BARS = [4, 2, 6, 2, 3, 5, 2, 4, 2, 6, 3, 2, 5, 2, 4, 3, 2, 6, 2, 4, 2, 5, 3];
const SPRINT_STEPS = [
  { hr: '07:30 AM', label: 'CHECK-IN' },
  { hr: '09:00 AM', label: 'HACK START' },
  { hr: 'DAY 2 9AM', label: 'CODE LOCK' },
  { hr: '11:30 AM', label: 'AWARDS' },
];

export default function Hero({ onRegister }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activeStep, setActiveStep] = useState(0);
  const [istTime, setIstTime] = useState('');
  const [scrollY, setScrollY] = useState(0);

  // Subtle hero scroll parallax & scroll-cue fade
  useEffect(() => {
    const onScroll = () => setScrollY(Math.min(400, window.scrollY));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Live Bengaluru IST clock
  useEffect(() => {
    const updateIst = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('--:--:--');
      }
    };
    updateIst();
    const id = setInterval(updateIst, 1000);
    return () => clearInterval(id);
  }, []);

  // Smooth step highlight across the 4 sprint phases
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveStep(0);
      return;
    }
    const id = setInterval(() => {
      setActiveStep((s) => (s + 1) % SPRINT_STEPS.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 12 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section className="relative bg-ink-black border-b-[3px] border-brutal-black overflow-hidden">
      {/* Interactive cursor-rippling glyph matrix backdrop */}
      <HeroGlyphCanvas />

      {/* Subtle radial vignette so headline & pass pop razor sharp */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(16,9,29,0.25) 0%, rgba(16,9,29,0.72) 78%, rgba(16,9,29,0.92) 100%)',
        }}
      />

      {/* Subtle floating zine background marks */}
      <span
        aria-hidden="true"
        className="hidden md:block absolute top-10 right-[8%] font-display text-[92px] leading-none text-secondary-purple/50 select-none pointer-events-none animate-spin-slow"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="hidden lg:block absolute bottom-12 left-[3%] font-display text-[72px] leading-none text-outline-purple/50 select-none pointer-events-none"
      >
        //
      </span>

      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section relative">
        <div className="relative flex flex-col gap-gutter-lg">
          {/* Overlapping Sticker Row */}
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span
              style={{ '--sticker-rot': '-2deg', animationDelay: '60ms' }}
              className="animate-zine-pop inline-flex items-center gap-2 bg-electric-gold text-on-electric-gold font-mono text-mono-md uppercase px-gutter-md py-gutter-xs border-[3px] border-brutal-black brutal-shadow-sm -rotate-2"
            >
              <span className="relative inline-flex w-2.5 h-2.5" aria-hidden="true">
                <span className="absolute inline-flex w-full h-full rounded-full bg-ink-black animate-pulse-ring" />
                <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-ink-black" />
              </span>
              26–27 MARCH 2027
            </span>
            <span
              style={{ animationDelay: '140ms' }}
              className="animate-zine-pop inline-block bg-off-white text-on-off-white font-mono text-mono-md uppercase px-gutter-md py-gutter-xs border-[3px] border-brutal-black brutal-shadow-sm rotate-1"
            >
              SAPTHAGIRI NPS UNIVERSITY, BLR
            </span>
            <span
              style={{ animationDelay: '220ms' }}
              className="animate-zine-pop inline-flex items-center gap-2 bg-secondary-purple text-off-white font-mono text-mono-sm uppercase px-gutter-md py-gutter-xs border-[3px] border-brutal-black tabular-nums"
            >
              BLR IST {istTime || '--:--:--'}
            </span>
          </div>

          {/* Giant Wordmark + Redesigned Interactive Arena Pass */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-lg items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div
                style={{ animationDelay: '180ms' }}
                className="animate-zine-pop relative bg-ink-black border-[3px] border-brutal-black p-gutter-lg md:p-gutter-xl brutal-shadow-purple"
              >
                <h1 className="hover-glitch font-display text-[48px] leading-[46px] sm:text-[72px] sm:leading-[70px] xl:text-[104px] xl:leading-[96px] tracking-[-3px] uppercase text-off-white text-shadow-brutal select-none cursor-default">
                  ZERO<span className="text-stroke-gold">2</span>ONE
                </h1>

                {/* Clean 4-Phase Sprint Strip (replaces fake looping timer) */}
                <a
                  href="#experience"
                  data-cursor-label="SCHEDULE"
                  className="mt-gutter-lg grid grid-cols-2 sm:grid-cols-4 border-[2px] border-brutal-black bg-deep-purple overflow-hidden"
                >
                  {SPRINT_STEPS.map((step, idx) => {
                    const isActive = idx === activeStep;
                    return (
                      <div
                        key={step.hr}
                        className={`px-3 py-2 flex items-center justify-between gap-2 border-b sm:border-b-0 sm:border-r last:border-r-0 border-brutal-black transition-colors duration-300 ${
                          isActive
                            ? 'bg-electric-gold text-ink-black'
                            : 'bg-deep-purple text-muted-lavender'
                        }`}
                      >
                        <span className="font-mono text-[11px] font-bold uppercase tabular-nums">
                          {step.hr}
                        </span>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider ${
                            isActive ? 'text-ink-black font-bold' : 'text-purple-tint/80'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </a>

                <p className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-neon-purple mt-gutter-md">
                  BUILD BEYOND ZERO.
                </p>
                <p className="font-body text-body-md md:text-body-lg text-muted-lavender mt-gutter-sm max-w-xl">
                  24-hour in-person national level hackathon hosted by Sapthagiri NPS University
                  (Dept. of CSE-AIML) &amp; ERROR ZERO Technical Club. Online shortlisting selects
                  the top 200 builders for campus.
                </p>
              </div>

              <div
                style={{ animationDelay: '300ms' }}
                className="animate-zine-pop flex flex-wrap items-center gap-gutter-md"
              >
                <Button
                  onClick={onRegister}
                  variant="primary"
                  size="lg"
                  icon="bolt"
                  className="w-full sm:w-auto"
                >
                  Register Now
                </Button>
                <Button
                  href="#tracks"
                  variant="secondary"
                  size="lg"
                  icon="explore"
                  className="w-full sm:w-auto"
                >
                  Explore Festival
                </Button>
              </div>
            </div>

            {/* Redesigned Kinetic Arena Pass Card */}
            <div
              style={{
                perspective: '900px',
                transform: `translateY(${-(scrollY * 0.1).toFixed(1)}px)`,
              }}
              className="lg:col-span-5 relative pt-4 pb-4 px-1"
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
            >
              <div style={{ animationDelay: '260ms' }} className="animate-zine-pop relative">
              {/* Overlapping Rotating Zine Seal */}
              <div
                aria-hidden="true"
                className="absolute -top-7 -right-3 sm:-right-6 z-20 w-24 h-24 flex items-center justify-center pointer-events-none"
              >
                <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
                  <polygon
                    points="60,2 71,22 93,12 91,35 114,38 99,55 114,72 91,75 93,98 71,88 60,108 49,88 27,98 29,75 6,72 21,55 6,38 29,35 27,12 49,22"
                    fill="#D6A800"
                    stroke="#000000"
                    strokeWidth="4"
                  />
                </svg>
                <span className="absolute font-mono text-[11px] leading-[12px] font-bold uppercase text-ink-black text-center">
                  ED.
                  <br />
                  01
                </span>
              </div>

              {/* Overlapping bottom-left floating sticker with official color MLH logo (light bg) */}
              <div
                style={{ '--sticker-rot': '-4deg' }}
                className="animate-float-slow absolute -bottom-3 -left-2 sm:-left-4 z-20 inline-flex items-center gap-2.5 bg-off-white text-on-off-white font-mono text-[11px] font-bold uppercase px-3 py-1.5 border-[3px] border-brutal-black brutal-shadow-sm pointer-events-none"
              >
                <span>★ OFFICIAL</span>
                <img
                  src={mlhLogoColor}
                  alt="Major League Hacking"
                  className="h-5 w-auto block"
                />
              </div>

              {/* Tiltable Ticket Pass */}
              <div
                style={{
                  transform: `rotate(1.5deg) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: tilt.x === 0 && tilt.y === 0 ? 'transform 320ms cubic-bezier(0.16,1,0.3,1)' : 'transform 60ms linear',
                }}
                className="relative bg-neon-purple text-on-neon-purple border-[3px] border-brutal-black brutal-shadow-lg"
              >
                {/* Top Ticket Strip */}
                <div className="flex items-center justify-between gap-2 pl-gutter-lg pr-16 sm:pr-20 py-gutter-sm border-b-[3px] border-brutal-black bg-ink-black text-off-white">
                  <span className="font-mono text-mono-sm uppercase text-electric-gold whitespace-nowrap">
                    BLR // ARENA PASS
                  </span>
                  <span className="font-mono text-[11px] uppercase whitespace-nowrap text-muted-lavender">
                    26–27 MAR 2027
                  </span>
                </div>

                {/* Inner Poster Artwork */}
                <div className="p-gutter-lg">
                  <div className="relative bg-ink-black border-[3px] border-brutal-black p-gutter-md overflow-hidden">
                    <div className="absolute inset-0 halftone-ink opacity-80" aria-hidden="true" />
                    <div className="relative flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-mono-sm uppercase bg-electric-gold text-ink-black px-2 py-0.5 border-2 border-brutal-black">
                          ACCESS: ALL TRACKS
                        </span>
                        <span className="font-mono text-mono-sm text-purple-tint uppercase">
                          NO. 0001
                        </span>
                      </div>

                      <div className="py-gutter-sm border-y-2 border-dashed border-secondary-purple flex items-center justify-between gap-gutter-sm">
                        <div>
                          <p className="font-mono text-[11px] uppercase text-muted-lavender">
                            FROM → TO
                          </p>
                          <p className="font-display text-[36px] leading-none uppercase text-off-white mt-1">
                            0 → 1
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-[11px] uppercase text-muted-lavender">
                            DURATION
                          </p>
                          <p className="font-display text-[36px] leading-none uppercase text-electric-gold mt-1 tabular-nums">
                            24H
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[11px] uppercase">
                        <div className="bg-deep-purple border-2 border-secondary-purple p-2">
                          <span className="text-muted-lavender block">CITY</span>
                          <span className="text-off-white font-bold">BLR</span>
                        </div>
                        <div className="bg-deep-purple border-2 border-secondary-purple p-2">
                          <span className="text-muted-lavender block">SQUAD</span>
                          <span className="text-off-white font-bold">1–4</span>
                        </div>
                        <div className="bg-deep-purple border-2 border-secondary-purple p-2">
                          <span className="text-muted-lavender block">MEALS</span>
                          <span className="text-electric-gold font-bold">03</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Perforated Tear Line */}
                <div className="ticket-notch-left ticket-notch-right border-t-[3px] border-dashed border-brutal-black" />

                {/* Ticket Stub: Barcode + Capacity */}
                <div className="px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
                  <div>
                    <span className="font-headline text-title-md uppercase block leading-none">
                      TOP 200 SELECTED
                    </span>
                    <span className="font-mono text-[11px] uppercase block mt-1 opacity-85">
                      ONLINE SHORTLIST • DEVPOST
                    </span>
                  </div>
                  <div
                    className="flex items-stretch gap-[2px] h-10 bg-off-white px-2 py-1 border-2 border-brutal-black"
                    aria-hidden="true"
                  >
                    {BARCODE_BARS.map((w, i) => (
                      <span
                        key={i}
                        className="bg-brutal-black block"
                        style={{ width: `${w}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic bottom scroll cue (fades as user scrolls) */}
      <a
        href="#intro"
        aria-label="Scroll to introduction"
        style={{ opacity: Math.max(0, 1 - scrollY / 140) }}
        className="hidden md:inline-flex items-center absolute bottom-4 left-1/2 -translate-x-1/2 z-20 transition-opacity duration-150"
      >
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-electric-gold bg-ink-black/90 border-2 border-brutal-black px-3 py-1 animate-scroll-cue">
          <span>SCROLL</span>
          <span aria-hidden="true">↓</span>
        </span>
      </a>
    </section>
  );
}
