import React from 'react';

const PATTERNS = [0, 1, 2, 1, 3, 2, 0, 2, 3, 1, 2, 0, 1, 3, 2, 1, 0, 2, 3, 1];

/**
 * Stepped pixel-block section transition wipe inspired by DeFy'27.
 */
export default function PixelDivider({
  topColor = '#10091D',
  bottomColor = '#D6A800',
  accentColor = '#A855F7',
  flip = false,
}) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-8 md:h-11 overflow-hidden border-b-[3px] border-brutal-black select-none"
      style={{ backgroundColor: topColor }}
    >
      <div
        className={`w-full h-full grid grid-cols-10 md:grid-cols-20 ${
          flip ? 'rotate-180' : ''
        }`}
        style={{
          gridTemplateColumns: 'repeat(20, minmax(0, 1fr))',
        }}
      >
        {PATTERNS.map((step, i) => {
          const heightPct = step === 0 ? 25 : step === 1 ? 50 : step === 2 ? 75 : 100;
          return (
            <div key={i} className="relative h-full flex flex-col justify-end">
              {step === 2 && i % 3 === 0 && (
                <div
                  className="w-full h-[22%] border-t-2 border-brutal-black"
                  style={{ backgroundColor: accentColor }}
                />
              )}
              <div
                className="w-full border-t-2 border-brutal-black"
                style={{
                  height: `${heightPct}%`,
                  backgroundColor: bottomColor,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
