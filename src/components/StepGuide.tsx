import React from 'react';
import { ChevronRight, ChevronLeft, X } from 'lucide-react';

interface GuideStep {
  title: string;
  description: string;
  tag: string;
}

const steps: GuideStep[] = [
  {
    title: '欢迎使用系统',
    description: '通过引导带您快速了解石岩-百旺智造城的核心功能。',
    tag: '引导'
  },
  {
    title: '图层交互',
    description: '在左侧资源目录勾选图层，地图将呈现分布，右侧展示分析。',
    tag: '说明'
  },
  {
    title: '规划定位',
    description: '了解石岩片区的宏观战略与空间结构。',
    tag: '演示'
  },
  {
    title: '空间格局',
    description: '展示空间结构、用地构成及交通网络。',
    tag: '演示'
  },
  {
    title: '产业发展',
    description: '展示四大产业园区及重点企业分布。',
    tag: '演示'
  },
  {
    title: '行动计划',
    description: '了解产业空间供给与重点项目落地情况。',
    tag: '演示'
  }
];

interface Props {
  currentStep: number;
  onNext: () => void;
  onPrev: () => void;
  onSkip: () => void;
}

export default function StepGuide({ currentStep, onNext, onPrev, onSkip }: Props) {
  const step = steps[currentStep];

  return (
    <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <div className="bg-[#010916]/95 border border-[#00e5ff]/40 rounded-full shadow-[0_4px_20px_rgba(0,229,255,0.2)] backdrop-blur-md flex items-center p-1.5 pl-5 pr-2 gap-4">
        
        {/* Info */}
        <div className="flex items-center gap-3 w-[240px]">
          <div className="flex flex-col justify-center py-1">
             <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[#00e5ff] font-bold text-xs whitespace-nowrap">{step.title}</span>
                <span className="text-blue-300/60 text-[10px]">{currentStep + 1}/{steps.length}</span>
             </div>
             <p className="text-blue-100/80 text-[11px] leading-tight line-clamp-2" title={step.description}>
                {step.description}
             </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1 border-l border-[#00e5ff]/20 pl-3 shrink-0">
           <button
            onClick={onPrev}
            disabled={currentStep === 0}
            className={`p-1.5 rounded-full transition-colors ${
              currentStep === 0 
                ? 'text-gray-600 cursor-not-allowed' 
                : 'text-blue-300 hover:bg-[#00e5ff]/20 hover:text-white cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={onNext}
            className="flex items-center gap-0.5 px-3 py-1.5 rounded-full bg-[#1049c4]/80 border border-[#00e5ff]/30 text-[#00e5ff] text-[11px] font-bold hover:bg-[#1655e0] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {currentStep === steps.length - 1 ? '完成' : '下一步'}
            {currentStep !== steps.length - 1 && <ChevronRight className="w-3 h-3" />}
          </button>

          <button 
            onClick={onSkip}
            className="text-gray-500 hover:text-white transition-colors p-1.5 ml-1"
            title="关闭"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
