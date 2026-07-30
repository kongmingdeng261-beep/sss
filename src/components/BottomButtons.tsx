import React from 'react';

const HexButton = ({ title, type }: { title: string, type: 'primary' | 'secondary' }) => {
  const isPrimary = type === 'primary';
  
  return (
    <div className="relative cursor-pointer group flex items-center justify-center">
      
      {/* Button SVG Background */}
      <svg width="220" height="52" viewBox="0 0 220 52" className="absolute top-0 left-0 pointer-events-none">
        <path 
          d="M 18 2 L 202 2 L 218 26 L 202 50 L 18 50 L 2 26 Z" 
          fill={isPrimary ? '#0b164f' : '#1f2937'} 
          stroke={isPrimary ? '#17368d' : '#374151'} 
          strokeWidth="2" 
        />
      </svg>
      
      {/* Outer Bracket SVG */}
      <svg width="250" height="60" viewBox="0 0 250 60" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]">
        {isPrimary ? (
          <>
            {/* Cyan Brackets */}
            <path d="M 45 4 L 20 4 L 2 30 L 20 56 L 45 56" fill="none" stroke="#00e5ff" strokeWidth="2.5" />
            <path d="M 205 4 L 230 4 L 248 30 L 230 56 L 205 56" fill="none" stroke="#00e5ff" strokeWidth="2.5" />
            
            {/* Dots */}
            {/* Left middle */}
            <rect x="0" y="28" width="4" height="4" fill="#00e5ff" />
            {/* Right middle */}
            <rect x="246" y="28" width="4" height="4" fill="#00e5ff" />
            
            {/* Corner dots */}
            <rect x="18" y="2" width="4" height="4" fill="#00e5ff" />
            <rect x="18" y="54" width="4" height="4" fill="#00e5ff" />
            
            <rect x="228" y="2" width="4" height="4" fill="#00e5ff" />
            <rect x="228" y="54" width="4" height="4" fill="#00e5ff" />

            {/* Inner accent dots on top/bottom bars */}
            <rect x="36" y="3" width="6" height="2" fill="#00e5ff" />
            <rect x="36" y="55" width="6" height="2" fill="#00e5ff" />

            <rect x="208" y="3" width="6" height="2" fill="#00e5ff" />
            <rect x="208" y="55" width="6" height="2" fill="#00e5ff" />
          </>
        ) : (
          <>
            {/* Gray Brackets */}
            <path d="M 45 4 L 20 4 L 2 30 L 20 56 L 45 56" fill="none" stroke="#4b5563" strokeWidth="2.5" />
            <path d="M 205 4 L 230 4 L 248 30 L 230 56 L 205 56" fill="none" stroke="#4b5563" strokeWidth="2.5" />
            
            <rect x="18" y="2" width="4" height="4" fill="#4b5563" />
            <rect x="18" y="54" width="4" height="4" fill="#4b5563" />
            <rect x="228" y="2" width="4" height="4" fill="#4b5563" />
            <rect x="228" y="54" width="4" height="4" fill="#4b5563" />
          </>
        )}
      </svg>
      
      {/* Content Container */}
      <div className="w-[220px] h-[52px] flex items-center justify-center relative z-10 group-hover:scale-105 transition-transform duration-300">
        <span className={`font-bold text-[22px] tracking-[0.2em] ml-1 drop-shadow-md ${isPrimary ? 'text-white' : 'text-gray-500'}`}>
          {title}
        </span>
      </div>
    </div>
  );
}

export default function BottomButtons() {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-16 pointer-events-auto z-40">
      <HexButton title="规划管控图" type="primary" />
      <HexButton title="导出专题图" type="secondary" />
    </div>
  );
}
