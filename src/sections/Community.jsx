import React from 'react';
import partnerBanner from '../assets/zero2one-partner-banner.png';
import mlhLogoColor from '../assets/mlh/mlh-logo-color.svg';
import pureButtonsLogo from '../assets/mlh/pure-buttons-logo.svg';
import { EVENT_INFO, SPONSOR_TIERS } from '../data/siteContent';
import Reveal from '../components/Reveal';

export default function Community({ hasDeploy, onCollectStamp }) {
  return (
    <section
      id="community"
      className="bg-deep-purple diagonal-stripes border-b-[3px] border-brutal-black"
    >
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <Reveal
          variant="up"
          className="mb-gutter-xl flex flex-wrap items-end justify-between gap-gutter-md"
        >
          <div>
            <span className="font-mono text-mono-sm text-electric-gold uppercase">
              HOST, VENUE &amp; PARTNERS
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
              WHERE WE BUILD.
            </h2>
          </div>
          {/* Hidden Collectible Stamp #3 */}
          <button
            type="button"
            onClick={() => onCollectStamp('deploy')}
            title="Collect hidden stamp!"
            className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase px-2.5 py-1 border-2 border-brutal-black rotate-2 transition-transform hover:scale-110 ${
              hasDeploy
                ? 'bg-neon-purple text-ink-black brutal-shadow-sm'
                : 'bg-ink-black text-off-white border-dashed border-neon-purple animate-pulse'
            }`}
          >
            <span>🚀</span>
            <span>{hasDeploy ? 'DEPLOY ✓' : 'BONUS STAMP'}</span>
          </button>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <Reveal variant="left">
            <div className="bg-ink-black border-[3px] border-brutal-black p-gutter-lg md:p-gutter-xl brutal-shadow-sm brutal-card-gold h-full">
              <span className="inline-block font-mono text-mono-sm text-ink-black bg-electric-gold px-2 py-0.5 border-2 border-brutal-black uppercase">
                HOST &amp; CLUB
              </span>
              <h3 className="font-headline text-title-lg md:text-headline-md uppercase text-off-white mt-gutter-md">
                ERROR ZERO × CSE-AIML
              </h3>
              <p className="font-body text-body-md text-muted-lavender mt-gutter-sm">
                {EVENT_INFO.hostLine}, Sapthagiri NPS University. {EVENT_INFO.clubLine}.
              </p>
            </div>
          </Reveal>

          <Reveal variant="right" delay={100}>
            <div className="bg-ink-black border-[3px] border-brutal-black p-gutter-lg md:p-gutter-xl brutal-shadow-sm brutal-card-purple h-full">
              <span className="inline-block font-mono text-mono-sm text-ink-black bg-neon-purple px-2 py-0.5 border-2 border-brutal-black uppercase">
                VENUE // IN-PERSON
              </span>
              <h3 className="font-headline text-title-lg md:text-headline-md uppercase text-off-white mt-gutter-md">
                SAPTHAGIRI NPS UNIVERSITY
              </h3>
              <p className="font-body text-body-md text-muted-lavender mt-gutter-sm">
                #14/5, Hesarghatta Main Road, Chikkasandra, Jalahalli West, Bengaluru - 560057
              </p>
            </div>
          </Reveal>
        </div>

        {/* Full-width Partner Banner & Official MLH / Sponsor Showcase */}
        <Reveal variant="pop" delay={140} className="mt-gutter-lg">
          <div className="bg-off-white text-on-off-white border-[3px] border-brutal-black p-gutter-md md:p-gutter-lg brutal-shadow-purple">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-md">
              <div>
                <span className="font-mono text-mono-sm text-secondary-purple uppercase">
                  OFFICIAL PARTNERS &amp; LEAGUE SPONSORS
                </span>
                <h3 className="font-headline text-title-lg uppercase leading-tight">
                  IN ASSOCIATION WITH MAJOR LEAGUE HACKING
                </h3>
              </div>
              <span className="font-mono text-mono-sm uppercase bg-ink-black text-electric-gold px-gutter-md py-gutter-xs border-2 border-brutal-black">
                2027 SEASON
              </span>
            </div>

            <div className="bg-ink-black border-[3px] border-brutal-black overflow-hidden">
              <img
                src={partnerBanner}
                alt="ZERO2ONE — 24-Hour National Level Hackathon in association with MLH"
                className="w-full h-auto aspect-[3/1] object-cover block"
              />
            </div>

            {/* Official Brand-Guideline Logo Tiles (light background for color variants) */}
            <div className="mt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <a
                href="https://www.mlh.com/seasons/2027/events"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center justify-center gap-gutter-sm bg-white border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm brutal-card"
              >
                <img
                  src={mlhLogoColor}
                  alt="Major League Hacking official color logo"
                  className="h-14 md:h-16 w-auto block transition-transform duration-200 group-hover:scale-105"
                />
                <span className="font-mono text-[11px] uppercase text-secondary-purple">
                  Official MLH Member Event
                </span>
              </a>

              <a
                href="https://www.purebuttons.com/?utm_source=mlh&utm_medium=referral"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center justify-center gap-gutter-sm bg-white border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm brutal-card"
              >
                <img
                  src={pureButtonsLogo}
                  alt="Pure Buttons official MLH season sponsor logo"
                  className="h-14 md:h-16 w-auto block transition-transform duration-200 group-hover:scale-105"
                />
                <span className="font-mono text-[11px] uppercase text-secondary-purple">
                  MLH Season Sponsor // Pure Buttons
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* Public Sponsorship Tiers (no internal budget numbers) */}
        <Reveal variant="up" delay={180} className="mt-gutter-lg">
          <div className="bg-ink-black border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm">
            <span className="inline-block font-mono text-mono-sm uppercase bg-electric-gold text-ink-black px-gutter-sm py-gutter-xs border-2 border-brutal-black mb-gutter-md">
              SPONSORSHIP OPPORTUNITIES
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {SPONSOR_TIERS.map((s) => (
                <div
                  key={s.tier}
                  className="bg-deep-purple border-2 border-brutal-black p-gutter-md brutal-card-purple"
                >
                  <h4 className="font-headline text-title-md uppercase text-electric-gold">
                    {s.tier}
                  </h4>
                  <p className="font-body text-[14px] text-muted-lavender mt-gutter-xs">
                    {s.perks}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
