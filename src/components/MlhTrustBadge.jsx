import React from 'react';
import trustBadgeYellow from '../assets/mlh/mlh-trust-badge-2027-yellow.svg';

/**
 * Official Major League Hacking 2027 Hackathon Season Member Event Badge.
 * Per https://www.mlh.com/brand-guidelines, recommended in the top-right corner.
 */
export default function MlhTrustBadge() {
  return (
    <a
      id="mlh-trust-badge"
      href="https://www.mlh.com/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2027-season&utm_content=yellow"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Major League Hacking 2027 Hackathon Season"
      className="fixed top-0 right-3 md:right-5 z-[60] block w-[58px] sm:w-[68px] md:w-[82px] transition-transform duration-200 ease-out hover:translate-y-1 focus:outline-none focus:ring-2 focus:ring-electric-gold"
    >
      <img
        src={trustBadgeYellow}
        alt="Major League Hacking 2027 Hackathon Season"
        className="w-full h-auto block drop-shadow-[0_6px_0_rgba(0,0,0,0.45)]"
      />
    </a>
  );
}
