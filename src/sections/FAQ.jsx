import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteContent';

export default function FAQ() {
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
  };

  return (
    <section id="faq" className="bg-ink-black border-b-[3px] border-brutal-black">
      <div className="max-w-[1360px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section">
        <div className="mb-gutter-xl">
          <span className="font-mono text-mono-sm text-electric-gold uppercase">FAQ</span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-off-white">
            FREQUENTLY ASKED
          </h2>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-start"
          data-component-id="accordion-group"
          data-component-type="accordion"
          data-component-variant="group"
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.has(item.id);
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="bg-deep-purple border-[3px] border-brutal-black brutal-shadow-sm"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-gutter-md p-gutter-md cursor-pointer text-left font-headline text-title-md uppercase text-off-white"
                >
                  <span data-design-text-token="title-md">{item.question}</span>
                  <span
                    className={`material-symbols-outlined text-electric-gold transition-transform duration-accordion ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  >
                    add
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    className="p-gutter-md border-t-[3px] border-brutal-black bg-ink-black text-muted-lavender"
                  >
                    <p className="font-body text-body-md" data-design-text-token="body-md">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
