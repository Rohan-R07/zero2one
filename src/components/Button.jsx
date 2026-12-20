import React from 'react';

const VARIANT_CLASSES = {
  primary: 'bg-electric-gold text-on-electric-gold',
  secondary: 'bg-neon-purple text-on-neon-purple',
};

const SIZE_CLASSES = {
  sm: 'px-gutter-lg py-gutter-sm brutal-shadow-sm',
  lg: 'px-gutter-xl py-gutter-md brutal-shadow-md',
  xl: 'px-gutter-xl py-gutter-md brutal-shadow-lg',
};

export default function Button({
  href = '#register',
  variant = 'primary',
  size = 'lg',
  icon,
  className = '',
  children,
}) {
  const baseClass =
    'inline-flex items-center justify-center gap-gutter-sm font-label text-label-lg uppercase border-[3px] border-brutal-black brutal-btn transition-transform duration-snap ease-snap';

  return (
    <a
      href={href}
      data-component-id={`button-${variant}`}
      data-component-type="button"
      data-component-variant={variant}
      className={`${baseClass} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()}
    >
      <span data-design-text-token="label-lg">{children}</span>
      {icon && (
        <span className="material-symbols-outlined" aria-hidden="true">
          {icon}
        </span>
      )}
    </a>
  );
}
