import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteContent';
import Reveal from '../components/Reveal';
import DraggableSticker from '../components/DraggableSticker';

export default function FAQ({ onInteraction }) {
  const [openIds, setOpenIds] = useState(() => new Set([FAQ_ITEMS[0].id]));

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    if (onInteraction) onInteraction();
  };

  return (
    <section id="faq" className="relative bg-ink-black border-b-[3px] border-brutal-black overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <Reveal
          variant="up"
          className="mb-gutter-lg flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg"
        >
          <div>
            <span className="font-mono text-mono-sm text-electric-gold uppercase">FAQ</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
              FREQUENTLY ASKED
            </h2>
          </div>

          {/* Interactive draggable zine stickers toy bar */}
          <div className="flex flex-col items-start lg:items-end gap-2">
            <span className="font-mono text-[11px] uppercase text-muted-lavender">
              [DRAG THE STICKERS]
            </span>
            <div className="flex flex-wrap items-center gap-3 py-1">
              <DraggableSticker
                initialRotate={-4}
                className="bg-electric-gold text-ink-black"
                onGrab={onInteraction}
              >
                ★ 24H SPRINT
              </DraggableSticker>
              <DraggableSticker
                initialRotate={3}
                className="bg-neon-purple text-ink-black"
                onGrab={onInteraction}
              >
                SHIP &gt; SLEEP
              </DraggableSticker>
              <DraggableSticker
                initialRotate={-2}
                className="bg-off-white text-ink-black"
                onGrab={onInteraction}
              >
                BLR // ED.01
              </DraggableSticker>
              <DraggableSticker
                initialRotate={5}
                className="bg-secondary-purple text-electric-gold"
                onGrab={onInteraction}
              >
                NO KEYNOTES
              </DraggableSticker>
            </div>
          </div>
        </Reveal>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-start relative z-10"
          data-component-id="accordion-group"
          data-component-type="accordion"
          data-component-variant="group"
        >
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIds.has(item.id);
            const panelId = `faq-panel-${item.id}`;
            return (
              <Reveal key={item.id} variant="up" delay={idx * 70}>
                <div className="bg-deep-purple border-[3px] border-brutal-black brutal-shadow-sm brutal-card-purple">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-gutter-md p-gutter-md cursor-pointer text-left font-headline text-title-md uppercase text-off-white hover:text-electric-gold transition-colors duration-snap"
                  >
                    <span data-design-text-token="title-md">{item.question}</span>
                    <span
                      className={`material-symbols-outlined text-electric-gold shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                      aria-hidden="true"
                    >
                      add
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    data-open={isOpen ? 'true' : 'false'}
                    className="accordion-content"
                  >
                    <div className="accordion-inner">
                      <div className="p-gutter-md border-t-[3px] border-brutal-black bg-ink-black text-muted-lavender">
                        <p className="font-body text-body-md" data-design-text-token="body-md">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
