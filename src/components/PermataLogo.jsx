import React from 'react';

// Custom PERMATA Logo - IT Service Management Theme
const PermataLogo = ({ className = "w-6 h-6", color = "currentColor" }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer diamond shape representing PERMATA (gem/diamond) */}
      <path
        d="M12 2L17.5 7L12 12L6.5 7L12 2Z"
        fill={color}
        fillOpacity="0.1"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      
      {/* Inner IT/Tech elements - Circuit pattern */}
      <circle 
        cx="12" 
        cy="7" 
        r="1.5" 
        fill={color}
      />
      
      {/* Service management nodes */}
      <circle 
        cx="9" 
        cy="8.5" 
        r="0.8" 
        fill={color}
        fillOpacity="0.7"
      />
      <circle 
        cx="15" 
        cy="8.5" 
        r="0.8" 
        fill={color}
        fillOpacity="0.7"
      />
      
      {/* Connection lines representing IT infrastructure */}
      <path
        d="M9.8 8.5L11.2 7.8M12.8 7.8L14.2 8.5"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      
      {/* Bottom section - Management/Process representation */}
      <path
        d="M12 12L17.5 17L12 22L6.5 17L12 12Z"
        fill={color}
        fillOpacity="0.05"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      
      {/* Management process nodes */}
      <rect
        x="10.5"
        y="16"
        width="3"
        height="2"
        rx="0.5"
        fill={color}
        fillOpacity="0.8"
      />
      
      {/* Service flow indicators */}
      <path
        d="M8.5 15L10.5 16.5M13.5 16.5L15.5 15"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      
      {/* Central connection representing integration */}
      <path
        d="M12 12V16"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

// Simplified version for smaller sizes
const PermataLogoSimple = ({ className = "w-6 h-6", color = "currentColor" }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Diamond shape */}
      <path
        d="M12 2L18 8L12 14L6 8L12 2Z"
        fill={color}
        fillOpacity="0.2"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      
      {/* Central tech node */}
      <circle 
        cx="12" 
        cy="8" 
        r="2" 
        fill={color}
      />
      
      {/* Bottom management section */}
      <path
        d="M12 14L16 18L12 22L8 18L12 14Z"
        fill={color}
        fillOpacity="0.1"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      
      {/* Connection */}
      <path
        d="M12 14V18"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

// Icon with animated effects for special uses
const PermataLogoAnimated = ({ className = "w-6 h-6", color = "currentColor" }) => {
  return (
    <div className="relative permata-container">
      <svg 
        className={`${className} permata-logo permata-logo-float permata-logo-glow`} 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main diamond */}
        <path
          d="M12 2L18 8L12 14L6 8L12 2Z"
          fill={color}
          fillOpacity="0.15"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        
        {/* Glowing center */}
        <circle 
          cx="12" 
          cy="8" 
          r="2" 
          fill={color}
          className="drop-shadow-glow"
        />
        
        {/* Service management base */}
        <path
          d="M12 14L16 18L12 22L8 18L12 14Z"
          fill={color}
          fillOpacity="0.1"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export { PermataLogo, PermataLogoSimple, PermataLogoAnimated };
export default PermataLogo;
