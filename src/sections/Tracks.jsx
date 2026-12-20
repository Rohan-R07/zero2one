import React from 'react';
import { TRACKS } from '../data/siteContent';

export default function Tracks() {
  return (
    <section id="tracks" className="bg-ink-black border-b-[3px] border-brutal-black">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm text-electric-gold uppercase">
              CHALLENGE TRACKS
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
              FOUR TRACKS. ZERO LIMITS.
            </h2>
          </div>
          <span className="font-mono text-mono-sm bg-neon-purple text-on-neon-purple px-gutter-md py-gutter-xs border-2 border-brutal-black uppercase">
            SELECT AT KICKOFF
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {TRACKS.map((track) => (
            <article key={track.badge} className={track.cardClass}>
              <div>
                <span className={track.badgeClass} data-design-text-token="mono-sm">
                  {track.badge}
                </span>
                <h3 className={track.titleClass} data-design-text-token="title-lg">
                  {track.title}
                </h3>
                <p className={track.descClass} data-design-text-token="body-md">
                  {track.description}
                </p>
              </div>
              <span className={track.tagsClass}>{track.tags}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
