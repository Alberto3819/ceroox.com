import React from 'react';

const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <span className="text-4xl font-extrabold tracking-tighter text-white drop-shadow-md">
        Cero<span className="text-orange-200">ox</span>
      </span>
    </div>
  );
};

export default Logo;
