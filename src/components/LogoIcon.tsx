import React from 'react';

export const LogoIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer lime border */}
      <path d="M50 2 L98 50 L50 98 L2 50 Z" fill="#c1d72e" />
      {/* White gap */}
      <path d="M50 6 L94 50 L50 94 L6 50 Z" fill="white" />
      {/* Dark interior */}
      <path d="M50 10 L90 50 L50 90 L10 50 Z" fill="#2d3136" />
      
      {/* Middle line and circle */}
      <rect x="47" y="20" width="6" height="70" fill="white" />
      <circle cx="50" cy="15" r="12" fill="#c1d72e" />
      
      {/* Left line and circle */}
      <rect x="27" y="45" width="6" height="35" fill="white" />
      <circle cx="30" cy="45" r="10" fill="#c1d72e" />
      
      {/* Right line and circle */}
      <rect x="67" y="45" width="6" height="35" fill="white" />
      <circle cx="70" cy="45" r="10" fill="#c1d72e" />
    </svg>
  );
};
