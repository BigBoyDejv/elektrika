import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'h-11' }) => {
  return (
    <img
      src="/logo.png"
      alt="EL-MIK ELEKTRO Logo"
      className={`${className} w-auto object-contain select-none`}
    />
  );
};
