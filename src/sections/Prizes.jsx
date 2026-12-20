import React from 'react';
import { JUDGING_RUBRIC } from '../data/siteContent';

export default function Prizes() {
  return (
    <section id="prizes" className="bg-ink-black border-b-[3px] border-brutal-black">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <div className="mb-gutter-xl">
          <span className="font-mono text-mono-sm text-electric-gold uppercase">
            JUDGING &amp; PRIZES // PROVISIONAL
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
            PODIUM &amp; BOUNTIES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="bg-electric-gold text-on-electric-gold border-[3px] border-brutal-black p-gutter-xl brutal-shadow-lg flex flex-col justify-between gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase bg-ink-black text-off-white px-gutter-sm py-gutter-xs w-fit border-2 border-brutal-black">
              1ST PLACE // OVERALL
            </span>
            <p className="font-display text-display-lg-mobile md:text-display-lg uppercase tabular-nums">
              ₹X,XX,XXX
            </p>
            <p className="font-body text-body-md">
              Provisional grand prize + cloud credits + founder mentorship.
            </p>
          </div>

          <div className="bg-neon-purple text-on-neon-purple border-[3px] border-brutal-black p-gutter-xl brutal-shadow-md flex flex-col justify-between gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase bg-ink-black text-off-white px-gutter-sm py-gutter-xs w-fit border-2 border-brutal-black">
              TRACK CHAMPIONS
            </span>
            <p className="font-display text-display-lg-mobile md:text-display-lg uppercase tabular-nums">
              4 × ₹XX,XXX
            </p>
            <p className="font-body text-body-md">
              Provisional bounty for the top team in each of the four challenge tracks.
            </p>
          </div>

          <div className="bg-deep-purple text-on-deep-purple border-[3px] border-brutal-black p-gutter-xl brutal-shadow-md flex flex-col justify-between gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase bg-electric-gold text-on-electric-gold px-gutter-sm py-gutter-xs w-fit border-2 border-brutal-black">
              JUDGING RUBRIC
            </span>
            <ul className="font-mono text-mono-md flex flex-col gap-gutter-sm">
              {JUDGING_RUBRIC.map((item, idx) => (
                <li
                  key={item.criterion}
                  className={
                    idx < JUDGING_RUBRIC.length - 1
                      ? 'flex justify-between border-b border-secondary-purple pb-gutter-xs'
                      : 'flex justify-between'
                  }
                >
                  <span>{item.criterion}</span>
                  <span>{item.weight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
