import React from 'react';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  children,
  className = '',
  light = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 uppercase tracking-[0.25em] text-xs font-semibold ${light ? 'text-[#CDB78C]' : 'text-[#85817A]'} ${className}`}>
      <span className="w-8 h-[1px] bg-[#B59A69] shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
};
