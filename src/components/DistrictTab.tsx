import React from 'react';
import { AnchorQuestion } from '../types';
import { districtData } from '../data';
import { SimpleBarChart, GroupedBarChart, SvgDonutChart, ProgressBar } from './charts/Charts';
import { ChevronRight, ChevronDown, CheckSquare, Square } from 'lucide-react';

interface Props {
  activeQuestion: AnchorQuestion;
  onQuestionChange: (q: AnchorQuestion) => void;
  exploreMode: boolean;
}

export default function DistrictTab({ activeQuestion, onQuestionChange, exploreMode }: Props) {
  
  const renderAnchorCards = () => {
    const questions = [
      { id: 1 as AnchorQuestion, title: '石岩在哪？凭什么这么重要？', tag: '战略价值' },
      { id: 2 as AnchorQuestion, title: '一城四园怎么布？', tag: '空间格局' },
      { id: 3 as AnchorQuestion, title: '底子到底怎么样？', tag: '产业底牌' },
      { id: 4 as AnchorQuestion, title: '今年在干什么？', tag: '落地抓手' },
    ];

    return (
      <div className="flex flex-col gap-3 mb-4">
        {questions.map((q) => (
          <div 
            key={q.id}
            onClick={() => onQuestionChange(q.id)}
            className={`p-4 rounded-lg cursor-pointer transition-all border ${
              activeQuestion === q.id 
                ? 'bg-[#1049c4]/40 border-[#00e5ff] shadow-[0_0_15px_rgba(0,229,255,0.2)]' 
                : 'bg-[#061138]/90 border-[#2d60ff]/30 hover:border-[#2d60ff]'
            }`}
          >
            <div className="text-white font-medium text-sm mb-2">{q.title}</div>
            <div className="text-[10px] text-[#00e5ff] bg-[#00e5ff]/10 px-2 py-0.5 rounded inline-block">
              {q.tag}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderResourceTree = () => {
    return (
      <div className="bg-[#061138]/90 backdrop-blur-md border border-[#2d60ff]/50 rounded-lg flex-1 flex flex-col min-h-0">
        <div className="p-3 border-b border-[#2d60ff]/30 flex justify-between items-center bg-[#0a1e5c]/40">
           <span className="text-white font-bold text-sm">资源目录树</span>
        </div>
        <div className="flex-1 overflow-y-auto tech-scrollbar p-2">
          {/* Static representation for Demo */}
          <div className="mb-2">
            <div className="flex items-center gap-2 p-2 text-blue-100 hover:bg-white/5 cursor-pointer">
              <ChevronDown className="w-4 h-4" />
              <span className="text-sm font-medium">规划定位 (4)</span>
            </div>
            <div className="pl-6 flex flex-col gap-1">
              {['规划指引', '城区职能', '空间结构', '战略机遇'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 p-1.5 text-blue-200/80 hover:text-white cursor-pointer hover:bg-white/5">
                  {exploreMode && i === 0 ? <CheckSquare className="w-4 h-4 text-[#00e5ff]" /> : <Square className="w-4 h-4" />}
                  <span className="text-xs">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mb-2">
            <div className="flex items-center gap-2 p-2 text-blue-100 hover:bg-white/5 cursor-pointer">
              <ChevronRight className="w-4 h-4" />
              <span className="text-sm font-medium">片区现状 (4)</span>
            </div>
          </div>
          <div className="mb-2">
            <div className="flex items-center gap-2 p-2 text-blue-100 hover:bg-white/5 cursor-pointer">
              <ChevronRight className="w-4 h-4" />
              <span className="text-sm font-medium">目标定位 (2)</span>
            </div>
          </div>
          <div className="mb-2">
            <div className="flex items-center gap-2 p-2 text-blue-100 hover:bg-white/5 cursor-pointer">
              <ChevronRight className="w-4 h-4" />
              <span className="text-sm font-medium">规划方案 (5)</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderRightPanelContent = () => {
    if (!activeQuestion && !exploreMode) {
      return (
        <div className="h-full flex items-center justify-center p-8 text-center text-blue-200/60 border-2 border-dashed border-[#2d60ff]/30 rounded-lg">
          左侧选择一个锚点问题，<br/>系统将自动加载对应的地图图层和统计图表
        </div>
      );
    }

    if (exploreMode) {
      return (
        <div className="h-full flex flex-col p-5 bg-[#061138]/90 backdrop-blur-md border border-[#2d60ff]/50 rounded-lg">
           <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-4 bg-[#00e5ff]"></div>
            <span className="text-white font-bold text-[15px] tracking-wider">探索模式视图</span>
          </div>
          <div className="flex-1 flex items-center justify-center text-blue-200/60 text-sm">
            请在左侧勾选需要查看的数据维度<br/>(样板间阶段展示静态结构)
          </div>
        </div>
      );
    }

    switch (activeQuestion) {
      case 1:
        return (
          <div className="h-full flex flex-col gap-4 overflow-y-auto tech-scrollbar pr-2 pb-24">
            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3">
              {districtData.q1.metrics.map((m, i) => (
                <div key={i} className="bg-[#0a1e5c]/60 p-3 border border-[#2d60ff]/30 rounded-md">
                  <div className="text-xs text-blue-200 mb-1">{m.label}</div>
                  <div className="text-xl font-bold text-white font-mono">{m.value} <span className="text-[10px] text-gray-400 font-sans">{m.unit}</span></div>
                </div>
              ))}
            </div>
            
            {/* Strategy Grid */}
            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg">
               <div className="text-white font-bold text-sm mb-3 border-b border-[#2d60ff]/30 pb-2">四大战略价值</div>
               <div className="grid grid-cols-2 gap-3">
                 {districtData.q1.strategyGrid.map((s, i) => (
                   <div key={i} className="bg-[#0a1e5c]/40 p-2 rounded">
                     <div className="text-xs font-bold text-[#00e5ff] mb-1">{s.title}</div>
                     <div className="text-[10px] text-gray-300 leading-tight">{s.desc}</div>
                   </div>
                 ))}
               </div>
            </div>

            {/* Trend Chart */}
            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg flex-1 min-h-[220px] flex flex-col">
              <div className="text-white font-bold text-sm mb-2">工业总产值趋势 (亿元)</div>
              <div className="flex-1 flex flex-col justify-end">
                <SimpleBarChart data={districtData.q1.trendData} height={140} />
              </div>
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="h-full flex flex-col gap-4 overflow-y-auto tech-scrollbar pr-2 pb-24">
            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg">
               <div className="text-white font-bold text-sm mb-3">空间结构概览</div>
               <div className="text-xs text-blue-100 leading-relaxed bg-[#0a1e5c]/40 p-3 rounded border border-blue-500/20">
                 依托三山三湖生态本底，构建"一轴一带一环"空间骨架。集中成片打造四大主题园区（融园、智园、芯园、创园）。
               </div>
            </div>

            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg flex flex-col items-center">
              <div className="text-white font-bold text-sm mb-4 w-full">用地结构占比 (3,186 ha)</div>
              <SvgDonutChart data={districtData.q2.landUse} />
              <div className="w-full grid grid-cols-2 gap-x-2 gap-y-1 mt-4">
                {districtData.q2.landUse.slice(0,4).map((l, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }}></div>
                    <span className="text-[10px] text-gray-300">{l.name} {l.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg flex-1 min-h-[200px] flex flex-col">
              <div className="text-white font-bold text-sm mb-2">四园产值对比 (现状 vs 目标)</div>
              <div className="flex justify-end gap-3 text-[10px] mb-2">
                <span className="flex items-center gap-1"><div className="w-2 h-2 bg-[#1049c4]/70"></div> 现状</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 bg-[#00e5ff]"></div> 目标</span>
              </div>
              <div className="flex-1 flex flex-col justify-end">
                 <GroupedBarChart data={districtData.q2.parks} height={120} />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="h-full flex flex-col gap-4 overflow-y-auto tech-scrollbar pr-2 pb-24">
            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg">
              <div className="text-white font-bold text-sm mb-3">企业梯队</div>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#0a1e5c]/40 p-2 rounded text-center border border-[#00e5ff]/20">
                  <div className="text-[10px] text-blue-200">百亿级</div>
                  <div className="text-lg font-mono text-white font-bold">{districtData.q3.enterprises.hundredBillion}</div>
                </div>
                <div className="bg-[#0a1e5c]/40 p-2 rounded text-center border border-[#00e5ff]/20">
                  <div className="text-[10px] text-blue-200">十亿级</div>
                  <div className="text-lg font-mono text-white font-bold">{districtData.q3.enterprises.tenBillion}</div>
                </div>
                <div className="bg-[#0a1e5c]/40 p-2 rounded text-center border border-[#00e5ff]/20">
                  <div className="text-[10px] text-blue-200">五亿以上</div>
                  <div className="text-lg font-mono text-[#00e5ff] font-bold">{districtData.q3.enterprises.fiveHundredMillion}</div>
                </div>
                <div className="bg-[#0a1e5c]/40 p-2 rounded text-center border border-[#00e5ff]/20">
                  <div className="text-[10px] text-blue-200">规上工业</div>
                  <div className="text-lg font-mono text-white font-bold">{districtData.q3.enterprises.aboveScale}</div>
                </div>
                <div className="bg-[#0a1e5c]/40 p-2 rounded text-center border border-[#2d60ff]/20">
                  <div className="text-[10px] text-blue-200">专精特新</div>
                  <div className="text-lg font-mono text-white font-bold">{districtData.q3.enterprises.specialized}</div>
                </div>
                <div className="bg-[#0a1e5c]/40 p-2 rounded text-center border border-[#2d60ff]/20">
                  <div className="text-[10px] text-blue-200">上市企业</div>
                  <div className="text-lg font-mono text-white font-bold">{districtData.q3.enterprises.listed}</div>
                </div>
              </div>
            </div>

            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg">
              <div className="text-white font-bold text-sm mb-3">对标分析 (现状 vs 2030目标)</div>
              <div className="flex flex-col gap-1">
                {districtData.q3.benchmarks.map((b, i) => (
                  <ProgressBar key={i} label={b.label} current={b.current} target={b.target} multiple={b.multiple} unit={b.unit} />
                ))}
              </div>
            </div>
            
             <div className="bg-[#061138]/90 border border-orange-500/40 p-4 rounded-lg">
              <div className="text-orange-400 font-bold text-sm mb-2 flex items-center gap-2">
                <div className="w-1.5 h-3 bg-orange-500"></div>低效用地统计 (8大片区)
              </div>
              <div className="flex justify-between items-center bg-orange-900/20 p-2 rounded text-xs mb-2 border border-orange-500/20">
                <span className="text-orange-200">总面积: <span className="font-mono text-orange-400">{districtData.q3.lowEfficiency.area}</span> km²</span>
                <span className="text-orange-200">占比: <span className="font-mono text-orange-400">{districtData.q3.lowEfficiency.ratio}</span>%</span>
                <span className="text-orange-200">均容积率: <span className="font-mono text-orange-400">{districtData.q3.lowEfficiency.far}</span></span>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="h-full flex flex-col gap-4 overflow-y-auto tech-scrollbar pr-2 pb-24">
            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg">
              <div className="text-white font-bold text-sm mb-2">项目分类标签</div>
              <div className="flex flex-wrap gap-2">
                {['产业 32', '交通 5+4', '公园 12', '更新整备 30', '配套 16'].map(tag => (
                  <span key={tag} className="px-2.5 py-1 bg-[#1049c4]/30 border border-[#2d60ff]/50 text-blue-100 text-[10px] rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg">
              <div className="text-white font-bold text-sm mb-2">432 产业空间供给</div>
              <div className="text-xs text-[#00e5ff] bg-[#00e5ff]/10 p-2 rounded border border-[#00e5ff]/20">
                {districtData.q4.summary}
              </div>
            </div>

            <div className="bg-[#061138]/90 border border-[#2d60ff]/50 p-4 rounded-lg flex-1">
              <div className="flex justify-between items-center mb-3">
                <div className="text-white font-bold text-sm">重点项目列表</div>
                <select className="bg-[#0a1e5c] border border-[#2d60ff]/50 text-xs text-blue-100 rounded px-2 py-1 outline-none">
                  <option>近期 (26-27)</option>
                  <option>中期</option>
                  <option>远期</option>
                </select>
              </div>
              
              <div className="flex flex-col gap-2">
                {districtData.q4.projects.map((p, i) => (
                  <div key={i} className="bg-[#0a1e5c]/40 p-2.5 rounded border border-[#2d60ff]/20 hover:border-[#00e5ff]/50 transition-colors cursor-pointer flex justify-between items-center">
                    <div>
                      <div className="text-xs font-bold text-white mb-1">{p.name}</div>
                      <div className="text-[9px] text-gray-400 flex gap-2">
                        <span className="text-[#00e5ff]">{p.zone}</span>
                        <span>{p.scale}</span>
                      </div>
                    </div>
                    <div className="text-[10px] px-2 py-1 bg-green-900/30 text-green-400 border border-green-500/30 rounded whitespace-nowrap">
                      {p.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="absolute inset-0 pt-16 p-5 flex justify-between pointer-events-none z-20">
      {/* Left Panel */}
      <div className="w-[280px] h-full flex flex-col gap-4 pointer-events-auto pb-24">
        {!exploreMode ? (
          <>
            <div className="flex-1 flex flex-col min-h-0">
               <div className="text-white font-bold text-[15px] tracking-wider flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-4 bg-[#00e5ff]"></div>
                  选择锚点问题
               </div>
               {renderAnchorCards()}
            </div>
            <div className="flex-1 flex flex-col min-h-0 border-t border-[#2d60ff]/30 pt-4 mt-2">
               {renderResourceTree()}
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col pb-4">
             <div className="text-white font-bold text-[15px] tracking-wider flex items-center gap-2 mb-3">
                <div className="w-1.5 h-4 bg-[#00e5ff]"></div>
                全量资源目录
             </div>
             {renderResourceTree()}
          </div>
        )}
      </div>

      {/* Right Panel */}
      <div className="w-[380px] h-full flex flex-col pointer-events-auto pb-24">
        {renderRightPanelContent()}
      </div>
    </div>
  );
}
