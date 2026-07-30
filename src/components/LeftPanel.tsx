import React, { useState, useEffect, useRef } from 'react';
import { ChevronUp, ChevronDown, Square, CheckSquare, Search, X, MapPin } from 'lucide-react';
import { areaList } from '../data';

const treeKz: any[] = [
  {
      "menus_name": "规划定位",
      "children": [
          { "children_name": "规划定位", "is_enabled": 0 },
          { "children_name": "战略价值", "is_enabled": 0 }
      ]
  },
  {
      "menus_name": "空间格局",
      "children": [
          { "children_name": "空间结构", "is_enabled": 1 },
          { "children_name": "用地结构", "is_enabled": 1 },
          { "children_name": "交通网络", "is_enabled": 1 }
      ]
  },
  {
      "menus_name": "产业发展现状",
      "children": [
          { "children_name": "产业规模", "is_enabled": 0 },
          { "children_name": "现状", "is_enabled": 1 },
          { "children_name": "用地", "is_enabled": 1 },
          { "children_name": "产业空间", "is_enabled": 1 },
          { "children_name": "重点企业", "is_enabled": 1 }
      ]
  },
  {
      "menus_name": "道路交通现状",
      "children": [
          { "children_name": "道路分布", "is_enabled": 1 }
      ]
  },
  {
      "menus_name": "生态环境现状",
      "children": [
          { "children_name": "公园绿地分布", "is_enabled": 1 }
      ]
  },
  {
      "menus_name": "目标定位",
      "children": [
          { "children_name": "产业发展目标", "is_enabled": 1 },
          { "children_name": "空间发展目标", "is_enabled": 1 }
      ]
  },
  {
      "menus_name": "空间布局规划",
      "children": [
          { "children_name": "总体规划", "is_enabled": 0 },
          { "children_name": "居住规划", "is_enabled": 1 },
          { "children_name": "公共服务设施规划", "is_enabled": 1 },
          { "children_name": "交通规划", "is_enabled": 1 },
          { "children_name": "生态环境规划", "is_enabled": 0 },
          { "children_name": "项目类型", "is_enabled": 1 }
      ]
  },
  {
      "menus_name": "会商项目",
      "children": [
          { 
            "children_name": "产业遴选类", 
            "is_enabled": 1,
            "children": Array.from({ length: 12 }).map((_, i) => ({ "children_name": `产业遴选类项目${i+1}`, "is_enabled": 1 }))
          },
          { 
            "children_name": "城市更新类", 
            "is_enabled": 1,
            "children": Array.from({ length: 15 }).map((_, i) => ({ "children_name": `城市更新类项目${i+1}`, "is_enabled": 1 }))
          },
          { 
            "children_name": "土地供应类", 
            "is_enabled": 1,
            "children": Array.from({ length: 14 }).map((_, i) => ({ "children_name": `土地供应类项目${i+1}`, "is_enabled": 1 }))
          },
          { 
            "children_name": "征拆整备类", 
            "is_enabled": 1,
            "children": Array.from({ length: 20 }).map((_, i) => ({ "children_name": `征拆整备类项目${i+1}`, "is_enabled": 1 }))
          }
      ]
  }
];

