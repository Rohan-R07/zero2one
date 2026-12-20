import React from 'react';
import Button from '../components/Button';

export default function FinalCTA() {
  return (
    <section
      id="register"
      className="bg-neon-purple text-on-neon-purple border-b-[3px] border-brutal-black"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section text-center flex flex-col items-center gap-gutter-lg">
        <span className="font-mono text-mono-sm uppercase bg-ink-black text-electric-gold px-gutter-md py-gutter-xs border-2 border-brutal-black">
          BENGALURU // 24 HOURS
        </span>
        <h2 className="font-display text-display-lg-mobile md:text-display-xl uppercase max-w-4xl text-balance">
          YOUR NEXT BIG IDEA STARTS AT ZERO.
        </h2>
        {/* Integration point: replace href="#top" with registration form route or external registration URL */}
        <Button href="#top" variant="primary" size="xl" icon="arrow_forward">
          Register Provisional Now
        </Button>
      </div>
    </section>
  );
}
