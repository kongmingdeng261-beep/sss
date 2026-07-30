import React from 'react';
import { Target, Layers, BarChart3, Compass, X } from 'lucide-react';

interface Props {
  onStart: () => void;
  onSkip: () => void;
}

export default function OnboardingGuide({ onStart, onSkip }: Props) {
  return (
    <div className="absolute inset-0 z-50 bg-[#020813]/90 backdrop-blur-md flex items-center justify-center p-8 pointer-events-auto">
      <div className="max-w-5xl w-full bg-[#061138] border border-[#2d60ff]/50 rounded-xl p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00e5ff] to-[#2d60ff]"></div>
        
        <button onClick={onSkip} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer p-2">
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-3">重点片区智询系统</h2>
          <p className="text-blue-200 text-lg">基于数字孪生底座，提供四大核心功能</p>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-12">
          {/* Grid 1 */}
          <div className="bg-[#0a1e5c]/40 border border-[#2d60ff]/30 p-6 rounded-lg hover:border-[#00e5ff]/50 transition-colors">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#2d60ff]/20 flex items-center justify-center border border-[#2d60ff]/50">
                <Target className="w-6 h-6 text-[#00e5ff]" />
              </div>
              <h3 className="text-xl font-bold text-white">锚点问题引导</h3>
            </div>
            <p className="text-blue-100/80 leading-relaxed text-sm">
              预设问题卡片，一键联动图层与图表。
            </p>
          </div>

          {/* Grid 2 */}
          <div className="bg-[#0a1e5c]/40 border border-[#2d60ff]/30 p-6 rounded-lg hover:border-[#00e5ff]/50 transition-colors">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#2d60ff]/20 flex items-center justify-center border border-[#2d60ff]/50">
                <Layers className="w-6 h-6 text-[#00e5ff]" />
              </div>
              <h3 className="text-xl font-bold text-white">地图图层联动</h3>
            </div>
            <p className="text-blue-100/80 leading-relaxed text-sm">
              基于数字孪生底座，自动加载专业图层。
            </p>
          </div>

          {/* Grid 3 */}
          <div className="bg-[#0a1e5c]/40 border border-[#2d60ff]/30 p-6 rounded-lg hover:border-[#00e5ff]/50 transition-colors">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#2d60ff]/20 flex items-center justify-center border border-[#2d60ff]/50">
                <BarChart3 className="w-6 h-6 text-[#00e5ff]" />
              </div>
              <h3 className="text-xl font-bold text-white">数据图表看板</h3>
            </div>
            <p className="text-blue-100/80 leading-relaxed text-sm">
              动态加载组合图表，直观呈现指标趋势。
            </p>
          </div>

          {/* Grid 4 */}
          <div className="bg-[#0a1e5c]/40 border border-[#2d60ff]/30 p-6 rounded-lg hover:border-[#00e5ff]/50 transition-colors">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#2d60ff]/20 flex items-center justify-center border border-[#2d60ff]/50">
                <Compass className="w-6 h-6 text-[#00e5ff]" />
              </div>
              <h3 className="text-xl font-bold text-white">自由探索模式</h3>
            </div>
            <p className="text-blue-100/80 leading-relaxed text-sm">
              通过目录树视图，自由组合深度分析。
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-6">
          <button 
            onClick={onSkip}
            className="px-8 py-3 bg-transparent border border-blue-400/30 text-blue-300 rounded-md font-medium hover:bg-blue-900/30 hover:text-white transition-colors cursor-pointer text-lg"
          >
            跳过指引
          </button>
          <button 
            onClick={onStart}
            className="px-8 py-3 bg-[#1049c4] border border-[#00e5ff]/50 text-white rounded-md font-bold shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:bg-[#1655e0] transition-colors cursor-pointer text-lg"
          >
            开始使用
          </button>
        </div>
      </div>
    </div>
  );
}
