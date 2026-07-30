import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X, FileText, Layers, HelpCircle, MapPin } from 'lucide-react';
import { districtData } from '../data';
import { SimpleBarChart, GroupedBarChart, SvgDonutChart, ProgressBar } from './charts/Charts';
import TimeMachinePanel from './TimeMachinePanel';

const TechBox: React.FC<{ title: string, index: number, children: React.ReactNode, metrics?: { name: string, source: string, logic: string, freq: string, time: string }[] }> = ({ title, index, children, metrics = [{ name: '默认指标', source: '公共物业管理局', logic: '--', freq: '每日', time: '2026年' }, { name: '辅助指标', source: '规划和自然资源局', logic: '按月统计综合得分', freq: '每月', time: '2026年' }] }) => {
  const [showInfo, setShowInfo] = useState(true);
  const [metricIndex, setMetricIndex] = useState(0);

  return (
    <div className="relative bg-gradient-to-br from-[#0a2355]/80 to-[#020b22]/95 border border-[#00e5ff]/20 p-3 rounded-sm overflow-hidden group hover:border-[#00e5ff]/40 transition-colors shadow-[0_0_15px_rgba(0,229,255,0.05)]">
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00e5ff] opacity-70"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#00e5ff] opacity-70"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#00e5ff] opacity-70"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00e5ff] opacity-70"></div>
      
      <div className="relative z-10 w-full h-full flex flex-col">{children}</div>
    </div>
  );
};

type CheckedItem = { category: string; label: string };

