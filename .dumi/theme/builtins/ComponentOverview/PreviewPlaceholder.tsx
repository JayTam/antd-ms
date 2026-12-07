import React, { memo } from 'react';

/** Shared preview stub until per-component SVGs exist. */
const PreviewPlaceholder: React.FC = () => (
  <svg
    className="ams-overview-preview-svg"
    viewBox="0 0 160 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="12" y="14" width="136" height="68" rx="8" fill="#fff" stroke="#d7dee7" />
    <rect x="22" y="24" width="48" height="8" rx="4" fill="#c5ced9" />
    <rect x="22" y="40" width="116" height="6" rx="3" fill="#e4e9ef" />
    <rect x="22" y="52" width="92" height="6" rx="3" fill="#e4e9ef" />
    <rect x="22" y="64" width="36" height="8" rx="4" fill="#006eff" fillOpacity="0.72" />
    <rect x="64" y="64" width="28" height="8" rx="4" fill="#d7dee7" />
  </svg>
);

export default memo(PreviewPlaceholder);
