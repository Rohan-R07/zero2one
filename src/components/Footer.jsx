import React from 'react';
import { FOOTER_LINKS } from '../data/siteContent';

export default function Footer() {
  return (
    <footer className="bg-ink-black text-on-ink-black">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div>
          <span className="font-display text-headline-md uppercase text-off-white">ZERO2ONE</span>
          <p className="font-mono text-mono-sm text-electric-gold uppercase mt-gutter-xs">
            24-HOUR HACKATHON • BENGALURU, INDIA
          </p>
        </div>
        <div className="flex flex-wrap gap-gutter-lg font-mono text-mono-sm uppercase text-muted-lavender">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-electric-gold">
              {link.label}
            </a>
          ))}
        </div>
        <span className="font-mono text-mono-sm text-muted-lavender uppercase">
          CONCEPT 02 // PROVISIONAL
        </span>
      </div>
    </footer>
  );
}