const treeAll: any[] = [
  {
      "menus_name": "发展定位",
      "children": [
          { "children_name": "规划指引", "is_enabled": 1 },
          { "children_name": "城区职能", "is_enabled": 0 },
          { "children_name": "空间结构", "is_enabled": 1 }
      ]
  },
  {
      "menus_name": "产业发展现状",
      "children": [
          { "children_name": "产业规模", "is_enabled": 0 },
          { "children_name": "现状", "is_enabled": 1 },
          { "children_name": "用地", "is_enabled": 0 },
          { "children_name": "产业空间", "is_enabled": 1 },
          { "children_name": "产业载体", "is_enabled": 1 },
          { "children_name": "重点企业", "is_enabled": 1 }
      ]
  },
  {
      "menus_name": "土地供应现状",
      "children": [
          { "children_name": "可供应土地", "is_enabled": 0 },
          { "children_name": "储备土地", "is_enabled": 0 },
          { "children_name": "新增土地", "is_enabled": 0 }
      ]
  },
  {
      "menus_name": "发展机遇",
      "children": [
          { "children_name": "发展机遇", "is_enabled": 0 }
      ]
  },
  {
      "menus_name": "发展优势",
      "children": [
          { "children_name": "地理区位优势", "is_enabled": 0 },
          { "children_name": "产业人才优势", "is_enabled": 1 },
          { "children_name": "制度平台优势", "is_enabled": 0 }
      ]
  },
  {
      "menus_name": "行动策略",
      "children": [
          { "children_name": "空间策略", "is_enabled": 0 },
          { "children_name": "片区规划", "is_enabled": 0 }
      ]
  }
];

