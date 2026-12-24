import React from 'react';

const iconBase = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.5',
  strokeLinecap: 'square',
  strokeLinejoin: 'miter',
};

export function RFluentWordmark({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="inline-flex items-center justify-center w-8 h-8 border border-current font-mono text-xs font-bold tracking-tighter relative">
        <span>RF</span>
        <span
          className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#EF4960]"
          aria-hidden="true"
        />
      </span>
      {!compact && (
        <span className="inline-flex items-baseline gap-2">
          <span className="font-mono text-sm sm:text-[15px] font-bold uppercase tracking-[0.18em]">
            RFLUENT
          </span>
        </span>
      )}
    </span>
  );
}

/** Crisp 1px geometric heart icon (full / empty / infinite) for Game HUD */
export function TmHeart({ size = 14, state = 'full', className = '' }) {
  if (state === 'infinite') {
    return (
      <span
        className={`font-mono font-bold leading-none ${className}`}
        style={{ fontSize: `${size}px` }}
        aria-hidden="true"
      >
        ∞
      </span>
    );
  }
  const filled = state === 'full';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M8 13.5L2 7.5V4.5L4.5 2.5H6.5L8 4L9.5 2.5H11.5L14 4.5V7.5L8 13.5Z" />
    </svg>
  );
}

/** Sharp tactical Boss crown/diamond emblem */
export function TmBossEmblem({ size = 13, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M2 12.5L1.5 4.5L5.5 7.5L8 3L10.5 7.5L14.5 4.5L14 12.5H2Z" />
    </svg>
  );
}

/** Geometric 1px RPG Dialogue Portrait for Tutor IA */
export function TmTutorPortrait({ active = false, size = 40 }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="relative border border-[#F2F2EC] bg-[#101010] flex items-center justify-center shrink-0 select-none"
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#F2F2EC"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        {/* Geometric terminal visor */}
        <rect x="3" y="4" width="18" height="14" />
        <path d="M8 21H16M12 18V21" />
        {/* Eyes */}
        <rect
          x="7.5"
          y="9"
          width="2.5"
          height={active ? '3.5' : '2.5'}
          fill="#EF4960"
          stroke="none"
        />
        <rect
          x="14"
          y="9"
          width="2.5"
          height={active ? '3.5' : '2.5'}
          fill="#EF4960"
          stroke="none"
        />
        {/* Voice bar */}
        <path d={active ? 'M8.5 14.5H15.5' : 'M10 14.5H14'} stroke="#F2F2EC" />
      </svg>
      <span
        className={`absolute -top-1 -right-1 w-2 h-2 bg-[#EF4960] ${
          active ? 'animate-tm-pulse' : ''
        }`}
      />
    </div>
  );
}

export function TmSpeaker({ size = 15, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M2 6H5L9 2.5V13.5L5 10H2V6Z" />
      <path d="M11.5 5.5C12.5 6.5 12.5 9.5 11.5 10.5" />
      <path d="M13.5 3.5C15 5.5 15 10.5 13.5 12.5" />
    </svg>
  );
}

export function TmSoundOff({ size = 15, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M2 6H5L9 2.5V13.5L5 10H2V6Z" />
      <path d="M11.5 5.5L15 10.5M15 5.5L11.5 10.5" />
    </svg>
  );
}

export function TmSun({ size = 15, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <rect x="5.5" y="5.5" width="5" height="5" />
      <path d="M8 1.5V3.5M8 12.5V14.5M1.5 8H3.5M12.5 8H14.5M3.3 3.3L4.7 4.7M11.3 11.3L12.7 12.7M12.7 3.3L11.3 4.7M4.7 11.3L3.3 12.7" />
    </svg>
  );
}

export function TmMoon({ size = 15, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M12.5 10.2A5.5 5.5 0 0 1 5.8 3.5A5.5 5.5 0 1 0 12.5 10.2Z" />
    </svg>
  );
}

export function TmGear({ size = 15, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <rect x="6" y="6" width="4" height="4" />
      <path d="M8 1.5V4M8 12V14.5M1.5 8H4M12 8H14.5M3.4 3.4L5.2 5.2M10.8 10.8L12.6 12.6M12.6 3.4L10.8 5.2M5.2 10.8L3.4 12.6" />
    </svg>
  );
}

export function TmClose({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M3 3L13 13M13 3L3 13" />
    </svg>
  );
}

export function TmCheck({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M2.5 8.5L6.2 12.2L13.5 4" />
    </svg>
  );
}

export function TmLock({ size = 13, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" />
      <path d="M5.5 7V4.8A2.5 2.5 0 0 1 10.5 4.8V7" />
    </svg>
  );
}

export function TmUnlock({ size = 13, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" />
      <path d="M5.5 7V4.5A2.5 2.5 0 0 1 10.5 4.5" />
    </svg>
  );
}

export function TmSend({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M2 8H13.5M9 3.5L13.5 8L9 12.5" />
    </svg>
  );
}

export function TmKey({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <rect x="2" y="5.5" width="5" height="5" />
      <path d="M7 8H14M11.5 8V10.5M14 8V10.5" />
    </svg>
  );
}

export function TmEye({ size = 14, closed = false, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M1.5 8C3.5 4.5 12.5 4.5 14.5 8C12.5 11.5 3.5 11.5 1.5 8Z" />
      <rect x="7" y="7" width="2" height="2" fill="currentColor" />
      {closed && <path d="M2.5 13.5L13.5 2.5" />}
    </svg>
  );
}

export function TmTrash({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M2.5 4H13.5M6 4V2.5H10V4M4 4L4.7 13.5H11.3L12 4" />
    </svg>
  );
}

export function TmReplay({ size = 13, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M3 8A5 5 0 1 0 4.5 4.4L3 6" />
      <path d="M3 2.5V6H6.5" />
    </svg>
  );
}

export function TmAlert({ size = 15, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M8 2L14.5 13.5H1.5L8 2Z" />
      <path d="M8 6.5V9.5M8 11.5V11.8" />
    </svg>
  );
}

export function TmGrid({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <rect x="2" y="2" width="5" height="5" />
      <rect x="9" y="2" width="5" height="5" />
      <rect x="2" y="9" width="5" height="5" />
      <rect x="9" y="9" width="5" height="5" />
    </svg>
  );
}

export function TmList({ size = 14, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M2 4H14M2 8H14M2 12H14" />
    </svg>
  );
}

export function TmSplit({ size = 13, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} {...iconBase} aria-hidden="true">
      <path d="M2 8H6.5L10.5 4H14M6.5 8L10.5 12H14" />
    </svg>
  );
}
