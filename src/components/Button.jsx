import React, { useState } from 'react';

const VARIANT_CLASSES = {
  primary: 'bg-electric-gold text-on-electric-gold',
  secondary: 'bg-neon-purple text-on-neon-purple',
  ink: 'bg-ink-black text-off-white',
};

const SIZE_CLASSES = {
  sm: 'px-gutter-lg py-gutter-sm brutal-shadow-sm',
  lg: 'px-gutter-xl py-gutter-md brutal-shadow-md',
  xl: 'px-gutter-xl py-gutter-md brutal-shadow-lg',
};

export default function Button({
  href = '#register',
  onClick,
  variant = 'primary',
  size = 'lg',
  icon,
  cursorLabel,
  className = '',
  children,
}) {
  const [mag, setMag] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (size === 'sm') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setMag({ x: dx, y: dy });
  };

  const resetMag = () => setMag({ x: 0, y: 0 });

  const baseClass =
    'group inline-flex items-center justify-center gap-gutter-sm font-label text-label-lg uppercase border-[3px] border-brutal-black brutal-btn cursor-pointer';
  const combinedClass =
    `${baseClass} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  const style =
    mag.x !== 0 || mag.y !== 0
      ? { transform: `translate3d(${mag.x.toFixed(1)}px, ${mag.y.toFixed(1)}px, 0)` }
      : undefined;

  const inner = (
    <>
      <span data-design-text-token="label-lg">{children}</span>
      {icon && (
        <span
          className="material-symbols-outlined transition-transform duration-snap group-hover:translate-x-1"
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        onPointerMove={handleMove}
        onPointerLeave={resetMag}
        style={style}
        data-cursor-label={cursorLabel || 'OPEN ↗'}
        data-component-id={`button-${variant}`}
        data-component-type="button"
        data-component-variant={variant}
        className={combinedClass}
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={href}
      onPointerMove={handleMove}
      onPointerLeave={resetMag}
      style={style}
      data-cursor-label={cursorLabel || 'GO ↓'}
      data-component-id={`button-${variant}`}
      data-component-type="button"
      data-component-variant={variant}
      className={combinedClass}
    >
      {inner}
    </a>
  );
}
