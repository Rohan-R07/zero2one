import React, { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/siteContent';
import Button from './Button';
import ScrollProgress from './ScrollProgress';

export default function Navbar({ onRegister }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  const toggleMenu = () => setMobileOpen((prev) => !prev);
  const closeMenu = () => setMobileOpen(false);

  // Scrollspy active link highlight
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-deep-purple border-b-[3px] border-brutal-black">
      <div className="max-w-[1360px] mx-auto pl-gutter-md md:pl-gutter-lg pr-[86px] sm:pr-[104px] md:pr-[132px] h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          onClick={() => {
            closeMenu();
            setActiveId('');
          }}
          className="group inline-flex items-center gap-gutter-sm bg-ink-black px-gutter-md py-gutter-xs border-[3px] border-brutal-black brutal-shadow-sm brutal-btn"
        >
          <span className="font-display text-title-lg uppercase text-electric-gold">ZERO2ONE</span>
        </a>

        <nav
          className="hidden lg:flex items-center gap-gutter-xs bg-ink-black p-gutter-xs border-[3px] border-brutal-black"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-mono text-mono-sm uppercase px-gutter-md py-gutter-xs transition-colors duration-snap ${
                  isActive
                    ? 'bg-neon-purple text-on-neon-purple'
                    : 'text-off-white hover:bg-neon-purple hover:text-on-neon-purple'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Button onClick={onRegister} variant="primary" size="sm">
            Register
          </Button>
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-2"
            onClick={toggleMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-ink-black text-off-white border-[3px] border-brutal-black brutal-shadow-sm"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-2"
          aria-label="Mobile navigation"
          className="lg:hidden bg-ink-black border-t-[3px] border-brutal-black px-gutter-md py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`font-mono text-mono-md uppercase py-gutter-xs transition-colors duration-snap ${
                    isActive ? 'text-electric-gold' : 'text-off-white hover:text-electric-gold'
                  }`}
                >
                  {link.mobileLabel}
                </a>
              );
            })}
          </div>
        </nav>
      )}

      <ScrollProgress />
    </header>
  );
}
