import React from 'react';
import { globalData } from '../data';
import { SimpleBarChart } from './charts/Charts';

export default function GlobalTab() {
  return (
    <div className="absolute inset-0 pt-16 p-5 flex justify-between pointer-events-none z-20">
      {/* Left Panel - Dimensions */}
      <div className="w-[280px] h-full flex flex-col gap-4 pointer-events-auto overflow-y-auto tech-scrollbar pb-24">
        {['发展定位', '产业发展', '空间现状', '战略机遇', '行动策略'].map((title, i) => (
          <div key={i} className="bg-[#061138]/90 backdrop-blur-md border border-[#2d60ff]/50 rounded-lg p-4 cursor-pointer hover:border-[#00e5ff] hover:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all group">
            <div className="flex items-center justify-between">
              <span className="text-white font-bold text-lg">{title}</span>
              <div className="w-6 h-6 rounded-full bg-[#1049c4]/30 flex items-center justify-center group-hover:bg-[#00e5ff]/20">
                 <div className="w-2 h-2 rounded-full bg-[#00e5ff]"></div>
              </div>
            </div>
            <p className="text-xs text-blue-200/60 mt-2">点击查看全区{title}图层及指标</p>
          </div>
        ))}
      </div>

      {/* Right Panel - Core Metrics */}
      <div className="w-[380px] h-full flex flex-col gap-4 pointer-events-auto pb-24">
        {/* Top Metrics Grid */}
        <div className="bg-[#061138]/90 backdrop-blur-md border border-[#2d60ff]/50 rounded-lg p-5">
           <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-4 bg-[#00e5ff]"></div>
            <span className="text-white font-bold text-[15px] tracking-wider">全区核心指标</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {globalData.metrics.map((m, i) => (
              <div key={i} className="bg-[#0a1e5c]/40 p-3 rounded border border-[#2d60ff]/30">
                <div className="text-xs text-blue-200 mb-1">{m.label}</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-white font-mono">{m.value}</span>
                  <span className="text-xs text-gray-400">{m.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart Panel */}
        <div className="bg-[#061138]/90 backdrop-blur-md border border-[#2d60ff]/50 rounded-lg p-5 flex-1 min-h-0 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-4 bg-[#00e5ff]"></div>
            <span className="text-white font-bold text-[15px] tracking-wider">各街道规上工业总产值 (亿元)</span>
          </div>
          
          <div className="flex-1 overflow-hidden flex flex-col justify-end">
            <SimpleBarChart 
              data={globalData.streetOutput.map(d => ({ year: d.name, value: d.value }))} 
              height={220} 
            />
          </div>
        </div>
        
        {/* District List */}
        <div className="bg-[#061138]/90 backdrop-blur-md border border-[#2d60ff]/50 rounded-lg p-5 flex-1 min-h-0 flex flex-col">
           <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-4 bg-[#00e5ff]"></div>
            <span className="text-white font-bold text-[15px] tracking-wider">重点片区列表 (13)</span>
          </div>
          <div className="flex-1 overflow-y-auto tech-scrollbar">
            <div className="flex flex-col gap-2">
               <div className="px-3 py-2 bg-[#1049c4]/40 border border-[#00e5ff]/50 rounded text-[#00e5ff] text-sm font-medium flex justify-between items-center cursor-pointer">
                 <span>石岩-百旺智造城</span>
                 <span className="text-[10px] bg-[#00e5ff]/20 px-2 py-0.5 rounded">样板间</span>
               </div>
               {['燕罗湾区芯城', '西部城市中心', '新桥东先进制造园', '深港先进制造业合作区', '环立新湖先进制造城', '机场东临空经济总部区', '九围国际总部区', '宝石产研融合中心', '深中通道门户区', '大空港创新城区'].map((name, i) => (
                 <div key={i} className="px-3 py-2 bg-[#0a1e5c]/20 border border-transparent rounded text-blue-200 text-sm hover:bg-[#0a1e5c]/50 transition-colors cursor-pointer">
                   {name}
                 </div>
               ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