const CategoryHeader = ({ title, index, expanded, checked, onClick, highlightText = '' }: { title: string, index: number, expanded: boolean, checked?: boolean, onClick: () => void, highlightText?: string }) => {
  const cnNumbers = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五'];
  const prefix = index < cnNumbers.length ? cnNumbers[index] + '、' : '';

  return (
    <div 
      className="flex items-center p-2 cursor-pointer border-b border-[#00e5ff]/20 bg-gradient-to-r from-[#0a2355]/95 to-[#020b22] relative group hover:from-[#1049c4]/60 transition-all duration-300"
      onClick={onClick}
    >
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#00e5ff] opacity-80 shadow-[0_0_8px_#00e5ff]"></div>
      
      <div className="flex-1 flex flex-col ml-3">
        <div className="flex items-center text-[8px] text-[#00e5ff]/60 font-mono tracking-widest mb-0.5">
          {title.toUpperCase()}
        </div>
        <span className={`text-[14px] tracking-widest transition-colors ${checked ? "text-white font-bold drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]" : "text-[#00e5ff] font-bold group-hover:text-white"}`}>
          {prefix}
          {highlightText && title.toLowerCase().includes(highlightText.toLowerCase()) ? (
            <>
              {title.split(new RegExp(`(${highlightText})`, 'gi')).map((part, i) => 
                part.toLowerCase() === highlightText.toLowerCase() ? (
                  <span key={i} className="bg-[#00e5ff] text-[#020b22] px-0.5 rounded-sm">{part}</span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </>
          ) : (
            title
          )}
        </span>
      </div>
      
      <div className="mr-2">
        {expanded ? <ChevronUp className="w-4 h-4 text-[#00e5ff]" /> : <ChevronDown className="w-4 h-4 text-[#00e5ff]/50" />}
      </div>
    </div>
  );
};

const ResourceItem: React.FC<{ label: string, index: number, dim?: boolean, checked?: boolean, onToggle: () => void, highlightText?: string }> = ({ label, index, dim = false, checked = false, onToggle, highlightText = '' }) => {
  return (
    <div 
      className={`flex items-center gap-3 px-5 py-2.5 cursor-pointer hover:bg-[#00e5ff]/15 transition-all duration-300 ${dim ? 'opacity-40' : 'opacity-100'} border-l-[3px] ${checked ? 'border-[#00e5ff] bg-[#00e5ff]/10' : 'border-transparent'}`}
      onClick={onToggle}
    >
      {checked ? (
        <CheckSquare className="w-4 h-4 text-[#00e5ff] shadow-[0_0_5px_#00e5ff]" />
      ) : (
        <Square className="w-4 h-4 text-[#00e5ff]/40" />
      )}
      <span className={`text-[13px] tracking-wide flex-1 transition-colors ${checked ? 'text-white font-bold text-shadow-blue' : 'text-[#00e5ff]/80 hover:text-white'}`}>
        {index + 1}.{' '}
        {highlightText && label.toLowerCase().includes(highlightText.toLowerCase()) ? (
            <>
              {label.split(new RegExp(`(${highlightText})`, 'gi')).map((part, i) => 
                part.toLowerCase() === highlightText.toLowerCase() ? (
                  <span key={i} className="bg-[#00e5ff] text-[#020b22] px-0.5 rounded-sm">{part}</span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </>
          ) : (
            label
          )}
      </span>
    </div>
  );
};


const SubCategoryNode: React.FC<{ 
  node: any, 
  index: number, 
  categoryName: string,
  expandedCats: Record<string, boolean>, 
  toggleCat: (cat: string) => void,
  checkedItems: { category: string; label: string }[],
  onToggleItem: (cat: string, label: string) => void,
  searchQuery: string
}> = ({ node, index, categoryName, expandedCats, toggleCat, checkedItems, onToggleItem, searchQuery }) => {
  if (node.children && node.children.length > 0) {
    const isExpanded = !!expandedCats[`${categoryName}-${node.children_name}`];
    return (
      <div className="flex flex-col">
        <div 
          className={`flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-[#00e5ff]/10 transition-colors border-l-[3px] ${checkedItems.some(i => i.label === node.children_name && i.category === categoryName) ? 'border-[#00e5ff] bg-[#00e5ff]/10' : 'border-transparent'}`}
          onClick={() => {
            toggleCat(`${categoryName}-${node.children_name}`);
            const isChecked = checkedItems.some(i => i.label === node.children_name && i.category === categoryName);
            if (!isChecked) {
              onToggleItem(categoryName, node.children_name);
            }
          }}
        >
          <div className="w-4 h-4 flex items-center justify-center">
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-[#00e5ff]" /> : <ChevronUp className="w-3.5 h-3.5 text-[#00e5ff]/60 rotate-90" />}
          </div>
          <span className="text-[13px] tracking-wide text-[#00e5ff] font-bold">
            {index + 1}.{' '}
            {searchQuery && node.children_name.toLowerCase().includes(searchQuery.toLowerCase()) ? (
              <>
                {node.children_name.split(new RegExp(`(${searchQuery})`, 'gi')).map((part: string, i: number) => 
                  part.toLowerCase() === searchQuery.toLowerCase() ? (
                    <span key={i} className="bg-[#00e5ff] text-[#020b22] px-0.5 rounded-sm">{part}</span>
                  ) : (
                    <span key={i}>{part}</span>
                  )
                )}
              </>
            ) : (
              node.children_name
            )}
          </span>
        </div>
        {isExpanded && (
          <div className="pl-6 py-1 bg-black/20 flex flex-col border-l border-[#00e5ff]/20 ml-5 mr-2">
            {node.children.map((child: any, childIdx: number) => (
              <ResourceItem 
                key={child.children_name} 
                label={child.children_name} 
                index={childIdx}
                dim={child.is_enabled === 0}
                checked={checkedItems.some(i => i.label === child.children_name && i.category === categoryName)}
                onToggle={() => onToggleItem(categoryName, child.children_name)}
                highlightText={searchQuery}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <ResourceItem 
      label={node.children_name} 
      index={index}
      dim={node.is_enabled === 0}
      checked={checkedItems.some(i => i.label === node.children_name && i.category === categoryName)}
      onToggle={() => onToggleItem(categoryName, node.children_name)}
      highlightText={searchQuery}
    />
  );
};

export default function LeftPanel({ 
  guideStep, 
  checkedItems, 
  onToggleItem,
  selectedAreas,
  onSelectAreas,
  searchComponent
}: { 
  guideStep: number | null, 
  checkedItems: { category: string; label: string }[], 
  onToggleItem: (cat: string, label: string) => void,
  selectedAreas: string[],
  onSelectAreas: (areas: string[]) => void,
  searchComponent?: React.ReactNode
}) {
  const [activeTab, setActiveTab] = useState<'all' | 'kz'>('kz');
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});
  const [showAreaList, setShowAreaList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [hasMoreScroll, setHasMoreScroll] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Automatically switch tabs based on guide step
    if (guideStep === 1) {
      setActiveTab('all');
    } else if (guideStep === 2 || guideStep === 3 || guideStep === 4 || guideStep === 5) {
      setActiveTab('kz');
    }
  }, [guideStep]);

  useEffect(() => {
    // Auto expand some categories for better visibility
    const defaultExpanded: Record<string, boolean> = {};
    const tree = activeTab === 'all' ? treeAll : treeKz;
    // Categories are now collapsed by default as requested
    setExpandedCats(defaultExpanded);
  }, [activeTab]);

  useEffect(() => {
    if (checkedItems.length > 0) {
      setExpandedCats(prev => {
        const next = { ...prev };
        let changed = false;
        checkedItems.forEach(item => {
          if (!next[item.category]) {
            next[item.category] = true;
            changed = true;
          }
        });
        return changed ? next : prev;
      });
    }
  }, [checkedItems]);

  const toggleCat = (cat: string) => {
    setExpandedCats(prev => {
      if (prev[cat]) return {};
      return { [cat]: true };
    });
  };

  const currentTree = activeTab === 'all' ? treeAll : treeKz;

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    setHasMoreScroll(scrollTop + clientHeight < scrollHeight - 5);
  };

  useEffect(() => {
    if (scrollRef.current) {
      const { scrollHeight, clientHeight } = scrollRef.current;
      setHasMoreScroll(scrollHeight > clientHeight);
    }
  }, [currentTree, expandedCats]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const newExpanded: Record<string, boolean> = { ...expandedCats };
      let changed = false;
      currentTree.forEach(node => {
        let matchFound = false;
        if (node.menus_name.toLowerCase().includes(q)) matchFound = true;
        
        node.children.forEach(c => {
          let cMatch = false;
          if (c.children_name.toLowerCase().includes(q)) {
            matchFound = true;
            cMatch = true;
          }
          if (c.children && c.children.some((sub: any) => sub.children_name.toLowerCase().includes(q))) {
            matchFound = true;
            cMatch = true;
          }
          if (cMatch && !newExpanded[`${node.menus_name}-${c.children_name}`]) {
            newExpanded[`${node.menus_name}-${c.children_name}`] = true;
            changed = true;
          }
        });

        if (matchFound && !newExpanded[node.menus_name]) {
          newExpanded[node.menus_name] = true;
          changed = true;
        }
      });
      if (changed) setExpandedCats(newExpanded);
    }
  }, [searchQuery, currentTree]);


  return (
    <div className={`w-[300px] h-full flex flex-col gap-3 pointer-events-auto select-none transition-all duration-500 ${guideStep === 1 ? 'ring-2 ring-[#00e5ff] shadow-[0_0_30px_rgba(0,229,255,0.4)] rounded-lg relative z-50' : ''}`}>
      
      {/* 重点片区 Header */}
      <div className="relative flex-shrink-0 z-50">
        <div 
          className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#0a1854] border border-[#2d60ff]/30 shadow-lg cursor-pointer hover:bg-[#0f247a] transition-colors"
          onClick={() => setShowAreaList(!showAreaList)}
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-[18px] h-[18px] text-white fill-white" />
            <span className="text-[#00ffff] font-bold text-xl tracking-wider truncate max-w-[220px]">
              {selectedAreas.length === 0 ? '宝安区' : selectedAreas.length === 1 ? selectedAreas[0] : `${selectedAreas[0]}等`}
            </span>
          </div>
          <div className={`w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-white transition-transform ${showAreaList ? 'rotate-180' : ''}`}></div>
        </div>

        {showAreaList && (() => {
          return (
            <div className="absolute top-full left-0 right-0 mt-2 p-2 border border-[#00e5ff]/30 bg-[#010916]/95 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex flex-col gap-1 backdrop-blur-xl">
              {/* 一级: 全区 */}
              <div 
                className={`flex items-center justify-between px-3 py-2.5 border rounded cursor-pointer transition-colors ${selectedAreas.length === 0 ? 'border-[#00e5ff] bg-[#00e5ff]/20 text-[#00e5ff] font-bold shadow-[inset_0_0_10px_rgba(0,229,255,0.2)]' : 'border-transparent text-[#00e5ff]/80 hover:bg-[#00e5ff]/10 hover:text-white'}`}
                onClick={() => {
                  onSelectAreas([]);
                  setShowAreaList(false);
                }}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-4 ${selectedAreas.length === 0 ? 'bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]' : 'bg-transparent'}`}></div>
                  <span className={`text-base tracking-widest ${selectedAreas.length === 0 ? 'drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]' : ''}`}>全区</span>
                </div>
                {selectedAreas.length === 0 && <CheckSquare className="w-4 h-4 text-[#00e5ff]" />}
              </div>

              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#00e5ff]/30 to-transparent my-1"></div>

              {/* 二级: 重点片区 */}
              <div className="flex items-center gap-2 px-3 py-1.5">
                <div className="w-1.5 h-4 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
                <span className="text-[#00e5ff] font-bold text-sm tracking-widest">重点片区</span>
              </div>

              {/* 结果列表 */}
              <div className="flex flex-col gap-0.5 max-h-[250px] overflow-y-auto custom-scrollbar pr-1">
                {areaList.map((area, idx) => {
                  const isSelected = selectedAreas.includes(area.area_name);
                  return (
                    <div 
                      key={idx} 
                      className={`flex items-center justify-between text-sm py-2 px-3 ml-2 rounded cursor-pointer transition-colors ${isSelected ? 'bg-[#00e5ff]/15 text-white font-bold border-l-2 border-[#00e5ff]' : 'text-[#00e5ff]/70 hover:bg-[#00e5ff]/10 hover:text-white border-l-2 border-transparent'}`}
                      onClick={() => {
                        if (isSelected) {
                          onSelectAreas([]);
                        } else {
                          onSelectAreas([area.area_name]);
                          setShowAreaList(false);
                        }
                      }}
                    >
                      <div className="flex items-center gap-2">
                         <span className="text-xs font-mono w-4 opacity-50">{idx + 1}.</span>
                         <span>{area.area_name}</span>
                      </div>
                      {isSelected ? <CheckSquare className="w-4 h-4 text-[#00e5ff]" /> : <Square className="w-4 h-4 text-[#00e5ff]/30" />}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </div>

      {/* 资源目录 Section */}
      <div className="bg-[#010916]/95 border border-[#00e5ff]/30 rounded-sm flex-1 flex flex-col min-h-0 shadow-[0_0_15px_rgba(0,229,255,0.1)] relative backdrop-blur-md">
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00e5ff] opacity-70"></div>
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#00e5ff] opacity-70"></div>
        
        {/* Header */}
        <div className="flex items-center justify-between p-2.5 cursor-pointer hover:bg-[#00e5ff]/5 transition-colors border-b border-[#00e5ff]/30">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-4 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
            <span className="text-white font-bold text-lg tracking-widest text-shadow-blue">资源目录</span>
          </div>
          <ChevronDown className="w-4 h-4 text-[#00e5ff]" />
        </div>
        
        {/* Search Bar */}
        <div className="px-2 pt-2">
          <div className="bg-[#102a70]/50 border border-[#00e5ff]/30 rounded flex items-center px-2.5 py-1.5 focus-within:border-[#00e5ff] focus-within:shadow-[0_0_8px_rgba(0,229,255,0.3)] transition-all">
            <Search className="w-4 h-4 text-[#00e5ff]/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="搜索目录..."
              className="flex-1 bg-transparent border-none outline-none text-[#00e5ff] px-2 text-xs placeholder-[#00e5ff]/40"
            />
            {searchQuery && (
              <X 
                className="w-3.5 h-3.5 text-[#00e5ff]/70 cursor-pointer hover:text-[#00e5ff]" 
                onClick={() => setSearchQuery('')} 
              />
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 min-h-0 p-2">
          
          {/* Tabs */}
          <div className="flex mb-2 gap-1">
            <button 
              onClick={() => setActiveTab('all')}
              className={`flex-1 py-1.5 text-[12px] tracking-widest cursor-pointer rounded-sm transition-all ${
                activeTab === 'all' 
                  ? 'bg-[#00e5ff]/20 text-[#00e5ff] font-bold border border-[#00e5ff]/50 shadow-[inset_0_0_10px_rgba(0,229,255,0.2)]' 
                  : 'bg-transparent border border-[#00e5ff]/10 text-[#00e5ff]/40 hover:text-[#00e5ff]/80 hover:border-[#00e5ff]/40'
              }`}
            >
              全区
            </button>
            <button 
              onClick={() => setActiveTab('kz')}
              className={`flex-1 py-1.5 text-[12px] tracking-widest cursor-pointer rounded-sm transition-all ${guideStep === 1 ? 'ring-2 ring-yellow-400 animate-pulse' : ''} ${
                activeTab === 'kz' 
                  ? 'bg-[#00e5ff]/20 text-[#00e5ff] font-bold border border-[#00e5ff]/50 shadow-[inset_0_0_10px_rgba(0,229,255,0.2)]' 
                  : 'bg-transparent border border-[#00e5ff]/10 text-[#00e5ff]/40 hover:text-[#00e5ff]/80 hover:border-[#00e5ff]/40'
              }`}
            >
              重点片区
            </button>
          </div>

          {/* Scrollable List */}
          <div className="flex-1 relative overflow-hidden flex flex-col border border-[#00e5ff]/20 bg-[#010916]/80">
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto tech-scrollbar"
              onScroll={handleScroll}
            >
              {currentTree.map((node, index) => (
                <div key={node.menus_name} className={index > 0 ? "border-t border-[#00e5ff]/20" : ""}>
                  <CategoryHeader 
                    title={node.menus_name} 
                    index={index}
                    expanded={!!expandedCats[node.menus_name]}
                    checked={checkedItems.some(i => i.category === node.menus_name && (i.label === node.menus_name + '概览' || (node.menus_name === '会商项目' && i.label === '会商项目概览')))}
                    highlightText={searchQuery}
                    onClick={() => {
                      toggleCat(node.menus_name);
                      if (node.menus_name === '会商项目') {
                        const isChecked = checkedItems.some(i => i.category === '会商项目' && i.label === '会商项目概览');
                        if (!isChecked) {
                          onToggleItem('会商项目', '会商项目概览');
                        }
                      } else {
                        const isChecked = checkedItems.some(i => i.category === node.menus_name && i.label === node.menus_name + '概览');
                        if (!isChecked) {
                          onToggleItem(node.menus_name, node.menus_name + '概览');
                        }
                      }
                    }} 
                  />
                  {expandedCats[node.menus_name] && (
                    <div className="py-1 bg-black/40">
                      {node.children.map((child, childIdx) => (
                        <SubCategoryNode
                          key={child.children_name}
                          node={child}
                          index={childIdx}
                          categoryName={node.menus_name}
                          expandedCats={expandedCats}
                          toggleCat={toggleCat}
                          checkedItems={checkedItems}
                          onToggleItem={onToggleItem}
                          searchQuery={searchQuery}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {hasMoreScroll && (
              <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-[#010916] to-transparent pointer-events-none flex justify-center items-end pb-1">
                <ChevronDown className="w-4 h-4 text-[#00e5ff] animate-bounce" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

