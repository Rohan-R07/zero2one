import React from 'react';
import { TICKER_ITEMS } from '../data/siteContent';

const VARIANT_STYLES = {
  purple: 'bg-neon-purple text-on-neon-purple',
  gold: 'bg-electric-gold text-on-electric-gold',
  ink: 'bg-ink-black text-electric-gold',
};

export default function TickerBar({
  items = TICKER_ITEMS,
  variant = 'purple',
  reverse = false,
  className = '',
}) {
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`ticker-wrap border-b-[3px] border-brutal-black py-gutter-xs overflow-hidden select-none ${VARIANT_STYLES[variant]} ${className}`.trim()}
    >
      <div
        className={`${
          reverse ? 'animate-ticker-reverse' : 'animate-ticker'
        } font-mono text-mono-sm uppercase`}
      >
        {repeatedItems.map((item, index) => (
          <React.Fragment key={`${item}-${index}`}>
            <span className="mx-gutter-md whitespace-nowrap">{item}</span>
            <span className="mx-gutter-sm opacity-70" aria-hidden="true">
              //
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
