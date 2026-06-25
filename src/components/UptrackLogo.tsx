import React from 'react';

interface UptrackLogoProps {
  className?: string;
  dark?: boolean;
  iconOnly?: boolean;
}

export default function UptrackLogo({ className = "h-8", dark = false, iconOnly = false }: UptrackLogoProps) {
  const textColor = dark ? "#ffffff" : "#24323c";
  const arrowColor = "#f16e39"; // Brand orange
  
  if (iconOnly) {
    return (
      <svg 
        viewBox="0 0 100 80" 
        className={className} 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Orange upward-pointing arrowhead aligned perfectly on top of the right stem */}
        <path 
          d="M42.5 11L54.5 25H30.5L42.5 11Z" 
          fill={arrowColor} 
        />
        {/* Custom U-shape stroke centered perfectly in the canvas */}
        <path 
          d="M18.5 37V56C18.5 62.6274 23.8726 68 30.5 68C37.1274 68 42.5 62.6274 42.5 56V25" 
          stroke={textColor} 
          strokeWidth="7.5" 
          strokeLinecap="butt" 
          strokeLinejoin="miter" 
        />
        {/* Custom P-shape stroke */}
        <path 
          d="M58.5 68V25H70.5C76.5 25 81.5 30 81.5 36C81.5 42 76.5 47 70.5 47H58.5" 
          stroke={textColor} 
          strokeWidth="7.5" 
          strokeLinecap="butt" 
          strokeLinejoin="miter" 
        />
      </svg>
    );
  }

  return (
    <svg 
      viewBox="0 0 280 80" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Orange upward-pointing arrowhead exactly aligned on top of the right stem */}
      <path 
        d="M56 1L68 15H44L56 1Z" 
        fill={arrowColor} 
      />
      {/* Custom U-shape stroke under the arrowhead with a shorter left stem and taller right stem */}
      <path 
        d="M32 27V46C32 52.6274 37.3726 58 44 58C50.6274 58 56 52.6274 56 46V15" 
        stroke={textColor} 
        strokeWidth="7.5" 
        strokeLinecap="butt" 
        strokeLinejoin="miter" 
      />
      {/* Text "PTRACK" perfectly aligned to the right, aligning perfectly with U's baseline and height */}
      <text 
        x="60" 
        y="58" 
        fill={textColor} 
        fontSize="44" 
        fontWeight="800" 
        fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif" 
        letterSpacing="-0.03em"
      >
        PTRACK
      </text>
    </svg>
  );
}
