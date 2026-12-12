import React, { useId } from 'react';

export interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Fluid Folded Ribbon "N" Brand Mark (Proposal 1)
 * Pure vector geometric reconstruction on a 32x32 optical grid.
 */
const BrandLogo: React.FC<BrandLogoProps> = ({ size = 26, className }) => {
  const uid = useId().replace(/:/g, '');
  const leftPillarId = `neo-left-${uid}`;
  const rightPillarId = `neo-right-${uid}`;
  const leftFoldShadowId = `neo-lshadow-${uid}`;
  const rightFoldShadowId = `neo-rshadow-${uid}`;
  const diagMainId = `neo-diag-${uid}`;
  const diagCyanId = `neo-cyan-${uid}`;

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
        <linearGradient
          id={leftPillarId}
          x1="5"
          y1="27"
          x2="13"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0066FF" />
          <stop offset="55%" stopColor="#0044CC" />
          <stop offset="100%" stopColor="#071B42" />
        </linearGradient>
        <linearGradient
          id={rightPillarId}
          x1="27"
          y1="5"
          x2="19"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0066FF" />
          <stop offset="55%" stopColor="#0044CC" />
          <stop offset="100%" stopColor="#071B42" />
        </linearGradient>
        <linearGradient
          id={leftFoldShadowId}
          x1="6"
          y1="9"
          x2="13"
          y2="19"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#040E24" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#040E24" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={rightFoldShadowId}
          x1="26"
          y1="23"
          x2="19"
          y2="13"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#040E24" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#040E24" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={diagMainId}
          x1="7"
          y1="6"
          x2="24"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0A78FF" />
          <stop offset="52%" stopColor="#0062FF" />
          <stop offset="100%" stopColor="#0052E0" />
        </linearGradient>
        <linearGradient
          id={diagCyanId}
          x1="13"
          y1="7"
          x2="25"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="48%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#007BFF" />
        </linearGradient>
      </defs>

      {/* Left vertical folded ribbon pillar */}
      <path
        d="M5.2 26.8V11.2C5.2 9.45 6.85 8.55 8.2 9.7L12.7 13.7V20.9C12.7 22.65 11.7 24.1 10.1 24.8L5.2 26.8Z"
        fill={`url(#${leftPillarId})`}
      />
      {/* Deep inner fold shadow under top-left bend */}
      <path
        d="M5.2 11.2C5.2 9.45 6.85 8.55 8.2 9.7L12.7 13.7V17.4L7.2 12.1C6.2 11.2 5.4 11.5 5.2 12.6V11.2Z"
        fill={`url(#${leftFoldShadowId})`}
      />

      {/* Right vertical folded ribbon pillar (180-deg symmetric) */}
      <path
        d="M26.8 5.2V20.8C26.8 22.55 25.15 23.45 23.8 22.3L19.3 18.3V11.1C19.3 9.35 20.3 7.9 21.9 7.2L26.8 5.2Z"
        fill={`url(#${rightPillarId})`}
      />
      {/* Deep inner fold shadow under bottom-right bend */}
      <path
        d="M26.8 20.8C26.8 22.55 25.15 23.45 23.8 22.3L19.3 18.3V14.6L24.8 19.9C25.8 20.8 26.6 20.5 26.8 19.4V20.8Z"
        fill={`url(#${rightFoldShadowId})`}
      />

      {/* Central sweeping diagonal ribbon (cobalt body) */}
      <path
        d="M5.6 10.4L10.2 6.2C11.45 5.05 13.45 5.2 14.5 6.55L26.2 21.4C26.7 22.05 26.25 22.95 25.4 23.35L21.8 25.8C20.55 26.95 18.55 26.8 17.5 25.45L6.5 11.5C5.9 10.75 5.2 11.15 5.2 12.05C5.2 11.35 5.3 10.75 5.6 10.4Z"
        fill={`url(#${diagMainId})`}
      />

      {/* Luminous electric-cyan diagonal facet on upper-right slope */}
      <path
        d="M14.15 6.18C14.28 6.3 14.4 6.42 14.5 6.55L26.2 21.4C26.52 21.82 26.42 22.38 26.02 22.82L21.8 25.8C20.78 26.74 19.22 26.82 18.12 26.02L14.15 6.18Z"
        fill={`url(#${diagCyanId})`}
      />
    </svg>
  );
};

export default BrandLogo;
