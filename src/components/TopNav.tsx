import React from 'react';
import { TabType } from '../types';

interface Props {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  onOpenGuide: () => void;
}

export default function TopNav({ activeTab, onTabChange, onOpenGuide }: Props) {
  return (
    <div className="absolute top-0 left-0 w-full h-14 bg-gradient-to-b from-[#020813] to-transparent z-40 flex items-center justify-between px-6 pointer-events-auto">
      <div className="flex items-center gap-4">
        <div className="text-xl font-bold text-white tracking-wider flex items-center gap-2">
          <div className="w-2 h-6 bg-[#00e5ff] rounded-sm"></div>
          城市重点片区GIS平台
        </div>
        
        <div className="flex bg-[#061138]/80 border border-[#2d60ff]/40 rounded-md p-1 ml-8 backdrop-blur-sm">
          <button
            onClick={() => onTabChange('global')}
            className={`px-6 py-1.5 rounded text-sm font-medium transition-colors cursor-pointer ${
              activeTab === 'global' ? 'bg-[#1049c4] text-white shadow-[0_0_10px_rgba(16,73,196,0.5)]' : 'text-blue-200 hover:text-white'
            }`}
          >
            全区总览
          </button>
          <button
            onClick={() => onTabChange('district')}
            className={`px-6 py-1.5 rounded text-sm font-medium transition-colors cursor-pointer ${
              activeTab === 'district' ? 'bg-[#1049c4] text-white shadow-[0_0_10px_rgba(16,73,196,0.5)]' : 'text-blue-200 hover:text-white'
            }`}
          >
            片区专览
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right mr-4 ml-4">
          <div className="text-white text-sm font-bold">石岩-百旺智造城</div>
          <div className="text-[#00e5ff] text-xs">示范样板间</div>
        </div>
        <button 
          onClick={onOpenGuide}
          className="w-8 h-8 rounded-full border border-blue-400/50 flex items-center justify-center text-blue-300 hover:bg-blue-900/50 hover:text-white transition-colors cursor-pointer"
          title="查看交互指引"
        >
          ?
        </button>
      </div>
    </div>
  );
}
