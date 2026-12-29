import React from 'react';

interface BrandMarkProps {
  className?: string;
  strokeColor?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-6 h-6',
  strokeColor = 'currentColor',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 3L28 16L16 29L4 16L16 3Z"
      stroke={strokeColor}
      strokeWidth="1.2"
    />
    <path
      d="M16 7.5L23.5 16L16 24.5L8.5 16L16 7.5Z"
      stroke={strokeColor}
      strokeWidth="0.9"
      strokeOpacity="0.65"
    />
    <path
      d="M12.5 12.5L16 20.5L19.5 12.5"
      stroke={strokeColor}
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
