import React, { useRef, useState } from 'react';

/**
 * Tactile draggable/flickable zine sticker toy inspired by Hack Canada's draggable rocks.
 */
export default function DraggableSticker({
  children,
  initialRotate = -3,
  className = '',
  onGrab,
}) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const startRef = useRef({ x: 0, y: 0, px: 0, py: 0 });

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startRef.current = {
      x: e.clientX,
      y: e.clientY,
      px: pos.x,
      py: pos.y,
    };
    if (onGrab) onGrab();
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    setPos({
      x: startRef.current.px + (e.clientX - startRef.current.x),
      y: startRef.current.py + (e.clientY - startRef.current.y),
    });
  };

  const handlePointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  return (
    <span
      role="button"
      tabIndex={0}
      data-cursor="grab"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${
          dragging ? initialRotate + 4 : initialRotate
        }deg) scale(${dragging ? 1.08 : 1})`,
        touchAction: 'none',
      }}
      className={`inline-block select-none border-[3px] border-brutal-black font-mono text-[11px] font-bold uppercase px-3 py-1.5 brutal-shadow-sm transition-shadow ${
        dragging ? 'cursor-grabbing z-30 shadow-[8px_8px_0_#000]' : 'cursor-grab z-10 hover:scale-105'
      } ${className}`.trim()}
    >
      {children}
    </span>
  );
}
