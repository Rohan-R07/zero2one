import React, { useEffect, useRef } from 'react';

const GLYPHS = ['0', '1', '+', '↗', '✦', '□', '0', '1', '/'];

/**
 * Interactive cursor-reactive geometric glyph matrix inspired by DeFy'27.
 * Lightweight pure Canvas 2D — 60fps with zero WebGL bloat.
 */
export default function HeroGlyphCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cellSize = 44;
    let cells = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const buildGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cells = [];
      const cols = Math.ceil(width / cellSize) + 1;
      const rows = Math.ceil(height / cellSize) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const seed = Math.sin(r * 12.9898 + c * 78.233) * 43758.5453;
          const frac = seed - Math.floor(seed);
          cells.push({
            x: c * cellSize + cellSize / 2,
            y: r * cellSize + cellSize / 2,
            glyph: GLYPHS[Math.floor(frac * GLYPHS.length)],
            phase: frac * Math.PI * 2,
            isGold: frac > 0.84,
          });
        }
      }
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const t = time * 0.0012;
      const radius = 175;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxDist = Math.hypot(cx, cy) || 1;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const edgeDist = Math.hypot(cell.x - cx, cell.y - cy) / maxDist;
        const baseAlpha = Math.max(0.06, 0.34 - edgeDist * 0.2);

        let dx = cell.x - mouse.x;
        let dy = cell.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        let ox = 0;
        let oy = 0;
        let boost = 0;

        if (mouse.active && dist < radius && dist > 0.1) {
          const strength = 1 - dist / radius;
          const push = strength * strength * 20;
          ox = (dx / dist) * push;
          oy = (dy / dist) * push;
          boost = strength;
        }

        const wave = prefersReduced ? 0 : Math.sin(t + cell.phase) * 0.5 + 0.5;
        const size = 12 + boost * 7 + wave * 1.5;
        ctx.font = `700 ${size.toFixed(1)}px "IBM Plex Mono", monospace`;

        if (boost > 0.35) {
          ctx.fillStyle = cell.isGold
            ? `rgba(214, 168, 0, ${Math.min(0.95, 0.55 + boost * 0.45)})`
            : `rgba(168, 85, 247, ${Math.min(0.92, 0.48 + boost * 0.45)})`;
        } else {
          const alpha = Math.min(0.55, baseAlpha + wave * 0.08);
          ctx.fillStyle = cell.isGold
            ? `rgba(214, 168, 0, ${alpha * 0.85})`
            : `rgba(168, 85, 247, ${alpha * 0.7})`;
        }

        // Subtle glyph flicker when near pointer
        const glyph =
          boost > 0.55 && !prefersReduced
            ? GLYPHS[(Math.floor(t * 6) + i) % GLYPHS.length]
            : cell.glyph;

        ctx.fillText(glyph, cell.x + ox, cell.y + oy);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
    };

    const handleLeave = () => {
      mouse.active = false;
    };

    buildGrid();
    draw(0);

    window.addEventListener('resize', buildGrid);
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
