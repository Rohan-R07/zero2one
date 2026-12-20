import React, { useEffect, useRef, useState } from 'react';

/**
 * Clean vector arrow custom cursor for fine-pointer desktops.
 */
export default function CustomCursor() {
  const pointerRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState('default'); // default | action | grab | input

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const detectMode = (rawEl) => {
      const el = rawEl && rawEl.nodeType === 1 ? rawEl : rawEl && rawEl.parentElement;
      if (!el || !el.closest) {
        setMode('default');
        return;
      }
      if (el.closest('input, textarea, select')) {
        setMode('input');
        return;
      }
      if (el.closest('[data-cursor="grab"]')) {
        setMode('grab');
        return;
      }
      if (el.closest('a, button, [role="button"]')) {
        setMode('action');
        return;
      }
      setMode('default');
    };

    const onMove = (e) => {
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);
      detectMode(e.target);
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!enabled) return null;

  const show = visible && mode !== 'input';

  return (
    <div
      ref={pointerRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[216]"
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        className={`transition-transform duration-100 origin-top-left -translate-x-[2px] -translate-y-[2px] drop-shadow-[2px_2px_0_rgba(16,9,29,0.95)] ${
          !show ? 'opacity-0 scale-75' : pressed ? 'opacity-100 scale-90' : 'opacity-100 scale-100'
        }`}
      >
        <path
          d="M3 2.5L22.5 11.5L13.5 13.8L10.2 22.8L3 2.5Z"
          fill={mode === 'action' ? '#A855F7' : mode === 'grab' ? '#F7F1FF' : '#D6A800'}
          stroke="#000000"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
