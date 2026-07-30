import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, WMSTileLayer, Marker, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import AIAssistantPanel from './components/AIAssistantPanel';
import { MapPin, ChevronDown, ChevronUp, Square, CheckSquare, X, MessageSquare, Home, Search } from 'lucide-react';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';
import BottomButtons from './components/BottomButtons';
import StepGuide from './components/StepGuide';
import Legend from './components/Legend';
import ComparisonPanel from './components/ComparisonPanel';
import HeatmapLayer from "./components/HeatmapLayer";
import { poiTree, poiPoints } from './data';

export type CheckedItem = { category: string; label: string };

// Map controller to handle flyTo animations
const MapController = ({ guideStep }: { guideStep: number | null }) => {
  const map = useMap();
  
  useEffect(() => {
    switch (guideStep) {
      case 2:
        map.flyTo([22.68, 113.92], 11.5, { duration: 1.5 }); // 大湾区视角
        break;
      case 3:
        map.flyTo([22.68, 113.92], 12.5, { duration: 1.5 }); // 空间格局
        break;
      case 4:
        map.flyTo([22.68, 113.92], 13, { duration: 1.5 }); // 石岩全域
        break;
      case 5:
        map.flyTo([22.69, 113.93], 14, { duration: 1.5 }); // 项目聚焦
        break;
      default:
        map.flyTo([22.65, 113.85], 12, { duration: 1.5 }); // Default global view
    }
  }, [guideStep, map]);
  
  return null;
};

const getPOIIconColor = (category: string) => {
  switch (category) {
    case '交通': return '#3b82f6'; // Bright Blue
    case '居民地及设施': return '#10b981'; // Emerald
    case '植被': return '#22c55e'; // Green
    case '水系': return '#00e5ff'; // Cyan
    case '管理服务区域': return '#f59e0b'; // Amber/Gold
    default: return '#e2e8f0';
  }
};

