import React from 'react';
import { ABOUT_PILLARS } from '../data/siteContent';
import Reveal from '../components/Reveal';

export default function About() {
  return (
    <section
      id="about"
      className="bg-deep-purple border-b-[3px] border-brutal-black diagonal-stripes"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <Reveal
          variant="pop"
          className="bg-ink-black border-[3px] border-brutal-black p-gutter-lg md:p-gutter-xl brutal-shadow-gold"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-electric-gold uppercase">
                ABOUT THE EVENT
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-display-lg uppercase text-off-white">
                CODE. COLLIDE. CREATE.
              </h2>
              <p className="font-body text-body-lg text-muted-lavender">
                Twenty-four hours of uninterrupted building with teammates you met yesterday or
                your sharpest squad from campus.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} variant="up" delay={idx * 90}>
                  <div
                    className={`${pillar.cardClass} h-full group brutal-card cursor-default`}
                  >
                    <span
                      className={`${pillar.iconClass} inline-block transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6`}
                      aria-hidden="true"
                    >
                      {pillar.icon}
                    </span>
                    <h3 className={pillar.titleClass}>{pillar.title}</h3>
                    <p className={pillar.descClass}>{pillar.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
