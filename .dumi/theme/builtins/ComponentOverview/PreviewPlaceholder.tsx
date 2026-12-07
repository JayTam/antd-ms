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
    <rect x="12" y="14" width="136" height="68" rx="8" fill="#fff" stroke="#d9e0e8" />
    <rect x="22" y="24" width="46" height="8" rx="4" fill="#c8d1db" />
    <rect x="22" y="40" width="112" height="6" rx="3" fill="#e3e8ee" />
    <rect x="22" y="52" width="88" height="6" rx="3" fill="#e3e8ee" />
    <rect x="22" y="64" width="34" height="8" rx="4" fill="#006eff" fillOpacity="0.45" />
    <rect x="62" y="64" width="26" height="8" rx="4" fill="#d5dde6" />
  </svg>
);

export default memo(PreviewPlaceholder);
