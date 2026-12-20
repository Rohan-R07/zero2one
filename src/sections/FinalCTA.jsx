import React from 'react';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import bengaluruSkyline from '../assets/bengaluru-skyline-cta.jpg';

export default function FinalCTA({ onRegister }) {
  return (
    <section
      id="register"
      className="relative bg-neon-purple text-on-neon-purple border-b-[3px] border-brutal-black overflow-hidden min-h-[520px] md:min-h-[660px] flex items-start justify-center"
    >
      {/* Bespoke Bengaluru skyline risograph backdrop */}
      <img
        src={bengaluruSkyline}
        alt="Illustrated Bengaluru skyline featuring Vidhana Soudha, Namma Metro, UB City, and World Trade Center"
        className="absolute inset-0 w-full h-full object-cover object-[center_80%] select-none pointer-events-none"
      />

      {/* Subtle readability gradient over upper sky only — leaves skyline crisp below */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(168,85,247,0.52) 0%, rgba(168,85,247,0.22) 48%, rgba(16,9,29,0.12) 100%)',
        }}
      />

      {/* Floating corner stickers */}
      <span
        aria-hidden="true"
        style={{ '--sticker-rot': '-6deg' }}
        className="animate-float-slow hidden lg:inline-block absolute top-10 left-10 z-10 font-mono text-mono-sm uppercase bg-electric-gold text-ink-black px-gutter-md py-gutter-xs border-[3px] border-brutal-black brutal-shadow-sm"
      >
        ★ 24H SPRINT
      </span>
      <span
        aria-hidden="true"
        style={{ '--sticker-rot': '5deg' }}
        className="animate-float-reverse hidden lg:inline-block absolute bottom-10 right-10 z-10 font-mono text-mono-sm uppercase bg-off-white text-ink-black px-gutter-md py-gutter-xs border-[3px] border-brutal-black brutal-shadow-sm"
      >
        BLR // ED. 01
      </span>

      {/* Headline & CTA positioned cleanly in the open purple sky above the skyline */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg pt-14 pb-44 md:pt-20 md:pb-64 text-center flex flex-col items-center gap-gutter-lg">
        <Reveal variant="pop">
          <span className="inline-block font-mono text-mono-sm uppercase bg-ink-black text-electric-gold px-gutter-md py-gutter-xs border-[3px] border-brutal-black brutal-shadow-sm -rotate-1">
            26–27 MARCH 2027 // SAPTHAGIRI NPS UNIVERSITY
          </span>
        </Reveal>
        <Reveal variant="up" delay={80}>
          <h2 className="font-display text-display-lg-mobile md:text-display-xl uppercase max-w-4xl text-balance text-off-white text-shadow-ink drop-shadow-[0_4px_18px_rgba(16,9,29,0.55)]">
            YOUR NEXT BIG IDEA STARTS AT ZERO.
          </h2>
        </Reveal>
        <Reveal variant="pop" delay={160}>
          <Button onClick={onRegister} variant="primary" size="xl" icon="arrow_forward">
            Register Now
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
