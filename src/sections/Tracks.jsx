import React from 'react';
import { TRACKS } from '../data/siteContent';
import Reveal from '../components/Reveal';

const ZINE_OFFSETS = [
  'lg:-rotate-1 lg:-translate-y-1',
  'lg:rotate-1 lg:translate-y-3',
  'lg:-rotate-1 lg:translate-y-0',
  'lg:rotate-1 lg:translate-y-4',
];

const HOVER_SHADOWS = [
  'brutal-card-purple',
  'brutal-card',
  'brutal-card-gold',
  'brutal-card',
];

export default function Tracks({ hasPrompt, onCollectStamp }) {
  return (
    <section id="tracks" className="bg-ink-black halftone-ink border-b-[3px] border-brutal-black">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <Reveal
          variant="up"
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl"
        >
          <div>
            <span className="font-mono text-mono-sm text-electric-gold uppercase">
              CHALLENGE TRACKS
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
              FOUR TRACKS. ZERO LIMITS.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {/* Hidden Collectible Stamp #2 */}
            <button
              type="button"
              onClick={() => onCollectStamp('prompt')}
              title="Collect hidden stamp!"
              className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase px-2.5 py-1 border-2 border-brutal-black -rotate-3 transition-transform hover:scale-110 ${
                hasPrompt
                  ? 'bg-electric-gold text-ink-black brutal-shadow-sm'
                  : 'bg-deep-purple text-electric-gold border-dashed border-electric-gold animate-pulse'
              }`}
            >
              <span>⚡</span>
              <span>{hasPrompt ? 'PROMPT ✓' : 'SECRET'}</span>
            </button>
            <span
              style={{ '--sticker-rot': '2deg' }}
              className="animate-float-reverse inline-block w-fit font-mono text-mono-sm bg-neon-purple text-on-neon-purple px-gutter-md py-gutter-xs border-[3px] border-brutal-black brutal-shadow-sm uppercase"
            >
              SELECT AT KICKOFF
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg pb-4">
          {TRACKS.map((track, idx) => (
            <Reveal key={track.badge} variant="up" delay={idx * 90} className="h-full">
              <article
                className={`${track.cardClass} ${ZINE_OFFSETS[idx] || ''} ${
                  HOVER_SHADOWS[idx] || 'brutal-card'
                } h-full group cursor-default`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={track.badgeClass} data-design-text-token="mono-sm">
                      {track.badge}
                    </span>
                    <span
                      className="font-display text-title-lg opacity-25 group-hover:opacity-80 transition-opacity duration-200 select-none"
                      aria-hidden="true"
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className={track.titleClass} data-design-text-token="title-lg">
                    {track.title}
                  </h3>
                  <p className={track.descClass} data-design-text-token="body-md">
                    {track.description}
                  </p>
                </div>
                <span
                  className={`${track.tagsClass} pt-gutter-sm border-t-2 border-dashed border-current/30`}
                >
                  {track.tags}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
