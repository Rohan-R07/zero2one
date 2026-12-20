import React from 'react';
import { SCHEDULE_PHASES } from '../data/siteContent';

export default function Experience() {
  return (
    <section id="experience" className="bg-deep-purple border-b-[3px] border-brutal-black">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <div className="mb-gutter-xl flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div>
            <span className="font-mono text-mono-sm text-electric-gold uppercase">
              THE 24-HOUR EXPERIENCE
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
              CLOCKWORK CHAOS
            </h2>
          </div>
          <span className="font-mono text-mono-sm text-purple-tint uppercase">
            [PROVISIONAL TIMELINE]
          </span>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {SCHEDULE_PHASES.map((phase) => (
            <div key={phase.time} className={phase.rowClass}>
              <span className={phase.timeClass}>{phase.time}</span>
              <h3 className={phase.titleClass}>{phase.title}</h3>
              <p className={phase.descClass}>{phase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
