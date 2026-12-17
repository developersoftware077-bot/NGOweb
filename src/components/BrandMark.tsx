import React from 'react';

export const NgoLogoMark: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left & right cradling leaves / hands */}
    <path
      d="M11 35C6.5 29.5 6.5 21 12 16.5C13.8 22.5 16.2 27.2 20.5 31.5C17 34.5 13.5 35.8 11 35Z"
      fill="#4CAF50"
    />
    <path
      d="M37 35C41.5 29.5 41.5 21 36 16.5C34.2 22.5 31.8 27.2 27.5 31.5C31 34.5 34.5 35.8 37 35Z"
      fill="#8BC34A"
    />
    {/* Central caring heart */}
    <path
      d="M24 34C24 34 14 27.2 14 19.8C14 16.2 16.8 13.5 20.2 13.5C22.2 13.5 23.5 14.6 24 15.8C24.5 14.6 25.8 13.5 27.8 13.5C31.2 13.5 34 16.2 34 19.8C34 27.2 24 34 24 34Z"
      fill="#155CA6"
    />
    {/* Inner hopeful horizon & sun accent */}
    <circle cx="24" cy="10.2" r="2.6" fill="#F6C927" />
  </svg>
);

export const SufianTechMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M9 10.5L19.5 5L25 8L14.5 13.5L23 18.5L12.5 24L7 21L17.5 15.5L9 10.5Z"
      fill="currentColor"
    />
    <path
      d="M12.5 27L25 20.5"
      stroke="#F6C927"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);