export default function RightPanel({ checkedItems, guideStep, onToggleItem, selectedAreas, onShowComparison }: { checkedItems: CheckedItem[], guideStep: number | null, onToggleItem?: (category: string, label: string) => void, selectedAreas: string[], onShowComparison?: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedEnterprise, setSelectedEnterprise] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [selectedConsultation, setSelectedConsultation] = useState<string | null>(null);
  const [showEnterpriseList, setShowEnterpriseList] = useState(false);
  const [selectedYear, setSelectedYear] = useState('全部');
  const [selectedProjectType, setSelectedProjectType] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  
  const getCountsForType = (type: string | null) => {
    switch (type) {
      case '全部': return 61;
      case '产业遴选类': return 12;
      case '城市更新类': return 15;
      case '土地供应类': return 14;
      case '征拆整备类': return 20;
      default: return 61;
    }
  };
  
  const totalProjects = getCountsForType(selectedProjectType);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(totalProjects / itemsPerPage);

  // Auto-open when items are checked or on guide step 1
  useEffect(() => {
    if (checkedItems.length > 0 || guideStep === 1) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  }, [checkedItems, guideStep]);

  const renderEnterpriseList = () => (
    <div className="flex flex-col gap-2 max-h-60 overflow-y-auto tech-scrollbar pr-1 mt-2">
      {[
        { id: 1, name: '惠科股份', area: '5.5ha', industry: '半导体显示', highlight: '大尺寸面板领先' },
        { id: 2, name: '欣旺达电子', area: '19.4ha', industry: '锂离子电池', highlight: '消费+动力+储能' },
        { id: 3, name: '恩斯迈电子', area: '20.0ha', industry: '主板/显卡/服务器', highlight: '微星全资' },
        { id: 4, name: '创维集团', area: '31.4ha', industry: '智能家电/新能源', highlight: 'TV全球领先' },
        { id: 5, name: '奋达科技', area: '12.5ha', industry: '消费电子', highlight: '电声+智能穿戴' },
        { id: 6, name: '裕同包装', area: '8.2ha', industry: '高端品牌包装', highlight: '行业百强第一' },
      ].map((ent) => (
        <div 
          key={ent.id}
          className="border border-[#00e5ff]/20 bg-[#020b22]/80 hover:bg-[#1049c4]/20 transition-all cursor-pointer overflow-hidden rounded-sm"
          onClick={() => setSelectedEnterprise(selectedEnterprise === ent.id ? null : ent.id)}
        >
          <div className="flex items-center p-2.5">
            <div className="w-5 h-5 rounded bg-[#1049c4]/50 text-[#00e5ff] flex items-center justify-center font-mono text-[10px] font-bold mr-3 border border-[#00e5ff]/30 shadow-[0_0_5px_rgba(0,229,255,0.2)]">
              {String(ent.id).padStart(2, '0')}
            </div>
            <div className={`text-sm font-bold flex-1 ${selectedEnterprise === ent.id ? 'text-[#00e5ff]' : 'text-blue-100'}`}>
              {ent.name}
            </div>
            <div className="text-[#00e5ff]/50 text-xs">
              {selectedEnterprise === ent.id ? '▲' : '▼'}
            </div>
          </div>
          
          {selectedEnterprise === ent.id && (
            <div className="px-3 pb-3 pt-1 bg-[#1049c4]/10 border-t border-[#00e5ff]/10 text-[11px] text-blue-100 flex flex-col gap-1.5 animate-in slide-in-from-top-2 duration-200">
              <div className="flex">
                <span className="text-gray-400 w-16">占地面积:</span>
                <span className="font-mono text-[#00e5ff]">{ent.area}</span>
              </div>
              <div className="flex">
                <span className="text-gray-400 w-16">主营业务:</span>
                <span>{ent.industry}</span>
              </div>
              <div className="flex">
                <span className="text-gray-400 w-16">发展亮点:</span>
                <span className="text-[#00e5ff]">{ent.highlight}</span>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderItemContent = (label: string) => {
    switch (label) {
      case '规划定位':
        return (
          <TechBox key={label} title="规划定位" index={0}>
            <div className="flex-1 flex flex-col pt-1">
              <div className="text-white text-[13px] font-bold mb-3 tracking-widest border-l-2 border-[#00e5ff] pl-2 leading-tight">
                构建"两心三特两轴四带"的城区开发格局 <a href="#ref-1" className="text-[9px] align-super text-[#00e5ff] hover:text-white cursor-pointer ml-0.5">[1]</a>
              </div>
              
              <div className="flex flex-col gap-1.5">
                {/* 两心 */}
                <div className="flex items-start gap-2 bg-[#0a2355]/20 border border-[#1049c4]/20 rounded-sm px-2.5 py-2">
                  <div className="bg-[#ff7d00]/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[2px] whitespace-nowrap shadow-sm mt-px">两心</div>
                  <div className="text-gray-200 text-[12px] leading-snug">
                    <span className="text-white font-bold mr-0.5">：</span>
                    城市功能中心——深圳西部中心、前海中心
                  </div>
                </div>

                {/* 三特 */}
                <div className="flex items-start gap-2 bg-[#0a2355]/20 border border-[#1049c4]/20 rounded-sm px-2.5 py-2">
                  <div className="bg-[#00c48c]/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[2px] whitespace-nowrap shadow-sm mt-px">三特</div>
                  <div className="text-gray-200 text-[12px] leading-snug">
                    <span className="text-white font-bold mr-0.5">：</span>
                    承担特定战略性职能的城市功能节点——机场枢纽、燕罗片区、石岩片区
                  </div>
                </div>

                {/* 两轴 */}
                <div className="flex items-start gap-2 bg-[#0a2355]/20 border border-[#1049c4]/20 rounded-sm px-2.5 py-2">
                  <div className="bg-[#3b82f6]/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[2px] whitespace-nowrap shadow-sm mt-px">两轴</div>
                  <div className="text-gray-200 text-[12px] leading-snug">
                    <span className="text-white font-bold mr-0.5">：</span>
                    集聚城区核心功能的发展轴——前海都市核心轴、宝安城市主轴
                  </div>
                </div>

                {/* 四带 */}
                <div className="flex items-start gap-2 bg-[#0a2355]/20 border border-[#1049c4]/20 rounded-sm px-2.5 py-2">
                  <div className="bg-[#a855f7]/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[2px] whitespace-nowrap shadow-sm mt-px">四带</div>
                  <div className="text-gray-200 text-[12px] leading-snug">
                    <span className="text-white font-bold mr-0.5">：</span>
                    区域经济协同发展的科技创新协同带——茅洲河、深中、深珠、港深莞走廊
                  </div>
                </div>
              </div>

              <div id="ref-1" className="mt-auto pt-4 text-[10px] text-[#00e5ff]/60 leading-snug">
                <a href="#" className="hover:text-[#00e5ff] transition-colors">[1] 《深圳市国土空间总体规划（2021—2035年）》</a>
              </div>
            </div>
          </TechBox>
        );
      case '战略价值': 
        return (
          <TechBox key={label} title="战略价值" index={1}>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {districtData.q1.strategyGrid.map((s, i) => (
                <div key={i} className="bg-[#1049c4]/10 p-3 border border-[#00e5ff]/20 hover:border-[#00e5ff]/50 hover:bg-[#00e5ff]/10 transition-all rounded-sm">
                  <div className="text-sm font-bold text-[#00e5ff] mb-2">{s.title}</div>
                  <div className="text-[10px] text-gray-300 leading-relaxed">{s.desc}</div>
                </div>
              ))}
            </div>
          </TechBox>
        );
      case '空间结构':
        return (
          <TechBox key={label} title="空间结构" index={0}>
            <div className="flex flex-col gap-3 py-1">
              <div className="flex flex-col gap-1 border-l-2 border-[#10b981] pl-2">
                <div className="text-[13px] font-bold text-[#10b981]">一个山水趣环：感受山湖之胜</div>
                <div className="text-[11px] text-blue-100/90 leading-tight">公园连通+生态联通+骑行环/步道环+休闲项目+山城视线系统</div>
              </div>
              <div className="flex flex-col gap-1 border-l-2 border-[#84cc16] pl-2">
                <div className="text-[13px] font-bold text-[#84cc16]">六条融城绿廊：体验城绿交融</div>
                <div className="text-[11px] text-blue-100/90 leading-tight">蓝绿资源+潜力地块+城市活力，连接日常生活与工作</div>
              </div>
              <div className="flex flex-col gap-1 border-l-2 border-[#f97316] pl-2">
                <div className="text-[13px] font-bold text-[#f97316]">一个综合城区：提供优质服务</div>
                <div className="text-[11px] text-blue-100/90 leading-tight">完善“居住+保障”住房供应，配置提供公共服务设施资源</div>
              </div>
              <div className="flex flex-col gap-1 border-l-2 border-[#00e5ff] pl-2">
                <div className="text-[13px] font-bold text-[#00e5ff]">四个产业园区：集聚万亿产业</div>
                <div className="text-[11px] text-blue-100/90 leading-tight">规模化产业空间供给，集聚重点项目与产业服务</div>
              </div>
            </div>
          </TechBox>
        );
      case '用地结构':
        return (
          <TechBox key={label} title="用地结构" index={1}>
             <div className="flex items-center justify-between gap-2 mt-2">
               <div className="scale-[0.85] -ml-4 origin-left">
                 <SvgDonutChart data={districtData.q2.landUse} size={150} />
               </div>
               <div className="flex flex-col gap-1.5 text-xs flex-1">
                 {districtData.q2.landUse.filter(l => l.name !== '其他').map((l, i) => (
                   <div key={i} className="flex items-center gap-1.5 whitespace-nowrap">
                     <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: l.color }}></div>
                     <span className="text-[#00e5ff] w-8">{l.name.replace('用地','').replace('设施','').replace('发展','').replace('广场','')}</span>
                     <span className="text-blue-100/80 font-mono">{l.value}ha</span>
                     <span className="text-gray-500 font-mono">({l.percent}%)</span>
                   </div>
                 ))}
               </div>
             </div>
          </TechBox>
        );
      case '交通网络':
        return (
          <TechBox key={label} title="交通网络指标" index={2}>
            <div className="flex flex-col gap-2 py-2">
              <div className="grid grid-cols-4 gap-1 text-[10px] text-gray-400 font-bold border-b border-[#00e5ff]/20 pb-1 text-center">
                <div className="text-left">道路类型</div>
                <div>数量(条)</div>
                <div>密度(km/km²)</div>
                <div className="text-blue-300">深标密度</div>
              </div>
              {districtData.q2.trafficNetwork.map((net, i) => (
                <div key={i} className="grid grid-cols-4 gap-1 text-xs items-center text-center py-1.5 bg-[#1049c4]/10 rounded border border-transparent hover:border-[#00e5ff]/30 transition-colors">
                  <div className="text-left pl-1 text-[#00e5ff] font-bold">{net.type}</div>
                  <div className="text-white font-mono font-bold">{net.count}</div>
                  <div className="text-[#f59e0b] font-mono">{net.density}</div>
                  <div className="text-blue-200 font-mono">{net.standardDensity}</div>
                </div>
              ))}
            </div>
          </TechBox>
        );
      case '产业规模':
        return (
          <>
            <TechBox key={`${label}-1`} title="📊 产业规模 (2025)" index={0}>
              <div className="grid grid-cols-2 gap-3 mb-2 mt-2">
                <div className="bg-[#1049c4]/20 p-4 text-center border border-[#00e5ff]/30 rounded-lg flex flex-col items-center justify-center">
                  <div className="text-3xl font-mono text-[#00e5ff] font-bold mb-1">2,664</div>
                  <div className="text-[10px] text-blue-200">亿元</div>
                  <div className="text-xs text-blue-100 mt-2">规上工业总产值</div>
                  <div className="text-xs text-yellow-400 font-bold mt-1">宝安第一</div>
                </div>
                <div className="bg-[#1049c4]/20 p-4 text-center border border-[#00e5ff]/20 rounded-lg flex flex-col items-center justify-center">
                  <div className="text-3xl font-mono text-[#f59e0b] font-bold mb-1">537</div>
                  <div className="text-[10px] text-blue-200">亿元</div>
                  <div className="text-xs text-blue-100 mt-2">规上工业增加值</div>
                </div>
              </div>
            </TechBox>

            <TechBox key={`${label}-2`} title="🏢 企业梯队" index={1}>
              <div className="grid grid-cols-3 gap-2 py-2">
                <div className="bg-[#1049c4]/20 p-2 text-center border border-[#00e5ff]/30 rounded">
                  <div className="text-xl font-mono text-[#f59e0b] font-bold">{districtData.q3.enterprises.hundredBillion}</div>
                  <div className="text-[10px] text-blue-200 mt-1">百亿级</div>
                </div>
                <div className="bg-[#1049c4]/20 p-2 text-center border border-[#00e5ff]/30 rounded">
                  <div className="text-xl font-mono text-[#f59e0b] font-bold">{districtData.q3.enterprises.tenBillion}</div>
                  <div className="text-[10px] text-blue-200 mt-1">十亿级</div>
                </div>
                <div className="bg-[#1049c4]/20 p-2 text-center border border-[#00e5ff]/30 rounded">
                  <div className="text-xl font-mono text-[#00e5ff] font-bold">{districtData.q3.enterprises.aboveScale}</div>
                  <div className="text-[10px] text-blue-200 mt-1">规上工业</div>
                </div>
                <div className="bg-[#1049c4]/20 p-2 text-center border border-[#00e5ff]/20 rounded">
                  <div className="text-xl font-mono text-[#a855f7] font-bold">{districtData.q3.enterprises.specialized}</div>
                  <div className="text-[10px] text-blue-200 mt-1">国家级专精特新</div>
                </div>
                <div className="bg-[#1049c4]/20 p-2 text-center border border-[#00e5ff]/20 rounded">
                  <div className="text-xl font-mono text-[#00e5ff] font-bold">{districtData.q3.enterprises.listed}</div>
                  <div className="text-[10px] text-blue-200 mt-1">上市企业</div>
                </div>
                <div className="bg-[#1049c4]/20 p-2 text-center border border-[#2d60ff]/20 rounded">
                  <div className="text-xl font-mono text-[#10b981] font-bold">~{districtData.q3.enterprises.emergingRatio}%</div>
                  <div className="text-[10px] text-blue-200 mt-1">战新占比</div>
                </div>
              </div>
            </TechBox>

            <TechBox key={`${label}-3`} title="🏭 重点企业" index={2}>
              <div className="py-2">
                {renderEnterpriseList()}
              </div>
            </TechBox>
            
            <TechBox key={`${label}-4`} title="⚠️ 低效产业用地" index={3}>
               <div className="bg-[#ef4444]/10 border border-[#ef4444]/30 rounded p-3 mt-2">
                 <div className="flex justify-between items-center mb-2">
                   <span className="text-sm text-gray-300">总面积</span>
                   <span className="text-lg font-mono text-[#ef4444] font-bold">6.4 km²</span>
                 </div>
                 <div className="flex justify-between items-center mb-2">
                   <span className="text-sm text-gray-300">占产业用地</span>
                   <span className="text-lg font-mono text-[#f59e0b] font-bold">53%</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-sm text-gray-300">平均容积率</span>
                   <span className="text-lg font-mono text-[#f59e0b] font-bold">0.83</span>
                 </div>
               </div>
            </TechBox>
          </>
        );
      case '空间发展目标':
        return (
          <TechBox key={label} title={districtData.q3.spatialStatus.title} index={0}>
            <div className="grid grid-cols-2 gap-3 py-2">
              {districtData.q3.spatialStatus.metrics.map((metric, idx) => (
                <div key={idx} className="bg-[#1049c4]/20 p-3 border border-[#00e5ff]/30 text-center rounded relative group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#00e5ff]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="text-[11px] text-blue-200 mb-2 font-medium tracking-wide border-b border-[#00e5ff]/20 pb-1 mx-2">{metric.label}</div>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-3xl font-sans text-[#f59e0b] font-bold italic tracking-tighter drop-shadow-sm" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>{metric.value}</span>
                    {('subValue' in metric) && <span className="text-sm font-sans text-gray-400 font-bold italic">{(metric as any).subValue}</span>}
                  </div>
                  <div className="text-[10px] text-white/80 font-bold mt-1">{metric.unit}</div>
                </div>
              ))}
            </div>
          </TechBox>
        );
      case '产业空间':
        return (
          <TechBox key={label} title={districtData.q3.industrialSpace.title} index={2}>
            <div className="grid grid-cols-2 gap-3 py-2">
              {districtData.q3.industrialSpace.parks.map((park, idx) => (
                <div key={idx} className="bg-[#051130]/80 p-3 border border-[#00e5ff]/30 rounded relative flex flex-col items-center justify-center text-center h-24 hover:bg-[#00e5ff]/20 transition-colors">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00e5ff] to-blue-600 rounded-l"></div>
                  <span className="text-sm font-bold text-[#00e5ff] mb-1">{park.name}</span>
                  <span className="text-[13px] font-bold text-white leading-tight">{park.parkName}</span>
                  <span className="text-[10px] text-blue-200/70 mt-1">{park.subtitle}</span>
                </div>
              ))}
            </div>
          </TechBox>
        );
      case '重点企业':
        return (
          <TechBox key={label} title="重点企业" index={3}>
            <div className="flex items-center gap-1.5 mb-4 bg-[#1049c4]/60 px-3 py-2 rounded-sm border border-[#1049c4]">
              <h3 className="text-white font-bold text-[15px] tracking-wider">重点企业</h3>
              <div className="group relative cursor-pointer flex items-center justify-center">
                <HelpCircle className="w-3.5 h-3.5 text-white/70 group-hover:text-white transition-colors" />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-48 bg-[#010916]/95 border border-[#00e5ff]/40 rounded p-2 text-[10px] text-blue-100/90 shadow-[0_4px_15px_rgba(0,229,255,0.2)] backdrop-blur-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="text-[#00e5ff] font-bold border-b border-[#00e5ff]/20 pb-1 mb-1">指标说明</div>
                  <div>包含各类国家级、省级重点资质企业统计数据。</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {[
                { label: '国家高新技术...', value: 4508 },
                { label: '上市企业数量', value: 54 },
                { label: '规模以上工业...', value: 3873 },
                { label: '专精特新企业...', value: 2128 },
              ].map((card, idx) => (
                <div 
                  key={idx} 
                  className={`bg-[#1049c4]/10 p-2.5 text-left border rounded cursor-pointer hover:bg-[#1049c4]/30 transition-colors ${showEnterpriseList ? 'border-[#00e5ff]/50 shadow-[0_0_10px_rgba(0,229,255,0.2)]' : 'border-[#00e5ff]/30'}`}
                  onClick={() => setShowEnterpriseList(true)}
                >
                  <div className="text-[11px] text-white font-bold mb-1.5">{card.label}</div>
                  <div className="flex items-baseline gap-1">
                    <div className="text-xl font-mono font-bold text-[#00e5ff]">{card.value}</div>
                    <div className="text-[10px] text-gray-300">家</div>
                  </div>
                </div>
              ))}
            </div>

            {showEnterpriseList && (
              <div className="mt-2 border-t border-[#00e5ff]/20 pt-3 animate-in fade-in duration-300 mb-4">
                <div className="text-[#00e5ff] text-xs font-bold tracking-widest mb-3 flex justify-between items-center">
                  <span>重点企业名录</span>
                  <span className="text-[10px] font-mono text-[#00e5ff]/50 font-normal cursor-pointer hover:text-[#00e5ff]" onClick={() => setShowEnterpriseList(false)}>收起列表</span>
                </div>
                {renderEnterpriseList()}
              </div>
            )}
            
            <div className="mt-auto pt-2 text-[10px] flex items-center gap-1.5 border-t border-[#00e5ff]/20">
              <span className="text-gray-400">数据来源：</span>
              <a href="#" className="text-white hover:text-[#00e5ff] transition-colors font-bold">
                宝安区亲清政企平台
              </a>
            </div>
          </TechBox>
        );
      case '住宅分布':
        return (
          <TechBox key={label} title="住宅分布" index={4}>
            <div className="text-orange-400 font-bold text-sm mb-2 flex items-center gap-2">
              <div className="w-1.5 h-3 bg-orange-500"></div>职住平衡
            </div>
            <div className="flex justify-between items-center bg-orange-900/20 p-2 rounded-sm text-xs mb-2 border border-orange-500/30">
              <span className="text-orange-200">居住人口: <span className="font-mono text-orange-400 text-lg">85</span> 万</span>
              <span className="text-orange-200">就业人口: <span className="font-mono text-orange-400 text-lg">62</span> 万</span>
            </div>
          </TechBox>
        );
      case '项目类型':
        return (
          <TechBox key={label} title="项目类型" index={4}>
            <div className="grid grid-cols-2 gap-3 py-2">
              {[
                { name: '产业项目', value: '32' },
                { name: '交通项目', value: '5+4' },
                { name: '公园项目', value: '12' },
                { name: '更新整备', value: '30' },
                { name: '配套设施', value: '16' }
              ].map(item => (
                <div key={item.name} className="bg-gradient-to-b from-[#1049c4]/20 to-transparent p-3 border border-[#00e5ff]/30 text-center rounded relative">
                  <div className="text-[11px] text-blue-200 mb-1 font-medium">{item.name}</div>
                  <div className="text-2xl font-sans text-[#f59e0b] font-bold tracking-tighter" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </TechBox>
        );
      case '产业项目计划':
        return (
          <TechBox key={label} title="产业项目计划" index={5}>
            <div className="flex justify-between items-center mb-4">
              <div className="text-[#00e5ff] text-xs font-bold tracking-widest">重点项目列表</div>
              <select className="bg-[#02081a] border border-[#00e5ff]/40 text-[10px] text-[#00e5ff] rounded-sm px-2 py-1 outline-none font-mono">
                <option>近期 (26-27)</option>
                <option>中期</option>
                <option>远期</option>
              </select>
            </div>
            
            <div className="flex flex-col gap-2">
              {districtData.q4.projects.map((p, i) => (
                <div 
                  key={i} 
                  className="bg-[#1049c4]/10 border border-[#00e5ff]/20 hover:border-[#00e5ff] transition-colors cursor-pointer group/item flex flex-col"
                  onClick={() => setSelectedProject(selectedProject === i ? null : i)}
                >
                  <div className="p-2.5 flex justify-between items-center">
                    <div>
                      <div className={`text-xs font-bold mb-1 transition-colors ${selectedProject === i ? 'text-[#00e5ff]' : 'text-white group-hover/item:text-[#00e5ff]'}`}>{p.name}</div>
                      <div className="text-[9px] text-gray-400 flex gap-2 font-mono">
                        <span className="text-[#00e5ff]/70">{p.zone}</span>
                        <span>{p.scale}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-[10px] px-2 py-1 bg-[#00e5ff]/10 text-[#00e5ff] border border-[#00e5ff]/30 font-mono">
                        {p.status}
                      </div>
                      <div className="text-[#00e5ff]/50 text-[10px] w-3 flex justify-center">
                        {selectedProject === i ? '▲' : '▼'}
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </TechBox>
        );
      case '应用场景':
        return (
          <TechBox key={label} title="本单位关于场景工作的举措" index={6}>
            <div className="flex flex-col gap-3">
              {/* 场景基本情况 */}
              <div className="bg-[#1049c4]/10 border border-[#00e5ff]/20 p-2.5 flex flex-col gap-1.5 rounded-sm hover:border-[#00e5ff]/50 transition-colors">
                <div className="text-[#00e5ff] text-xs font-bold flex items-center gap-1.5">
                  <div className="w-1 h-3 bg-[#00e5ff]"></div>
                  场景基本情况
                </div>
                <div className="text-gray-300 text-[11px] leading-relaxed pl-2.5">
                  围绕低空经济、智能网联等未来产业，在立新湖周边开放了无人机配送、自动驾驶测试等多项场景应用。总覆盖面积约2平方公里。
                </div>
              </div>
              
              {/* 产业生态带动情况 */}
              <div className="bg-[#1049c4]/10 border border-[#00e5ff]/20 p-2.5 flex flex-col gap-1.5 rounded-sm hover:border-[#00e5ff]/50 transition-colors">
                <div className="text-[#00e5ff] text-xs font-bold flex items-center gap-1.5">
                  <div className="w-1 h-3 bg-[#00e5ff]"></div>
                  产业生态带动情况
                </div>
                <div className="text-gray-300 text-[11px] leading-relaxed pl-2.5">
                  集聚了丰翼科技等15家上下游企业，撬动社会投资约2.5亿元，初步形成以无人机制造与低空服务为主的微型产业集群。
                </div>
              </div>
              
              {/* 解决痛点问题 */}
              <div className="bg-[#1049c4]/10 border border-[#00e5ff]/20 p-2.5 flex flex-col gap-1.5 rounded-sm hover:border-[#00e5ff]/50 transition-colors">
                <div className="text-[#00e5ff] text-xs font-bold flex items-center gap-1.5">
                  <div className="w-1 h-3 bg-[#00e5ff]"></div>
                  解决痛点问题
                </div>
                <div className="text-gray-300 text-[11px] leading-relaxed pl-2.5">
                  解决了城市末端配送效率低、高峰拥堵问题；提供复杂城市环境下的自动驾驶算法验证场地。
                </div>
              </div>
              
              {/* 采用的新技术/新产品 */}
              <div className="bg-[#1049c4]/10 border border-[#00e5ff]/20 p-2.5 flex flex-col gap-1.5 rounded-sm hover:border-[#00e5ff]/50 transition-colors">
                <div className="text-[#00e5ff] text-xs font-bold flex items-center gap-1.5">
                  <div className="w-1 h-3 bg-[#00e5ff]"></div>
                  采用的新技术/新产品
                </div>
                <div className="text-gray-300 text-[11px] leading-relaxed pl-2.5">
                  使用了最新的eVTOL垂直起降飞行器、5G-A通感一体化网络基站及城市三维高精地图模型。
                </div>
              </div>

              {/* 已取得或预期成效 */}
              <div className="bg-[#1049c4]/10 border border-[#00e5ff]/20 p-2.5 flex flex-col gap-1.5 rounded-sm hover:border-[#00e5ff]/50 transition-colors">
                <div className="text-[#00e5ff] text-xs font-bold flex items-center gap-1.5">
                  <div className="w-1 h-3 bg-[#00e5ff]"></div>
                  已取得或预期成效
                </div>
                <div className="text-gray-300 text-[11px] leading-relaxed pl-2.5">
                  日均配送单量达300+，平均每单时间缩短40%。预计年底前将拓展至5个全新社区，实现低空航线闭环。
                </div>
              </div>
            </div>
          </TechBox>
        );
      case '规划模型':
        return (
          <TechBox key={label} title="规划模型" index={6}>
            <div className="flex flex-col gap-4">
              <div className="bg-[#1049c4]/10 border border-[#00e5ff]/30 p-4 flex flex-col items-center justify-center text-center rounded relative overflow-hidden group">
                <div className="absolute inset-0 bg-[#00e5ff]/5 group-hover:bg-[#00e5ff]/10 transition-colors"></div>
                <div className="w-12 h-12 rounded-full border border-[#00e5ff] flex items-center justify-center relative mb-3">
                  <div className="absolute inset-0 rounded-full border border-[#00e5ff]/50 animate-ping"></div>
                  <div className="w-6 h-6 bg-gradient-to-tr from-[#00e5ff] to-transparent opacity-80 animate-spin" style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }}></div>
                </div>
                <div className="text-[#00e5ff] font-bold tracking-widest text-sm relative z-10">BIM / CIM 模型载入中...</div>
                <div className="text-gray-400 text-[10px] mt-2 relative z-10 leading-relaxed max-w-[200px]">
                  正在与底层平台连接，即将渲染三维规划模型图层组。
                </div>
              </div>
            </div>
          </TechBox>
        );
      default:
        return (
          <TechBox key={label} title={label} index={99}>
            <div className="text-xs text-[#00e5ff]/50 font-mono">数据未接入</div>
          </TechBox>
        );
    }
  };

  const renderContent = () => {
    if (checkedItems.length === 0) {
      return (
        <div className="flex flex-col p-6 h-full text-center items-center justify-center text-blue-200/60 text-sm leading-relaxed">
          这里是右侧面板的内容区域。<br/>
          请跟随指引或点击左侧选项以加载数据。
        </div>
      );
    }

    const groupedItems = checkedItems.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {} as Record<string, CheckedItem[]>);

    const categories = Object.keys(groupedItems);

    return (
      <div className="flex flex-col h-full w-full relative">
        {/* Quick Navigation Anchor List */}
        {checkedItems.length > 1 && (
          <div className="flex flex-wrap gap-2 p-3 bg-gradient-to-b from-[#020b22] to-[#020b22]/95 border-b border-[#00e5ff]/30 z-30 shadow-[0_4px_15px_rgba(0,0,0,0.3)]">
            {checkedItems.map((item, idx) => (
              <button
                key={item.label}
                onClick={() => {
                  document.getElementById(`item-${item.label}`)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-[#1049c4]/20 border border-[#00e5ff]/30 rounded hover:bg-[#00e5ff]/20 transition-colors"
              >
                <span className="w-4 h-4 rounded-full bg-[#00e5ff]/20 text-[#00e5ff] text-[10px] flex items-center justify-center font-bold">
                  {idx + 1}
                </span>
                <span className="text-[11px] text-blue-100 font-medium whitespace-nowrap">{item.label}</span>
              </button>
            ))}
          </div>
        )}

        <div 
          className="flex-1 flex flex-col gap-6 overflow-y-auto tech-scrollbar p-5 pb-24 h-full scroll-smooth relative"
          id="right-panel-scroll"
        >
          {/* Connection Line */}
          <div className="absolute top-8 bottom-8 left-[20px] w-px bg-gradient-to-b from-[#00e5ff] via-[#1e40af] to-transparent"></div>

          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category} id={`cat-${category}`} className="relative pl-6">
              {/* Category Node */}
              <div className="absolute -left-1.5 top-3.5 w-3 h-3 rounded-full bg-[#00e5ff] border-2 border-[#020b22] z-10 shadow-[0_0_8px_rgba(0,229,255,0.8)]"></div>
              
              <div className="sticky top-0 bg-gradient-to-b from-[#020b22] to-[#020b22]/90 py-2 z-20 backdrop-blur-md mb-4 flex items-center">
                <div className="text-[#00e5ff] text-sm font-bold tracking-wider text-shadow-blue flex-1 border-b border-[#00e5ff]/30 pb-1">
                  {category === '规划行动' ? '石岩-百旺智造城' : category}
                </div>
                <div className="text-[#00e5ff]/30 text-[10px] font-mono border-b border-[#00e5ff]/30 pb-1 pr-2">DATA</div>
              </div>
              <div className="flex flex-col gap-4">
                {items.map((item, idx) => {
                  if (category === '会商项目') {
                    if (item.label === '会商项目概览') {
                      return (
                        <div id={`item-${item.label}`} key={item.label} className="scroll-mt-4">
                          <TechBox title="会商项目概览" index={idx + 1}>
                            <div className="text-xs text-[#00e5ff]/80 font-mono py-2 flex flex-col gap-3 px-2">
                              <div className="flex flex-col gap-2 mb-2">
                                <div className="flex flex-col gap-3">
                                  {/* Total Projects */}
                                  <div className="flex flex-col gap-2 w-full px-1 mb-2 animate-in fade-in duration-300">
                                    <div className="flex items-center justify-between py-3 px-4 rounded border cursor-pointer transition-colors bg-[#1049c4]/20 border-[#00e5ff]/30 hover:bg-[#1049c4]/40 hover:border-[#00e5ff]/60 shadow-[inset_0_0_15px_rgba(0,229,255,0.05)]">
                                      <div className="flex items-center gap-2">
                                        <div className="text-[14px] text-white font-bold tracking-wider">项目总数</div>
                                      </div>
                                      <div className="text-[20px] font-bold text-[#00e5ff] leading-none">
                                        61 <span className="text-[11px] text-[#00e5ff]/70 font-normal ml-0.5">项</span>
                                      </div>
                                    </div>
                                    
                                    {/* Business Overview Grid */}
                                    <div className="grid grid-cols-2 gap-2 w-full">
                                      {[
                                        { name: '产业遴选类', count: 12 },
                                        { name: '城市更新类', count: 15 },
                                        { name: '土地供应类', count: 14 },
                                        { name: '征拆整备类', count: 20 },
                                      ].map(type => (
                                        <div
                                          key={type.name}
                                          className="flex flex-col items-center justify-center py-2.5 rounded border cursor-pointer transition-colors bg-[#1049c4]/20 border-[#00e5ff]/20 hover:bg-[#1049c4]/40 hover:border-[#00e5ff]/50"
                                        >
                                          <div className="text-[16px] font-bold text-[#00e5ff] mb-0.5 leading-none">
                                            {type.count} <span className="text-[10px] text-gray-400 font-normal">项</span>
                                          </div>
                                          <div className="text-[11px] text-gray-300">{type.name}</div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TechBox>
                        </div>
                      );
                    }

                    return (
                      <div id={`item-${item.label}`} key={item.label} className="scroll-mt-4">
                        <TechBox title={item.label} index={idx + 1}>
                          <div className="w-full">
                            <TimeMachinePanel 
                              onClose={() => {}}
                              projectName={`${item.label}详情`}
                            />
                          </div>
                        </TechBox>
                      </div>
                    );
                  }
                  
                  return (
                    <div id={`item-${item.label}`} key={item.label} className="scroll-mt-4">
                      {renderItemContent(item.label)}
                    </div>
                  );
                })}              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div 
      className={`absolute top-0 right-0 h-full pointer-events-auto transition-transform duration-500 ease-in-out flex z-50 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="absolute top-1/2 left-0 -translate-x-full -translate-y-1/2 w-6 h-24 bg-[#020b22] border border-[#1e40af] border-r-0 rounded-l-md flex items-center justify-center cursor-pointer hover:bg-[#1049c4] transition-colors shadow-[-5px_0_15px_rgba(0,10,30,0.5)] z-40 backdrop-blur-sm"
      >
        {isOpen ? (
          <ChevronRight className="w-5 h-5 text-[#00e5ff]" />
        ) : (
          <ChevronLeft className="w-5 h-5 text-[#00e5ff]" />
        )}
      </button>

      {/* Panel Content */}
      <div className={`w-[380px] h-full bg-[#010916] border-l border-[#00e5ff]/30 flex flex-col shadow-[-10px_0_30px_rgba(0,229,255,0.05)] backdrop-blur-md transition-all duration-500 relative ${guideStep === 1 ? 'ring-2 ring-[#00e5ff] shadow-[-10px_0_30px_rgba(0,229,255,0.4)] relative z-50' : ''}`}>
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00e5ff] opacity-70"></div>
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#00e5ff] opacity-70"></div>
        
        {!checkedItems.some(i => i.category === '会商项目') && (
          <div className="flex items-center justify-between p-4 border-b border-[#00e5ff]/30 bg-gradient-to-r from-[#00e5ff]/5 to-transparent">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-4 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
              <span className="text-white font-bold text-lg tracking-widest text-shadow-blue uppercase">
                {selectedAreas.length > 0 ? `${selectedAreas[0]}${selectedAreas.length > 1 ? '等' : ''}概况` : '全区重点片区概况'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {checkedItems.length > 0 && onShowComparison && (
                <button 
                  onClick={onShowComparison}
                  className="flex items-center gap-2 px-2.5 py-1 bg-gradient-to-r from-[#00e5ff]/20 to-transparent border border-[#00e5ff]/50 rounded-sm hover:bg-[#00e5ff]/30 hover:border-[#00e5ff] transition-all text-[#00e5ff] group shadow-[0_0_10px_rgba(0,229,255,0.2)] cursor-pointer"
                  title="多片区对比"
                >
                  <Layers className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-bold tracking-widest">片区对比</span>
                </button>
              )}
            </div>
          </div>
        )}
        <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0">
          {renderContent()}
        </div>
      </div>

      {/* Project Details Modal - Simulated Map Popup */}
      {(selectedProject !== null || (checkedItems && checkedItems.some(i => i.category === '会商项目'))) && createPortal(
        <div className="fixed inset-0 z-[100] pointer-events-none">
          
          {selectedProject !== null && (
            <div className="absolute inset-0 pointer-events-auto" onClick={() => {
              setSelectedProject(null);
            }}></div>
          )}

          <div className="absolute left-[35%] top-[50%] -translate-x-1/2 -translate-y-1/2">
            
            <div className="relative">
              {checkedItems.some(i => i.category === '会商项目') ? (
                <>
                  {/* Simulated Map Points / Project Scopes */}
                  {checkedItems.filter(i => i.category === '会商项目').map((item, index) => {
                    const positions = [
                      { top: "-140px", left: "-220px", w: "w-40", h: "h-28", type: "rounded-md" },
                      { top: "80px", left: "140px", w: "w-48", h: "h-36", type: "rounded-[12px_30px_10px_20px]" },
                      { top: "-120px", left: "180px", w: "w-36", h: "h-36", type: "rounded-full" },
                      { top: "160px", left: "-160px", w: "w-32", h: "h-32", type: "rounded-lg" },
                    ];
                    const pos = positions[index % positions.length];
                    
                    return (
                      <div 
                        key={item.label}
                        className="absolute cursor-pointer group z-10 hover:z-20 transition-all pointer-events-auto"
                        style={{ top: pos.top, left: pos.left }}
                        onClick={(e) => { 
                          e.stopPropagation(); 
                          if (selectedConsultation === item.label) {
                            setSelectedConsultation(null);
                          } else {
                            setSelectedConsultation(item.label);
                            setIsOpen(true);
                            setTimeout(() => {
                              document.getElementById(`item-${item.label}`)?.scrollIntoView({ behavior: 'auto', block: 'nearest' });
                            }, 50);
                          }
                        }}
                      >
                         <div className={`${pos.w} ${pos.h} border-2 ${selectedConsultation === item.label ? 'border-yellow-400 bg-yellow-400/20 shadow-[0_0_30px_rgba(250,204,21,0.4)]' : 'border-[#00e5ff] bg-[#00e5ff]/20 shadow-[inset_0_0_15px_rgba(0,229,255,0.2)]'} ${pos.type} group-hover:bg-[#00e5ff]/40 group-hover:shadow-[0_0_25px_rgba(0,229,255,0.5)] transition-all flex items-center justify-center relative backdrop-blur-sm`}>
                            <div className={`absolute -inset-1 ${selectedConsultation === item.label ? 'bg-yellow-400/30' : 'bg-[#00e5ff]/30'} ${pos.type} animate-pulse opacity-0 group-hover:opacity-100`}></div>
                            <div className={`${selectedConsultation === item.label ? 'text-yellow-400 border-yellow-400/50' : 'text-[#00e5ff] border-[#00e5ff]/50 text-shadow-blue'} font-bold text-sm tracking-widest bg-[#020b22]/90 px-3 py-1.5 rounded border shadow-[0_4px_15px_rgba(0,0,0,0.6)] whitespace-nowrap group-hover:scale-110 transition-transform`}>
                              {item.label}项目点
                            </div>
                         </div>
                      </div>
                    );
                  })}
                </>
              ) : (
                <>
                  <div className="absolute -inset-4 bg-[#00e5ff]/30 rounded-full animate-ping"></div>
                  <div className="absolute -inset-2 bg-[#00e5ff]/40 rounded-full animate-pulse"></div>
                  <div className="w-4 h-4 bg-[#00e5ff] rounded-full shadow-[0_0_15px_#00e5ff] border-2 border-white relative z-10"></div>
                </>
              )}
              
              {/* The Popup */}
              {selectedProject !== null && (
              <div className="absolute left-full top-1/2 -translate-y-1/2 ml-6 w-[420px] pointer-events-auto animate-in slide-in-from-left-4 fade-in duration-300">
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#010a18] border-b border-l border-[#00e5ff]/40 transform rotate-45 z-0"></div>
                
                <div className="bg-[#010a18]/95 backdrop-blur-xl border border-[#00e5ff]/40 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.6),0_0_15px_rgba(0,229,255,0.1)] flex flex-col relative z-10 max-h-[75vh] overflow-hidden">
                  
                  <div className="flex items-center justify-between p-3 border-b border-[#00e5ff]/20 bg-gradient-to-r from-[#00e5ff]/10 to-transparent">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-sm bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
                      <h3 className="text-white font-bold text-[13px] tracking-wider">
                        {districtData.q4.projects[selectedProject].name}
                      </h3>
                      <span className="text-[#00e5ff]/70 text-[10px] border border-[#00e5ff]/30 px-1 rounded-sm ml-1">详情</span>
                    </div>
                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="p-1 hover:bg-[#00e5ff]/20 text-[#00e5ff]/70 hover:text-[#00e5ff] rounded transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-3 overflow-y-auto custom-scrollbar flex flex-col gap-3">
                    
                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] bg-[#1049c4]/5 p-2.5 rounded border border-[#00e5ff]/10">
                      <div className="flex">
                        <span className="text-[#00e5ff]/60 w-16">序号:</span>
                        <span className="text-white flex-1">{selectedProject + 1}</span>
                      </div>
                      <div className="flex">
                        <span className="text-[#00e5ff]/60 w-16">类型:</span>
                        <span className="text-white flex-1">{districtData.q4.projects[selectedProject].type}</span>
                      </div>
                      <div className="flex">
                        <span className="text-[#00e5ff]/60 w-16">占地面积:</span>
                        <span className="text-white flex-1">{districtData.q4.projects[selectedProject].area} ha</span>
                      </div>
                      <div className="flex">
                        <span className="text-[#00e5ff]/60 w-16">开工年限:</span>
                        <span className="text-white flex-1">{districtData.q4.projects[selectedProject].startYear}</span>
                      </div>
                      <div className="flex col-span-2">
                        <span className="text-[#00e5ff]/60 w-16">规模:</span>
                        <span className="text-white flex-1">{districtData.q4.projects[selectedProject].scale}</span>
                      </div>
                      <div className="flex col-span-2">
                        <span className="text-[#00e5ff]/60 w-16">责任部门:</span>
                        <span className="text-white flex-1">{districtData.q4.projects[selectedProject].department}</span>
                      </div>
                    </div>

                    {/* Progress and Issues */}
                    <div>
                      <div className="text-[10px] text-[#00e5ff] font-bold mb-1 pl-1 border-l-2 border-[#00e5ff]">
                        进展与存在问题
                      </div>
                      <div className="bg-[#02112e]/50 border border-[#1049c4]/30 p-2 rounded text-[11px] text-gray-300 leading-relaxed">
                        {districtData.q4.projects[selectedProject].progressAndIssues}
                      </div>
                    </div>

                    {/* Coordination */}
                    <div>
                      <div className="text-[10px] text-[#00e5ff] font-bold mb-1 pl-1 border-l-2 border-[#00e5ff]">
                        需协调事项
                      </div>
                      <div className="bg-[#02112e]/50 border border-[#1049c4]/30 p-2 rounded text-[11px] text-gray-300 leading-relaxed">
                        {districtData.q4.projects[selectedProject].coordination}
                      </div>
                    </div>

                    {/* Images */}
                    <div>
                      <div className="text-[10px] text-[#00e5ff] font-bold mb-1 pl-1 border-l-2 border-[#00e5ff]">
                        现状及规划选项
                      </div>
                      <div className="flex gap-3">
                        <button className="h-8 flex-1 bg-[#0a1e5c]/40 border border-gray-600/50 rounded flex items-center justify-center relative group hover:bg-[#0a1e5c]/60 transition-colors cursor-pointer">
                          <span className="text-gray-400 font-mono text-[11px] z-10 tracking-widest transition-transform">现状</span>
                        </button>
                        <button 
                          onClick={() => {
                            if (onToggleItem && !checkedItems.some(i => i.label === '规划模型')) {
                              onToggleItem('规划模型', '规划模型');
                            }
                          }}
                          className="h-8 flex-1 bg-[#1049c4]/30 border border-[#00e5ff]/50 rounded flex items-center justify-center overflow-hidden relative group hover:bg-[#1049c4]/50 transition-colors cursor-pointer shadow-[0_0_10px_rgba(0,229,255,0.15)]"
                        >
                          <span className="text-[#00e5ff] font-mono text-[11px] font-bold z-10 tracking-widest text-shadow-blue transition-transform">规划后</span>
                          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00e5ff] via-transparent to-transparent"></div>
                        </button>
                      </div>
                    </div>
                  </div>
                  
                </div>
              </div>
              )}
            </div>
          </div>
        </div>, document.body
      )}
    </div>
  );
}
