import React from 'react';

export const SimpleBarChart = ({ data, height = 200 }: { data: {year: string, value: number}[], height?: number }) => {
  const max = Math.max(...data.map(d => d.value)) * 1.1;

  return (
    <div className="w-full flex items-end justify-between gap-2 pt-6" style={{ height }}>
      {data.map((item, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
          <div className="text-xs text-blue-200 opacity-0 group-hover:opacity-100 transition-opacity font-mono">
            {item.value}
          </div>
          <div className="w-full relative flex items-end justify-center h-full">
             <div 
               className="w-full max-w-[32px] bg-gradient-to-t from-[#1049c4] to-[#00e5ff] rounded-t-sm transition-all duration-700 ease-out shadow-[0_0_10px_rgba(0,229,255,0.2)] group-hover:shadow-[0_0_15px_rgba(0,229,255,0.5)]"
               style={{ height: `${(item.value / max) * 100}%` }}
             ></div>
          </div>
          <div className="text-xs text-gray-400">{item.year}</div>
        </div>
      ))}
    </div>
  );
}

export const GroupedBarChart = ({ data, height = 200 }: { data: {name: string, current: number, target: number}[], height?: number }) => {
  const max = Math.max(...data.map(d => Math.max(d.current, d.target))) * 1.1;

  return (
    <div className="w-full flex items-end justify-between gap-4 pt-6" style={{ height }}>
      {data.map((item, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full flex items-end justify-center gap-1 h-full">
             {/* Current */}
             <div className="w-full max-w-[20px] h-full flex items-end group relative">
               <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 opacity-0 group-hover:opacity-100">{item.current}</div>
               <div 
                 className="w-full bg-[#1049c4]/70 rounded-t-sm transition-all duration-700"
                 style={{ height: `${(item.current / max) * 100}%` }}
               ></div>
             </div>
             {/* Target */}
             <div className="w-full max-w-[20px] h-full flex items-end group relative">
               <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-[#00e5ff] opacity-0 group-hover:opacity-100">{item.target}</div>
               <div 
                 className="w-full bg-gradient-to-t from-[#0d9488] to-[#00e5ff] rounded-t-sm transition-all duration-700"
                 style={{ height: `${(item.target / max) * 100}%` }}
               ></div>
             </div>
          </div>
          <div className="text-xs text-gray-400 whitespace-nowrap scale-90">{item.name}</div>
        </div>
      ))}
    </div>
  );
}

export const SvgDonutChart = ({ data, size = 160 }: { data: {name: string, percent: number, color: string}[], size?: number }) => {
  const center = size / 2;
  const radius = size * 0.35;
  const strokeWidth = size * 0.15;
  const circumference = 2 * Math.PI * radius;
  
  let currentOffset = 0;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 transform">
        {data.map((item, i) => {
          const strokeDasharray = `${(item.percent / 100) * circumference} ${circumference}`;
          const strokeDashoffset = -currentOffset;
          currentOffset += (item.percent / 100) * circumference;
          
          return (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={radius}
              fill="transparent"
              stroke={item.color}
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out hover:opacity-80 cursor-pointer"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none mt-1">
         <span className="text-xl font-bold text-white leading-none">3,186</span>
         <span className="text-[10px] text-gray-400 mt-1">ha</span>
      </div>
    </div>
  );
}

export const ProgressBar: React.FC<{label: string, current: number, target: number, multiple: number, unit: string}> = ({ label, current, target, multiple, unit }) => {
  const percent = Math.min((current / target) * 100, 100);
  
  return (
    <div className="mb-4">
      <div className="flex justify-between items-end mb-1">
        <span className="text-sm text-blue-100">{label}</span>
        <span className="text-xs text-[#00e5ff] font-mono font-bold">×{multiple}</span>
      </div>
      <div className="w-full h-2 bg-[#061138] rounded-full overflow-hidden border border-[#2d60ff]/30 relative">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#1049c4] to-[#00e5ff] rounded-full"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
      <div className="flex justify-between items-center mt-1 text-[10px]">
        <span className="text-gray-400">现状: <span className="text-white font-mono">{current}</span> {unit}</span>
        <span className="text-gray-400">目标: <span className="text-[#00e5ff] font-mono">{target}</span> {unit}</span>
      </div>
    </div>
  );
}
