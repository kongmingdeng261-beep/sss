import React from 'react';
import { X, Layers, Check } from 'lucide-react';
import { areaList } from '../data';

interface ComparisonPanelProps {
  baseArea: string;
  checkedItems: { category: string; label: string }[];
  comparisonAreas: string[];
  onComparisonAreasChange: (areas: string[]) => void;
  onClose: () => void;
}

const CompareBox = ({ title, index, children }: { title: string, index: number, children: React.ReactNode }) => {
  return (
    <div className="relative bg-gradient-to-br from-[#0a2355]/80 to-[#020b22]/95 border border-[#00e5ff]/20 p-3 pt-3 pb-3 rounded-sm overflow-hidden group hover:border-[#00e5ff]/40 transition-colors shadow-[0_0_15px_rgba(0,229,255,0.05)] h-full flex flex-col">
      <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-[#00e5ff] opacity-70"></div>
      <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-[#00e5ff] opacity-70"></div>
      <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-[#00e5ff] opacity-70"></div>
      <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-[#00e5ff] opacity-70"></div>
      
      <div className="flex-1 mt-1 flex flex-col relative z-10">
        {children}
      </div>
    </div>
  );
};

export default function ComparisonPanel({ baseArea, checkedItems, comparisonAreas, onComparisonAreasChange, onClose }: ComparisonPanelProps) {
  const toggleArea = (areaName: string) => {
    if (comparisonAreas.includes(areaName)) {
      onComparisonAreasChange([]);
    } else {
      onComparisonAreasChange([areaName]);
    }
  };

  const renderCompareContent = (label: string, area: string) => {
    const seed = (area.charCodeAt(0) + label.charCodeAt(0)) % 5;
    
    if (label === '规划定位') {
      return (
        <div className="flex flex-col pt-1 gap-1.5">
          <div className="text-white text-[11px] font-bold mb-1 tracking-widest border-l-2 border-[#00e5ff] pl-2 leading-tight">
            {seed === 0 ? '构建"两心三特两轴四带"的城区开发格局' : 
             seed === 1 ? '打造"一核两翼多节点"的创新发展极' : 
             seed === 2 ? '建设"三轴四廊五片区"的生态科技城' :
             seed === 3 ? '形成"双心驱动、三带协同"的产业格局' :
             '规划"一主两副三轴"的现代化滨海城区'}
          </div>
          
          <div className="flex items-start gap-1.5 bg-[#0a2355]/20 border border-[#1049c4]/20 rounded-sm px-2 py-1.5">
            <div className="bg-[#ff7d00]/90 text-white text-[9px] font-bold px-1 py-0.5 rounded-[2px] whitespace-nowrap shadow-sm mt-px">核心</div>
            <div className="text-gray-200 text-[10px] leading-snug">
              <span className="text-white font-bold mr-0.5">：</span>
              {seed === 0 ? '深圳西部中心、前海中心' : seed === 1 ? '区域综合服务与科技创新主核' : '生态智造与未来产业双引擎'}
            </div>
          </div>
          
          <div className="flex items-start gap-1.5 bg-[#0a2355]/20 border border-[#1049c4]/20 rounded-sm px-2 py-1.5">
            <div className="bg-[#00c48c]/90 text-white text-[9px] font-bold px-1 py-0.5 rounded-[2px] whitespace-nowrap shadow-sm mt-px">特色</div>
            <div className="text-gray-200 text-[10px] leading-snug">
              <span className="text-white font-bold mr-0.5">：</span>
              {seed === 0 ? '机场枢纽、燕罗片区、石岩片区' : seed === 1 ? '智能制造与高端服务特色节点' : '低碳环保与数字经济先锋带'}
            </div>
          </div>
          
          <div className="flex items-start gap-1.5 bg-[#0a2355]/20 border border-[#1049c4]/20 rounded-sm px-2 py-1.5">
            <div className="bg-[#3b82f6]/90 text-white text-[9px] font-bold px-1 py-0.5 rounded-[2px] whitespace-nowrap shadow-sm mt-px">轴带</div>
            <div className="text-gray-200 text-[10px] leading-snug">
              <span className="text-white font-bold mr-0.5">：</span>
              {seed === 0 ? '前海都市核心轴、宝安城市主轴' : seed === 1 ? '沿海科技走廊与深港创新联动带' : '湾区创新轴与生态脊梁走廊'}
            </div>
          </div>
        </div>
      );
    }

    if (label.includes('人口') || label.includes('面积') || label.includes('产值') || label.includes('企业') || label.includes('规模')) {
       const val1 = 50 + seed * 10 + (area.length * 2);
       const val2 = 30 + seed * 5 + (area.length);
       return (
         <div className="flex flex-col gap-3 justify-center h-full px-1 py-2">
           <div>
             <div className="flex justify-between text-[10px] mb-1">
               <span className="text-gray-300">指标类目A</span>
               <span className="text-[#00e5ff] font-bold font-mono">{val1} 万</span>
             </div>
             <div className="h-1.5 bg-[#0a2355] rounded-full overflow-hidden">
               <div className="h-full bg-gradient-to-r from-[#00e5ff]/50 to-[#00e5ff]" style={{ width: `${val1}%` }}></div>
             </div>
           </div>
           <div>
             <div className="flex justify-between text-[10px] mb-1">
               <span className="text-gray-300">指标类目B</span>
               <span className="text-[#a3ff66] font-bold font-mono">{val2} 万</span>
             </div>
             <div className="h-1.5 bg-[#0a2355] rounded-full overflow-hidden">
               <div className="h-full bg-gradient-to-r from-[#a3ff66]/50 to-[#a3ff66]" style={{ width: `${val2}%` }}></div>
             </div>
           </div>
           <div className="mt-2 border-t border-[#00e5ff]/20 pt-2 flex justify-between items-center text-[10px]">
             <span className="text-gray-400">同比增速</span>
             <span className="text-[#ff3366] font-bold font-mono">+{seed + 2}.{seed} %</span>
           </div>
         </div>
       );
    }
    
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2 opacity-60 min-h-[80px]">
        <div className="w-8 h-8 rounded-full border border-[#00e5ff]/30 flex items-center justify-center">
          <Layers className="w-4 h-4 text-[#00e5ff]" />
        </div>
        <div className="text-[10px] text-[#00e5ff]/80 font-mono text-center leading-relaxed">
          {area} {label}<br/>数据对比加载中...
        </div>
      </div>
    );
  };

  const allAreas = [baseArea, ...comparisonAreas];

  return (
    <div className="absolute top-0 right-0 h-full pointer-events-auto z-50 flex animate-in slide-in-from-right duration-500">
      <div className="bg-[#010916]/95 border-l border-[#00e5ff]/50 shadow-[-10px_0_40px_rgba(0,0,0,0.8)] w-[850px] xl:w-[1050px] max-w-[95vw] h-full flex flex-col overflow-hidden backdrop-blur-xl relative">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#00e5ff]/30 bg-gradient-to-r from-[#0a2355]/80 to-transparent">
          <div className="flex items-center gap-3">
            <Layers className="w-5 h-5 text-[#00e5ff]" />
            <h2 className="text-[#00e5ff] font-bold text-lg tracking-widest text-shadow-blue">多片区面板对比</h2>
            <span className="text-white/60 text-xs ml-2">基准片区: <span className="text-white font-bold">{baseArea}</span></span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-[#00e5ff]/20 text-[#00e5ff]/70 hover:text-[#00e5ff] rounded transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar - Area Selection */}
          <div className="w-[200px] border-r border-[#00e5ff]/20 p-4 flex flex-col gap-3 overflow-y-auto custom-scrollbar bg-[#00e5ff]/5 shrink-0">
            <div className="text-xs font-bold text-[#00e5ff]/70 mb-1">选择对比片区</div>
            {areaList.map(area => {
              if (area.area_name === baseArea) return null;
              const isSelected = comparisonAreas.includes(area.area_name);
              return (
                <button
                  key={area.area_name}
                  onClick={() => toggleArea(area.area_name)}
                  className={`flex items-center justify-between p-2.5 rounded text-sm transition-colors border ${
                    isSelected
                      ? 'bg-[#00e5ff]/20 border-[#00e5ff] text-white shadow-[inset_0_0_10px_rgba(0,229,255,0.2)]'
                      : 'border-transparent text-[#00e5ff]/70 hover:bg-[#00e5ff]/10 hover:text-white hover:border-[#00e5ff]/30'
                  }`}
                >
                  <span className="truncate text-xs font-bold">{area.area_name}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#00e5ff]" />}
                </button>
              );
            })}
          </div>

          {/* Main Content - Panel Comparison */}
          <div className="flex-1 p-5 overflow-y-auto custom-scrollbar bg-[#010916]">
            {checkedItems.length === 0 ? (
              <div className="h-full flex items-center justify-center text-[#00e5ff]/50 text-sm font-mono">
                请先在左侧面板选择需要对比的指标目录。
              </div>
            ) : comparisonAreas.length === 0 ? (
              <div className="h-full flex items-center justify-center text-[#00e5ff]/50 text-sm font-mono">
                请在左侧选择需要对比的片区。
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {/* Columns Header */}
                <div className="grid gap-4 sticky top-0 z-30 bg-[#010916]/95 pt-1 pb-3 backdrop-blur-xl" 
                     style={{ gridTemplateColumns: `repeat(${allAreas.length}, minmax(0, 1fr))` }}>
                  {allAreas.map((area, idx) => (
                    <div key={area} className={`p-2.5 rounded-lg border-2 text-center shadow-[0_0_15px_rgba(0,0,0,0.5)] ${
                      idx === 0 
                        ? 'bg-gradient-to-r from-[#00e5ff]/20 to-[#00e5ff]/5 border-[#00e5ff]/60 text-[#00e5ff]' 
                        : 'bg-[#1049c4]/10 border-[#1049c4]/40 text-blue-200'
                    }`}>
                      <div className="text-[10px] opacity-60 mb-0.5 tracking-widest">{idx === 0 ? '基准片区' : '对比片区'}</div>
                      <div className="text-sm font-bold tracking-widest text-shadow-blue truncate px-1">{area}</div>
                    </div>
                  ))}
                </div>

                {/* Rows for each Checked Item */}
                {checkedItems.map((item, itemIdx) => (
                  <div key={`${item.category}-${item.label}`} className="flex flex-col gap-2 relative">
                    {/* Item Category Header */}
                    {itemIdx === 0 || checkedItems[itemIdx - 1].category !== item.category ? (
                      <div className="flex items-center gap-2 mb-1 mt-2">
                        <div className="w-1.5 h-4 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
                        <span className="text-[#00e5ff] font-bold text-sm tracking-widest">{item.category}</span>
                      </div>
                    ) : null}

                    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${allAreas.length}, minmax(0, 1fr))` }}>
                      {allAreas.map(area => (
                        <div key={`${area}-${item.label}`} className="flex-1">
                          <CompareBox title={item.label} index={itemIdx + 1}>
                            {renderCompareContent(item.label, area)}
                          </CompareBox>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
