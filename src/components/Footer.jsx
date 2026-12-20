import React from 'react';
import { FOOTER_LINKS } from '../data/siteContent';
import mlhLogoWhite from '../assets/mlh/mlh-logo-white.svg';

export default function Footer() {
  return (
    <footer className="bg-ink-black text-on-ink-black">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg pt-gutter-xl pb-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div>
          <span className="font-display text-headline-md uppercase text-off-white">ZERO2ONE</span>
          <p className="font-mono text-mono-sm text-electric-gold uppercase mt-gutter-xs">
            26–27 MARCH 2027 • SAPTHAGIRI NPS UNIVERSITY, BENGALURU
          </p>
          <p className="font-mono text-[11px] text-muted-lavender uppercase mt-1">
            DEPT. OF CSE-AIML × ERROR ZERO TECHNICAL CLUB
          </p>
        </div>

        <div className="flex flex-wrap gap-gutter-lg font-mono text-mono-sm uppercase text-muted-lavender">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-electric-gold transition-colors duration-snap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Official white MLH logo on dark background per MLH brand guidelines */}
        <a
          href="https://www.mlh.com/seasons/2027/events"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-gutter-sm opacity-95 hover:opacity-100 transition-opacity"
          aria-label="Major League Hacking 2027 Season Member Event"
        >
          <span className="font-mono text-[11px] uppercase text-muted-lavender text-right leading-tight">
            Official
            <br />
            Member Event
          </span>
          <img
            src={mlhLogoWhite}
            alt="Major League Hacking"
            className="h-9 w-auto block"
          />
        </a>
      </div>
    </footer>
  );
}
