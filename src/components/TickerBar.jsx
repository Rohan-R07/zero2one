import React from 'react';
import { TICKER_ITEMS } from '../data/siteContent';

export default function TickerBar() {
  const repeatedItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="bg-neon-purple text-on-neon-purple border-b-[3px] border-brutal-black py-gutter-xs overflow-hidden">
      <div className="animate-ticker font-mono text-mono-sm uppercase">
        {repeatedItems.map((item, index) => (
          <React.Fragment key={`${item}-${index}`}>
            <span className="mx-gutter-md">{item}</span>
            {index < repeatedItems.length - 1 && (
              <span className="mx-gutter-md" aria-hidden="true">
                //
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
