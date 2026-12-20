import React from 'react';

export default function Intro() {
  return (
    <section
      id="intro"
      className="bg-electric-gold text-on-electric-gold border-b-[3px] border-brutal-black"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-8">
            <span className="font-mono text-mono-sm uppercase bg-ink-black text-off-white px-gutter-sm py-gutter-xs border-2 border-brutal-black">
              INTRODUCTION
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase mt-gutter-md text-balance">
              BENGALURU’S LOUDEST 24-HOUR BUILDER FESTIVAL.
            </h2>
          </div>
          <div className="lg:col-span-4 bg-ink-black text-on-ink-black border-[3px] border-brutal-black p-gutter-lg brutal-shadow-md">
            <p className="font-body text-body-md text-muted-lavender text-pretty">
              We stripped out the boring keynotes and corporate booths. ZERO2ONE is pure momentum:
              real mentors, late-night hardware &amp; AI sprints, and live demos judged on working
              code.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
