import React, { useState } from 'react';
import { Layers, Image as ImageIcon, Camera, Compass, MessageSquare, Mic, BarChart2, BookOpen } from 'lucide-react';
import AIAssistantPanel from './AIAssistantPanel';

interface Props {
  exploreMode: boolean;
  onToggleExplore: () => void;
  onBack?: () => void;
  showBack: boolean;
}

const ToolButton = ({ icon: Icon, label, disabled = false, active = false, onClick }: any) => (
  <button 
    onClick={disabled ? undefined : onClick}
    className={`
      flex flex-col items-center justify-center w-16 h-16 rounded-xl transition-all
      ${disabled 
        ? 'border-dashed border-gray-600/50 bg-[#020813]/40 cursor-not-allowed opacity-60' 
        : active
          ? 'border-solid border-[#00e5ff] bg-[#1049c4]/80 shadow-[0_0_15px_rgba(0,229,255,0.4)] cursor-pointer hover:bg-[#1655e0]'
          : 'border-solid border-[#2d60ff]/50 bg-[#061138]/80 cursor-pointer hover:bg-[#1049c4]/60 hover:border-[#00e5ff]/70'
      }
      backdrop-blur-md border relative group
    `}
  >
    <Icon className={`w-6 h-6 mb-1 ${active ? 'text-white' : disabled ? 'text-gray-500' : 'text-blue-300'}`} />
    <span className={`text-[10px] ${active ? 'text-white' : disabled ? 'text-gray-500' : 'text-blue-200'}`}>{label}</span>
    {disabled && (
      <div className="absolute -top-2 -right-2 bg-gray-800 border border-gray-600 text-gray-300 text-[8px] px-1 rounded shadow-lg whitespace-nowrap">
        二期
      </div>
    )}
  </button>
);

export default function BottomToolbar({ exploreMode, onToggleExplore, onBack, showBack }: Props) {
  const [showAIAssistant, setShowAIAssistant] = useState(false);

  return (
    <>
      <AIAssistantPanel 
        isOpen={showAIAssistant} 
        onClose={() => setShowAIAssistant(false)}
        currentTab="global" // Simplified for now
      />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-40 pointer-events-auto">
        {/* Primary Actions */}
        <div className="flex gap-4 bg-[#020813]/50 p-2 rounded-2xl backdrop-blur-sm border border-white/5">
          {showBack && (
            <ToolButton icon={BookOpen} label="返回首页" onClick={onBack} />
          )}
          <ToolButton icon={Layers} label="图层" disabled />
          <ToolButton icon={Camera} label="截图" disabled />
          <ToolButton 
            icon={Compass} 
            label={exploreMode ? "标准模式" : "探索模式"} 
            active={exploreMode}
            onClick={onToggleExplore} 
          />
        </div>

        <div className="w-px h-10 bg-white/10"></div>

        {/* Secondary / Phase 2 Actions */}
        <div className="flex gap-4 bg-[#020813]/50 p-2 rounded-2xl backdrop-blur-sm border border-white/5">
          <ToolButton icon={MessageSquare} label="小安助手" onClick={() => setShowAIAssistant(!showAIAssistant)} active={showAIAssistant} />
          <ToolButton icon={Mic} label="语音交互" disabled />
          <ToolButton icon={BarChart2} label="跨片对比" disabled />
          <ToolButton icon={ImageIcon} label="底图切换" disabled />
        </div>
      </div>
    </>
  );
}