const createPOIIcon = (category: string) => {
  const color = getPOIIconColor(category);
  return L.divIcon({
    className: 'custom-poi-marker',
    html: `
      <div class="relative flex items-center justify-center" style="width: 32px; height: 32px;">
        <svg viewBox="0 0 24 24" width="32" height="32" stroke="white" stroke-width="1.5" fill="${color}" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 0 4px ${color});">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3" fill="white"></circle>
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32]
  });
};

export default function App() {
  const [guideStep, setGuideStep] = useState<number | null>(null);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [hiddenItems, setHiddenItems] = useState<{category: string, label: string}[]>([]);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
    
  const [showVersionRecord, setShowVersionRecord] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [comparisonAreas, setComparisonAreas] = useState<string[]>([]);
  const [checkedPOIs, setCheckedPOIs] = useState<string[]>([]);
  const [expandedPOICats, setExpandedPOICats] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // For preview purposes, always show the guide on load
    // setGuideStep(0);
  }, []);

  useEffect(() => {
    switch (guideStep) {
      case 2:
        setCheckedPOIs(['机场', '先进制造业片区']);
        break;
      case 3:
        setCheckedPOIs(['地铁站', '公园广场-公园']);
        break;
      case 4:
        setCheckedPOIs([]);
        break;
      case 5:
        setCheckedPOIs(['小学', '幼儿园', '社康', '社区养老设施']);
        break;
      default:
        setCheckedPOIs([]);
        break;
    }
  }, [guideStep]);

  const handleTogglePOI = (subCategory: string) => {
    setCheckedPOIs(prev => {
      if (prev.includes(subCategory)) {
        return prev.filter(x => x !== subCategory);
      } else {
        return [...prev, subCategory];
      }
    });
  };

  useEffect(() => {
    switch (guideStep) {
      case 2:
        setCheckedItems([
          { category: '规划定位', label: '规划定位' }, 
          { category: '规划定位', label: '战略价值' }
        ]);
        break;
      case 3:
        setCheckedItems([
          { category: '空间格局', label: '空间结构' }, 
          { category: '空间格局', label: '交通网络' }
        ]);
        break;
      case 4:
        setCheckedItems([
          { category: '产业发展现状', label: '重点企业' }
        ]);
        break;
      case 5:
        setCheckedItems([
          { category: '空间布局规划', label: '项目类型' }, 
          { category: '规划行动', label: '产业项目计划' }
        ]);
        break;
      case 0:
      case 1:
        setCheckedItems([]);
        break;
    }
  }, [guideStep]);

  const handleToggleItem = (category: string, label: string) => {
    setCheckedItems(prev => {
      const exists = prev.find(p => p.label === label && p.category === category);
      if (exists) {
        return prev.filter(p => !(p.label === label && p.category === category));
      }
      
      let next = [...prev];
      if (category === '会商项目' && ['产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(label)) {
        next = next.filter(p => !(p.category === '会商项目' && ['产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(p.label)));
      }
      
      return [...next, { category, label }];
    });
  };

  const handleToggleVisibility = (category: string, label: string) => {
    setHiddenItems(prev => {
      const exists = prev.find(p => p.label === label && p.category === category);
      if (exists) {
        return prev.filter(p => !(p.label === label && p.category === category));
      }
      return [...prev, { category, label }];
    });
  };

  const handleToggleAllVisibility = (category: string, items: string[], isSelectAll: boolean) => {
    setHiddenItems(prev => {
      if (isSelectAll) {
        // Remove all items in this category from hiddenItems (make them visible)
        return prev.filter(p => !(p.category === category && items.includes(p.label)));
      } else {
        // Add all items in this category to hiddenItems (make them hidden)
        const newHidden = [...prev];
        items.forEach(item => {
          if (!newHidden.some(p => p.category === category && p.label === item)) {
            newHidden.push({ category, label: item });
          }
        });
        return newHidden;
      }
    });
  };

  const handleNextGuide = () => {
    if (guideStep !== null) {
      if (guideStep < 5) {
        setGuideStep(guideStep + 1);
      } else {
        handleSkipGuide();
      }
    }
  };

  const handlePrevGuide = () => {
    if (guideStep !== null && guideStep > 0) {
      setGuideStep(guideStep - 1);
    }
  };

  const handleSkipGuide = () => {
    setGuideStep(null);
    localStorage.setItem('guide_seen_v3', 'true');
  };

  const handleStartGuide = () => {
    setGuideStep(0);
  };

  const isLayerActive = (category: string, label: string) => {
    const isChecked = checkedItems.some(i => i.category === category && i.label === label);
    const isHidden = hiddenItems.some(i => i.category === category && i.label === label);
    return isChecked && !isHidden;
  };

  const handleAIQuestionClick = (tag: string) => {
    switch (tag) {
      case '格局分析':
      case '多轮对话1':
        setGuideStep(2); // 规划定位
        break;
      case '产业分析':
      case '多轮对话2':
        setGuideStep(4); // 重点企业
        break;
      default:
        break;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#020813] font-sans selection:bg-[#00e5ff]/30 text-white">
      {/* Top Right Controls */}
      <div className="absolute top-5 right-5 z-40 pointer-events-auto flex items-center gap-3">


        {/* Version Requirements Record Button */}
        <button 
          onClick={() => setShowVersionRecord(!showVersionRecord)}
          className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border transition-all cursor-pointer backdrop-blur-sm hover:scale-105 shadow-[0_0_15px_rgba(0,229,255,0.15)] ${
            showVersionRecord 
              ? 'bg-[#00e5ff] border-[#00e5ff] text-[#010916] font-bold shadow-[0_0_20px_rgba(0,229,255,0.4)]' 
              : 'bg-[#010916]/95 border-[#00e5ff]/50 text-[#00e5ff] hover:bg-[#00e5ff]/20 hover:border-[#00e5ff]'
          }`}
          title="版本需求记录"
        >
          <MapPin className="w-4 h-4" />
          <span className="text-xs font-bold tracking-wider">版本需求记录</span>
        </button>

        {/* System Guide Button */}
        <button 
          onClick={handleStartGuide}
          className="w-8 h-8 bg-[#010916]/95 border border-[#00e5ff]/50 text-[#00e5ff] rounded-full shadow-[0_0_15px_rgba(0,229,255,0.2)] hover:bg-[#00e5ff]/20 transition-all flex items-center justify-center backdrop-blur-sm group hover:scale-110 cursor-pointer"
          title="系统交互指引"
        >
          <span className="font-bold text-sm group-hover:text-white transition-colors">?</span>
        </button>
      </div>


      {/* Onboarding Guide Overlay */}
      {guideStep !== null && (
        <StepGuide 
          currentStep={guideStep}
          onNext={handleNextGuide}
          onPrev={handlePrevGuide}
          onSkip={handleSkipGuide}
        />
      )}

      {/* Map Background Layer */}
      <div className="absolute inset-0 z-0">
        <MapContainer 
          center={[22.65, 113.85]} 
          zoom={12} 
          zoomControl={false}
          attributionControl={false}
          style={{ width: '100%', height: '100%', background: '#020813', zIndex: 0 }}
        >
          <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" />
          {/* Heatmap for 重点企业 */}
          {guideStep === 4 && (
            <HeatmapLayer 
              points={poiPoints
                .filter(poi => poi.subCategory === '企业')
                .map(poi => [poi.coords[0], poi.coords[1], 1]) as [number, number, number][]} 
            />
          )}
          {/* POI Markers */}
          {poiPoints
            .filter(poi => checkedPOIs.includes(poi.subCategory) && !(guideStep === 4 && poi.subCategory === '企业'))
            .map(poi => {
              const color = getPOIIconColor(poi.category);
              return (
                <Marker 
                  key={poi.id} 
                  position={poi.coords} 
                  icon={createPOIIcon(poi.category)}
                >
                  <Tooltip 
                    direction="top" 
                    offset={[0, -10]} 
                    opacity={0.95} 
                    permanent
                    className="custom-poi-tooltip"
                  >
                    <div 
                      className="px-2 py-0.5 text-[11px] font-bold text-white rounded border backdrop-blur-sm shadow-[0_2px_8px_rgba(0,0,0,0.5)] whitespace-nowrap animate-in fade-in zoom-in duration-200"
                      style={{
                        backgroundColor: '#010916f0',
                        borderColor: `${color}80`,
                        boxShadow: `0 0 8px ${color}40`
                      }}
                    >
                      {poi.name}
                    </div>
                  </Tooltip>
                </Marker>
              );
            })}
          {isLayerActive('规划定位', '规划定位') && (
            <WMSTileLayer 
              url="http://10.99.83.12:8585/stdms/service/geoserver/AI/ows/hs20260611_baoanqu_wms"
              layers="AI:hs20260611_baoanqu_wms"
              format="image/png"
              transparent={true}
              version="1.1.0"
              token="eyJhbGciOiJIUzUxMiIsInppcCI6IkdaSVAifQ.H4sIAAAAAAAAAKtWKi5NUrJScvbxdPULUdJRyiwuBnKD3XwdA4C85JzM1LyS-MwUoFhKUqpRiqVRYqpFqoGJuYlZUnKaeaqxWapBcoqlcaKpJVB5akWBkpWRgbmBsbGluYEF0LTEEiUrQ3NTE0tzkEAtADbBUtdvAAAA.P7A6b8KUoap9mwi5Uq6eATMhULaauO_TppZwdzYGn8a4mLSLRN-PuF9enO_n8xVf4N1AdL-YVZOdUS0rH4eFig"
            />
          )}
          {isLayerActive('空间格局', '空间结构') && (
            <WMSTileLayer 
              url="http://10.99.83.12:8585/stdms/service/geoserver/AI/ows/hs20260611"
              layers="AI:hs20260611"
              format="image/png"
              transparent={true}
              version="1.1.0"
            />
          )}
          <MapController guideStep={guideStep} />
        </MapContainer>
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-50 flex">
        {/* Left Side */}
        <div className="h-full p-5 flex flex-col justify-center">
          <LeftPanel 
            guideStep={guideStep} 
            checkedItems={checkedItems} 
            onToggleItem={handleToggleItem} 
            selectedAreas={selectedAreas} 
            onSelectAreas={setSelectedAreas} 
          />
        </div>

        {/* Right Side */}
        {showComparison ? (
          <ComparisonPanel 
            baseArea={selectedAreas.length > 0 ? selectedAreas[0] : '全区'}
            checkedItems={checkedItems}
            comparisonAreas={comparisonAreas}
            onComparisonAreasChange={setComparisonAreas}
            onClose={() => setShowComparison(false)}
          />
        ) : (
          <RightPanel 
            checkedItems={checkedItems} 
            guideStep={guideStep} 
            onToggleItem={handleToggleItem} 
            selectedAreas={selectedAreas} 
            onShowComparison={() => setShowComparison(true)}
          />
        )}
        
        {/* Version Requirements Record Panel */}
        {showVersionRecord && (
          <div className="h-[600px] py-5 pr-5 pointer-events-auto w-[400px]">
            <div className="h-full bg-[#010916]/95 border border-[#00e5ff]/30 rounded-sm shadow-[0_0_15px_rgba(0,229,255,0.1)] backdrop-blur-md flex flex-col overflow-hidden animate-in fade-in slide-in-from-right-3 duration-200 relative">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00e5ff] opacity-70"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#00e5ff] opacity-70"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#00e5ff] opacity-70"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00e5ff] opacity-70"></div>

              {/* Header */}
              <div className="p-3 bg-gradient-to-r from-[#0a2355]/80 to-[#010916] border-b border-[#00e5ff]/30 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#00e5ff]" />
                  <span className="text-white font-bold tracking-wider text-sm">版本需求记录</span>
                </div>
                <button 
                  onClick={() => setShowVersionRecord(false)}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto tech-scrollbar p-4 flex flex-col gap-4 text-xs text-gray-300 leading-relaxed whitespace-pre-wrap">
                <div className="text-[#00e5ff] font-bold text-sm">7.29</div>
                
                <div>
                  <div className="font-bold text-white mb-1">一、会商项目交互</div>
                  <div className="mb-2">该页面核心是在现有重点项目上图基础上，增加统计概览与时间轴联动能力。</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>指标卡统计与下钻：右上角展示各类型项目总数及项目总数，点击指标卡可下钻查看具体项目列表。</li>
                    <li>时间轴联动过滤：默认展示全量数据，通过时间筛选器（如切换至2026年）联动过滤地图撒点、面板统计值及项目列表。</li>
                    <li>项目聚焦与详情：点击地图撒点或列表中的项目，均聚焦至该项目详情面板，加载关联的模型或用地数据。</li>
                    <li>类型过滤联动：点击特定项目类型时，地图需同步隐藏非该类型的项目撒点，仅保留对应类型显示。（待后续扩展）</li>
                  </ul>
                </div>

                <div>
                  <div className="font-bold text-white mb-1">右侧目录层级优化</div>
                  <div className="mb-2">针对新增的“章节”概念，对原有三级目录结构进行扩展与视觉弱化。</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>四级目录结构：在原有“主题目录-模块-项目”基础上，增加“章节”层级，形成四级结构。</li>
                    <li>视觉弱化策略：为避免层级过多导致界面杂乱，建议弱化第三、四级的层级标识，将部分名称转化为Type类型展示。</li>
                    <li>展开指引标识：对于存在多级子目录且当前处于收起状态的节点，需增加倒三角指引标识，提示用户可展开。</li>
                  </ul>
                </div>

                <div>
                  <div className="font-bold text-white mb-1">小宝问答工作流展示</div>
                  <div className="mb-2">旨在通过可视化流程提升用户对智能体调度过程的感知，第一版优先走通流程。</div>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>三步流程展示：界面需呈现“意图解读-工具调用-结果生成”三个步骤的状态流转。</li>
                    <li>过渡动画控制：为避免回答秒出导致流程感缺失，需增加3-5秒的过渡动画或延迟展示。</li>
                    <li>引导词模板化：不同章节采用预设的引导词模板，通过填词方式生成初始回复，若未匹配则走大模型兜底逻辑。</li>
                    <li>数据来源标注（后续）：第一版暂不实现数据来源的可点击跳转，仅预留样式位置，后续版本再完善引用标识与知识库跳转功能。</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AI Assistant */}
      <AIAssistantPanel 
        isOpen={showAIAssistant} 
        onClose={() => setShowAIAssistant(false)}
        currentTab={guideStep === null || guideStep <= 3 ? 'global' : 'district'}
        onQuestionClick={handleAIQuestionClick}
      />
      {!showAIAssistant && (
        <button
          onClick={() => setShowAIAssistant(true)}
          className="absolute right-5 bottom-32 z-40 pointer-events-auto flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#1049c4] to-[#00e5ff] rounded-full shadow-[0_0_20px_rgba(0,229,255,0.4)] cursor-pointer hover:scale-110 transition-transform duration-300 group"
          title="打开小宝助手"
        >
          <MessageSquare className="w-6 h-6 text-white group-hover:animate-pulse" />
        </button>
      )}

      {/* Legends */}
      <Legend 
        checkedItems={checkedItems} 
        hiddenItems={hiddenItems} 
        onToggleVisibility={handleToggleVisibility} 
        onToggleAllVisibility={handleToggleAllVisibility}
      />

      {/* Bottom Buttons */}
      <BottomButtons />


    </div>
  );
}

