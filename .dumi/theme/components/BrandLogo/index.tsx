import React, { useId } from 'react';

export interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Antd-MS 3.0 Brand Mark
 * Precision interlocking modular "M" prism on a 32x32 optical grid.
 */
const BrandLogo: React.FC<BrandLogoProps> = ({ size = 26, className }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `ams-logo-bg-${uid}`;
  const sheenId = `ams-logo-sheen-${uid}`;
  const facetId = `ams-logo-facet-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="2" y1="1" x2="30" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0047D6" />
          <stop offset="56%" stopColor="#0066FF" />
          <stop offset="100%" stopColor="#0891B2" />
        </linearGradient>
        <linearGradient id={sheenId} x1="4" y1="2" x2="18" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={facetId} x1="16" y1="15" x2="16" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A5F3FC" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>

      {/* Precision squircle badge */}
      <rect x="1" y="1" width="30" height="30" rx="8.5" fill={`url(#${bgId})`} />
      <rect x="1" y="1" width="30" height="30" rx="8.5" fill={`url(#${sheenId})`} />
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="8"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* Left architectural pillar & rising diagonal */}
      <path
        d="M7.5 22.6V10.55C7.5 9.42 8.86 8.85 9.66 9.65L16 16L13.5 18.5L11.1 16.1V22.6C11.1 23.26 10.56 23.8 9.9 23.8H8.7C8.04 23.8 7.5 23.26 7.5 22.6Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />

      {/* Right interlocking pillar & descending diagonal */}
      <path
        d="M24.5 22.6V10.55C24.5 9.42 23.14 8.85 22.34 9.65L16 16L13.5 18.5L15.15 20.15C15.62 20.62 16.38 20.62 16.85 20.15L20.9 16.1V22.6C20.9 23.26 21.44 23.8 22.1 23.8H23.3C23.96 23.8 24.5 23.26 24.5 22.6Z"
        fill="#FFFFFF"
      />

      {/* Luminous cyan fold prism at the schema convergence point */}
      <path
        d="M16 15.85L18.55 18.4L16.85 20.1C16.38 20.57 15.62 20.57 15.15 20.1L13.45 18.4L16 15.85Z"
        fill={`url(#${facetId})`}
      />
    </svg>
  );
};

export default BrandLogo;
