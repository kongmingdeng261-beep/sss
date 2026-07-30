import React, { useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';

export default function TimeMachinePanel({ onClose, projectName }: { onClose: () => void, projectName?: string }) {
  const [activeTab, setActiveTab] = useState('规划设计模型');
  const tabs = ['规划设计模型', '城市更新单元范围'];
  
  const itemsByTab: Record<string, any[]> = {
    '规划设计模型': [
      { date: '2026-07', name: '流塘小学改扩建工程_地下室_建筑', hasSource: true, enabled: true },
      { date: '2026-06', name: '流塘小学改扩建工程_2#宿舍楼_建筑', hasSource: true, enabled: false },
    ],
    '城市更新单元范围': [
      { date: '2026-12', name: '项目规划设计', hasSource: true, enabled: false },
      { date: '2025-12', name: '项目规划设计', hasSource: true, enabled: true },
      { date: '2024-06', name: '2024-6变化更新', hasSource: false, enabled: false },
      { date: '2024-01', name: '2024底板', hasSource: false, enabled: false },
      { date: '2023-12', name: '2023底板', hasSource: false, enabled: false },
      { date: '2023-07', name: '建筑物新增', hasSource: true, enabled: false },
      { date: '2021-01', name: '2021底板', hasSource: false, enabled: false },
    ]
  };

  const currentItems = itemsByTab[activeTab] || [];

  return (
    <div className="w-full flex flex-col bg-transparent text-white">
      {/* Header */}
      <div className="flex items-start justify-between p-4 pb-2">
        <div className="flex flex-col gap-1">
          {projectName && (
            <div className="text-xs text-[#00e5ff]/80 font-mono tracking-widest bg-[#00e5ff]/10 inline-block px-2 py-0.5 rounded border border-[#00e5ff]/20 w-fit">
              {projectName}
            </div>
          )}
          <div className="flex items-center gap-2 mt-1">
            <div className="w-1.5 h-4 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
            <span className="font-bold text-lg tracking-widest text-white text-shadow-blue uppercase">项目关联数据</span>
          </div>
        </div>
        <button onClick={onClose} className="text-gray-300 hover:text-white transition-colors cursor-pointer p-1 -mt-1 flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-xs">返回</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-2">
        <div className="bg-[#1049c4]/20 border border-[#00e5ff]/20 flex items-center px-3 py-2 rounded-sm shadow-[inset_0_0_10px_rgba(0,229,255,0.05)]">
          <Search className="w-4 h-4 text-[#00e5ff]/50 mr-2" />
          <input 
            type="text" 
            placeholder="搜索关键字" 
            className="bg-transparent border-none outline-none text-xs text-white placeholder-[#00e5ff]/40 flex-1"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex px-4 border-b border-[#00e5ff]/30 mt-2">
        {tabs.map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-sm text-center transition-colors border-b-2 font-medium tracking-widest ${
              activeTab === tab ? 'border-[#00e5ff] text-[#00e5ff]' : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="p-4 pt-6 pb-6 relative flex flex-col gap-5">
        {/* Vertical Line */}
        <div className="absolute top-8 bottom-8 left-[24px] w-px bg-[#00e5ff]/30"></div>
        
        {currentItems.map((item, idx) => (
          <div key={idx} className="relative flex items-start group z-10">
            {/* Timeline Diamond Node */}
            <div className="w-[18px] pt-1 flex justify-center items-center">
              <div className={`w-2 h-2 rotate-45 border transition-all duration-300 ${
                item.enabled 
                  ? 'bg-[#00e5ff] border-[#00e5ff] shadow-[0_0_8px_rgba(0,229,255,0.8)] scale-110' 
                  : 'bg-[#020b22] border-[#00e5ff]/50 group-hover:border-[#00e5ff] group-hover:bg-[#00e5ff]/20'
              }`}></div>
            </div>

            {/* Item Content */}
            <div className="flex-1 ml-3 flex items-start p-2 -my-2 rounded hover:bg-[#1049c4]/20 transition-all cursor-pointer">
              <div className="text-[12px] font-mono w-16 pt-0.5 text-[#00e5ff] font-medium tracking-tight drop-shadow-[0_0_2px_rgba(0,229,255,0.5)] shrink-0">{item.date}</div>
              <div className="flex-1 text-[13px] text-gray-100 font-medium tracking-wide leading-snug px-2 break-all">{item.name}</div>
              
              <div className="flex items-center gap-2 shrink-0 pt-0.5">
                {item.hasSource && (
                  <div className="border border-[#00e5ff]/30 bg-[#00e5ff]/10 rounded-[2px] px-1 py-0.5 text-[9px] text-[#00e5ff]/90 flex items-center justify-center tracking-widest leading-none">
                    源
                  </div>
                )}
                {/* Toggle Switch */}
                <div 
                  className={`w-7 h-3.5 rounded-full p-[1.5px] transition-colors cursor-pointer ${item.enabled ? 'bg-[#00e5ff]' : 'bg-gray-600/50 border border-gray-500/30'}`}
                >
                  <div className={`w-2.5 h-2.5 bg-white rounded-full transition-transform ${item.enabled ? 'translate-x-3.5' : 'translate-x-0'}`}></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
