import React from 'react';

export const ChessStaticFallback: React.FC<{ label?: string }> = ({
  label = "Sculptural 3D Chess Studio"
}) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#1A1918]/60 backdrop-blur-sm rounded-[24px] border border-[#B59A69]/20 text-[#FAF8F3] select-none">
      <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
        {/* Stylized King Crown SVG */}
        <svg viewBox="0 0 100 100" className="w-20 h-20 text-[#B59A69] opacity-80" fill="currentColor">
          <path d="M50 10 L54 18 L62 18 L56 24 L58 32 L50 26 L42 32 L44 24 L38 18 L46 18 Z" />
          <path d="M25 40 Q50 32 75 40 L70 70 Q50 64 30 70 Z" opacity="0.6" />
          <rect x="25" y="75" width="50" height="8" rx="2" />
          <rect x="20" y="86" width="60" height="6" rx="2" opacity="0.8" />
        </svg>
        <span className="absolute inset-0 rounded-full border border-[#B59A69]/30 animate-pulse" />
      </div>
      <p className="text-xs uppercase tracking-[0.2em] text-[#B59A69] font-medium">{label}</p>
      <span className="text-[11px] text-[#85817A] mt-1 font-mono">Chess × Literature × Psychology</span>
    </div>
  );
};
