import React from 'react';
import partnerBanner from '../assets/zero2one-partner-banner.png';

export default function Community() {
  return (
    <section id="community" className="bg-deep-purple border-b-[3px] border-brutal-black">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <div className="mb-gutter-xl">
          <span className="font-mono text-mono-sm text-electric-gold uppercase">COMMUNITY</span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
            THE CREW BEHIND ZERO2ONE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="bg-ink-black border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm">
            <span className="font-mono text-mono-sm text-electric-gold uppercase">ORGANISERS</span>
            <h3 className="font-headline text-title-lg uppercase text-off-white mt-gutter-xs">
              BENGALURU CORE
            </h3>
            <p className="font-body text-body-md text-muted-lavender mt-gutter-sm">
              Student hackers, systems leads, and community builders curating the 24-hour floor.
            </p>
          </div>
          <div className="bg-ink-black border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm">
            <span className="font-mono text-mono-sm text-electric-gold uppercase">MENTORS</span>
            <h3 className="font-headline text-title-lg uppercase text-off-white mt-gutter-xs">
              20+ INDUSTRY PROS
            </h3>
            <p className="font-body text-body-md text-muted-lavender mt-gutter-sm">
              Engineers and founders from Bengaluru startups helping you unblock hard technical
              hurdles.
            </p>
          </div>
          <div className="bg-off-white text-on-off-white border-[3px] border-brutal-black p-gutter-lg brutal-shadow-purple">
            <span className="font-mono text-mono-sm text-secondary-purple uppercase">PARTNERS</span>
            <h3 className="font-headline text-title-lg uppercase mt-gutter-xs mb-gutter-sm">
              ECOSYSTEM ALLIES
            </h3>
            <div className="bg-ink-black p-gutter-xs border-2 border-brutal-black">
              <img
                src={partnerBanner}
                alt="ZERO2ONE official partner banner"
                className="w-full h-12 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
