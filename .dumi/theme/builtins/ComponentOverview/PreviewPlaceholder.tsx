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
    <rect width="160" height="96" rx="10" fill="#dfe6ee" />
    <rect x="10" y="10" width="140" height="76" rx="8" fill="#fff" stroke="#9aa7b5" strokeWidth="1.2" />
    <rect x="20" y="20" width="52" height="9" rx="4.5" fill="#6b7c8f" />
    <rect x="20" y="38" width="120" height="7" rx="3.5" fill="#c2ccd8" />
    <rect x="20" y="51" width="96" height="7" rx="3.5" fill="#c2ccd8" />
    <rect x="20" y="66" width="40" height="10" rx="5" fill="#006eff" />
    <rect x="66" y="66" width="30" height="10" rx="5" fill="#b7c2ce" />
  </svg>
);

export default memo(PreviewPlaceholder);
