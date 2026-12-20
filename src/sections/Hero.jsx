import React from 'react';
import Button from '../components/Button';

export default function Hero() {
  return (
    <section className="relative halftone-ink border-b-[3px] border-brutal-black overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <div className="relative flex flex-col gap-gutter-lg">
          {/* Overlapping Sticker Row */}
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="inline-block bg-electric-gold text-on-electric-gold font-mono text-mono-md uppercase px-gutter-md py-gutter-xs border-[3px] border-brutal-black brutal-shadow-sm -rotate-1">
              24-HOUR HACKATHON
            </span>
            <span className="inline-block bg-off-white text-on-off-white font-mono text-mono-md uppercase px-gutter-md py-gutter-xs border-[3px] border-brutal-black brutal-shadow-sm rotate-1">
              BENGALURU, INDIA
            </span>
            <span className="inline-block bg-secondary-purple text-off-white font-mono text-mono-sm uppercase px-gutter-md py-gutter-xs border-[3px] border-brutal-black">
              DATE // PROVISIONAL
            </span>
          </div>

          {/* Giant Wordmark + Overlapping Statement Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="bg-ink-black border-[3px] border-brutal-black p-gutter-lg md:p-gutter-xl brutal-shadow-purple">
                <h1 className="font-display text-display-xl-mobile md:text-display-xl uppercase text-off-white leading-none">
                  ZERO2ONE
                </h1>
                <div className="mt-gutter-md flex items-center gap-gutter-md">
                  <span className="h-2 flex-1 bg-electric-gold border-2 border-brutal-black" />
                  <span className="font-mono text-mono-md text-electric-gold uppercase">
                    00:00 → 24:00
                  </span>
                </div>
                <p className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-neon-purple mt-gutter-md">
                  BUILD BEYOND ZERO.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <Button
                  href="#register"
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

            {/* Overlapping Geometric Poster Stack */}
            <div className="lg:col-span-5 relative">
              <div className="bg-neon-purple text-on-neon-purple border-[3px] border-brutal-black p-gutter-lg brutal-shadow-lg">
                <div className="flex items-center justify-between border-b-[3px] border-brutal-black pb-gutter-sm mb-gutter-md">
                  <span className="font-mono text-mono-sm uppercase">BLR // ARENA PASS</span>
                  <span className="font-mono text-mono-sm uppercase bg-ink-black text-electric-gold px-gutter-sm py-gutter-xs">
                    EDITION 01
                  </span>
                </div>
                <svg
                  viewBox="0 0 320 220"
                  className="w-full h-52 bg-ink-black border-[3px] border-brutal-black"
                  aria-hidden="true"
                >
                  <rect x="0" y="0" width="320" height="220" fill="#10091D" />
                  <polygon
                    points="30,190 140,30 250,190"
                    fill="#382052"
                    stroke="#D6A800"
                    strokeWidth="5"
                  />
                  <circle cx="220" cy="80" r="46" fill="#A855F7" stroke="#000000" strokeWidth="5" />
                  <rect
                    x="44"
                    y="44"
                    width="76"
                    height="76"
                    fill="#D6A800"
                    stroke="#000000"
                    strokeWidth="5"
                  />
                  <line
                    x1="20"
                    y1="110"
                    x2="300"
                    y2="110"
                    stroke="#F7F1FF"
                    strokeWidth="4"
                    strokeDasharray="10 6"
                  />
                </svg>
                <div className="mt-gutter-md flex items-center justify-between">
                  <span className="font-headline text-title-md uppercase">500+ HACKERS</span>
                  <span className="font-mono text-mono-sm uppercase">ZERO TO ONE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
