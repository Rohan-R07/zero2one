import React, { useState } from 'react';

const STAMP_LIST = [
  { id: 'chai', icon: '☕', label: 'CHAI' },
  { id: 'prompt', icon: '⚡', label: 'PROMPT' },
  { id: 'deploy', icon: '🚀', label: 'DEPLOY' },
];

/**
 * Floating bottom-left zine coupon stamp tracker.
 * Inspired by Hack Canada's scavenger hunt.
 */
export default function StampCollector({ collected, onOpenRegister }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const count = collected.size;
  const allFound = count === STAMP_LIST.length;

  return (
      <div className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2">
        {drawerOpen && (
          <div className="bg-ink-black border-[3px] border-brutal-black brutal-shadow-gold p-gutter-md w-64 animate-modal-pop">
            <div className="flex items-center justify-between border-b-2 border-secondary-purple pb-2 mb-2">
              <span className="font-mono text-[11px] uppercase text-electric-gold">
                ZINE HUNT // {count}/3
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close stamp tracker"
                className="text-muted-lavender hover:text-off-white text-sm font-mono"
              >
                ✕
              </button>
            </div>
            <p className="font-body text-[13px] text-muted-lavender mb-3">
              {allFound
                ? 'Legend status unlocked! All 3 hidden festival stamps collected.'
                : 'Spot & click the 3 hidden sticker stamps across the page to unlock VIP confetti!'}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {STAMP_LIST.map((s) => {
                const got = collected.has(s.id);
                return (
                  <div
                    key={s.id}
                    className={`border-2 border-brutal-black p-2 text-center font-mono text-[10px] uppercase transition-colors ${
                      got
                        ? 'bg-electric-gold text-ink-black font-bold'
                        : 'bg-deep-purple text-muted-lavender/50 border-dashed border-secondary-purple'
                    }`}
                  >
                    <span className="block text-base leading-none mb-1">{got ? s.icon : '?'}</span>
                    {s.label}
                  </div>
                );
              })}
            </div>
            {allFound && (
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenRegister();
                }}
                className="mt-3 w-full bg-neon-purple text-ink-black font-mono text-[11px] font-bold uppercase py-2 border-2 border-brutal-black brutal-btn"
              >
                Claim VIP Pass →
              </button>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          className={`inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase px-3 py-2 border-[3px] border-brutal-black brutal-shadow-sm brutal-btn ${
            allFound
              ? 'bg-electric-gold text-ink-black'
              : 'bg-deep-purple text-off-white'
          }`}
        >
          <span>{allFound ? '★' : '◈'}</span>
          <span>
            {allFound ? 'VIP UNLOCKED' : `STAMPS ${count}/3`}
          </span>
        </button>
      </div>
  );
}
