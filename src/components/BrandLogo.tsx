import React from 'react';

export interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  iconOnly?: boolean;
  className?: string;
}

const SIZE_CONFIG = {
  sm: {
    iconPx: 30,
    titleClass: 'text-base',
    badgeClass: 'text-[9px] px-1.5 py-0.5',
    gapClass: 'gap-2',
    wordGapClass: 'gap-1.5',
  },
  md: {
    iconPx: 36,
    titleClass: 'text-lg',
    badgeClass: 'text-[10px] px-2 py-0.5',
    gapClass: 'gap-2.5',
    wordGapClass: 'gap-2',
  },
  lg: {
    iconPx: 44,
    titleClass: 'text-2xl',
    badgeClass: 'text-xs px-2.5 py-0.5',
    gapClass: 'gap-3',
    wordGapClass: 'gap-2',
  },
};

/**
 * Generates a standalone horizontal vector SVG string for brand downloads.
 */
export function buildBrandLogoSvg(variant: 'light' | 'dark' = 'light'): string {
  const isDark = variant === 'dark';
  const bgFill = isDark ? '#0F172A' : '#FFFFFF';
  const primaryBracket = isDark ? '#F8FAFC' : '#0F172A';
  const textFill = isDark ? '#F8FAFC' : '#0F172A';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" width="320" height="64" fill="none">
  <rect width="320" height="64" rx="10" fill="${bgFill}" />
  <g transform="translate(16, 12)">
    <path d="M17.5 10L8.5 20L17.5 30" stroke="${primaryBracket}" stroke-width="3.5" stroke-linecap="square" stroke-linejoin="miter" />
    <path d="M22.5 10L31.5 20L22.5 30" stroke="#0D9488" stroke-width="3.5" stroke-linecap="square" stroke-linejoin="miter" />
    <rect x="16.5" y="16.5" width="7" height="7" rx="1" fill="#EA580C" />
  </g>
  <text x="68" y="40" fill="${textFill}" font-family="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif" font-size="24" font-weight="800" letter-spacing="-0.7">KodingKu</text>
  <rect x="194" y="21" width="74" height="22" rx="5" fill="#CCFBF1" />
  <text x="231" y="36" text-anchor="middle" fill="#0D9488" font-family="'JetBrains Mono', Consolas, monospace" font-size="11" font-weight="700" letter-spacing="0.8">DIGITAL</text>
</svg>`;
}

/**
 * Modular Code Monogram: bespoke geometric SVG emblem + structured typography lockup.
 */
export default function BrandLogo({
  variant = 'light',
  size = 'md',
  iconOnly = false,
  className = '',
}: BrandLogoProps) {
  const cfg = SIZE_CONFIG[size];
  const isDark = variant === 'dark';
  const primaryBracketColor = isDark ? '#F8FAFC' : '#0F172A';
  const wordmarkColor = isDark ? 'text-[#F8FAFC]' : 'text-[#0F172A]';

  return (
    <span className={`inline-flex items-center ${cfg.gapClass} select-none ${className}`}>
      <svg
        width={cfg.iconPx}
        height={cfg.iconPx}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left interlocking architectural angle bracket */}
        <path
          d="M17.5 10L8.5 20L17.5 30"
          stroke={primaryBracketColor}
          strokeWidth="3.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Right interlocking architectural angle bracket */}
        <path
          d="M22.5 10L31.5 20L22.5 30"
          stroke="#0D9488"
          strokeWidth="3.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Centered solid Burnt Orange square node (packaged digital product) */}
        <rect x="16.5" y="16.5" width="7" height="7" rx="1" fill="#EA580C" />
      </svg>

      {!iconOnly && (
        <span className={`inline-flex items-center ${cfg.wordGapClass}`}>
          <span
            className={`font-extrabold leading-none ${cfg.titleClass} ${wordmarkColor}`}
            style={{ letterSpacing: '-0.03em' }}
          >
            KodingKu
          </span>
          <span
            className={`font-mono-tabular inline-flex items-center rounded bg-[#CCFBF1] font-bold uppercase tracking-wider text-[#0D9488] leading-none ${cfg.badgeClass}`}
          >
            DIGITAL
          </span>
        </span>
      )}
    </span>
  );
}
