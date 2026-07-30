import React, { useState, useRef, useEffect } from 'react';
import { X, Settings, Maximize2, Plus, Clock, Send, ChevronDown, Sparkles, Network, Wrench, MessageSquare, FileText, ArrowRight } from 'lucide-react';
import { AI_ANCHOR_QUESTIONS, AIQuestion } from '../types';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: React.ReactNode;
}

const AIWorkflowVisual = ({ tag, isComplete = false }: { tag: string | null, isComplete?: boolean }) => {
  const [currentStep, setCurrentStep] = useState(isComplete ? 6 : 0);
  const [isExpanded, setIsExpanded] = useState(!isComplete);

  useEffect(() => {
    if (isComplete) return;
    const timer = setInterval(() => {
      setCurrentStep(prev => prev < 6 ? prev + 1 : prev);
    }, 500);
    return () => clearInterval(timer);
  }, [isComplete]);

  const getSteps = () => {
    if (tag === '多轮对话1') {
      return [
        { name: "权限与角色配置", desc: "身份验证：区领导级别权限", time: "0.05s" },
        { name: "上下文意图与实体解析", desc: "当前历史：无；提取实体：石岩片区", time: "0.01s" },
        { name: "业务知识增强检索", desc: "加载资源：《宝安区国土空间分区规划（2021-2035年）》", time: "0.12s" },
        { name: "API与工具调用决策", desc: "调用接口：query_spatial_plan_api；参数：石岩片区战略定位", time: "0.45s" },
        { name: "GIS图层数据调度", desc: "图层检索：加载【宝安区规划定位】专题视图图层", time: "0.85s" },
        { name: "输出规则校验与封装", desc: "应用模板：空间格局分析报告（要求包含核心定位与参考文献）", time: "0.15s" }
      ];
    }
    
    if (tag === '多轮对话2') {
      return [
        { name: "权限与角色配置", desc: "身份验证：区领导级别权限", time: "0.05s" },
        { name: "上下文意图与实体解析", desc: "指代消解：“它”=石岩片区；分析意图：查询重点企业", time: "0.08s" },
        { name: "业务知识增强检索", desc: "加载资源：《宝安区重点产业分布名录》", time: "0.15s" },
        { name: "API与工具调用决策", desc: "调用接口：query_enterprise_kg_api；参数：高新/专精特新企业", time: "0.65s" },
        { name: "GIS图层数据调度", desc: "图层检索：加载【石岩-百旺智造城】重点企业分布图层", time: "1.25s" },
        { name: "输出规则校验与封装", desc: "应用模板：产业资源推荐模板（要求包含列表及地图联动）", time: "0.25s" }
      ];
    }
    
    return [
      { name: "权限与角色配置", desc: "账号身份识别与权限校验", time: "0.05s" },
      { name: "上下文意图与实体解析", desc: "多轮对话指代消解与意图判定", time: "0.08s" },
      { name: "业务知识增强检索", desc: "专属领域知识库挂载与RAG检索", time: "0.15s" },
      { name: "API与工具调用决策", desc: "工具链选择策略与参数生成", time: "0.65s" },
      { name: "GIS图层数据调度", desc: "空间数据检索与系统交互执行", time: "1.25s" },
      { name: "输出规则校验与封装", desc: "内容风控校验与UI渲染输出模板", time: "0.25s" }
    ];
  };

  const steps = getSteps();

  return (
    <div className="flex flex-col gap-2 mt-2 w-full bg-[#1a2b4c]/60 rounded-lg p-3 border border-white/5 shadow-inner">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-bold text-white tracking-wider">已完成智能体调用</span>
        <button onClick={() => setIsExpanded(!isExpanded)} className="text-gray-400 hover:text-white transition-colors cursor-pointer">
          {isExpanded ? (
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="flex flex-col gap-1.5 relative">
          <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/5 rounded-full overflow-hidden">
             <div className="w-full h-1/2 bg-[#5ab0ff]/80 rounded-full"></div>
          </div>

          {steps.map((step, idx) => {
            const isCompleteStep = currentStep > idx;
            const isActive = currentStep === idx;
            return (
              <div key={idx} className={`flex items-center justify-between p-2.5 rounded bg-[#233659]/80 hover:bg-[#2a4066] cursor-pointer border border-white/5 mr-2 transition-all duration-300 ${isCompleteStep || isActive || isComplete ? 'opacity-100' : 'opacity-0 translate-y-2'}`}>
                <div className="flex items-center gap-2">
                  {idx !== 0 && (
                    <div className={`flex-shrink-0 w-3.5 h-3.5 rounded-full flex items-center justify-center transition-colors ${isCompleteStep || isComplete ? 'bg-[#ff7a45]' : 'bg-gray-500/30'}`}>
                      {(isCompleteStep || isComplete) && <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>}
                    </div>
                  )}
                  {idx === 0 && (
                    <div className={`flex-shrink-0 w-3.5 h-3.5 rounded-full flex items-center justify-center transition-colors ${isCompleteStep || isComplete ? 'bg-[#ff7a45]' : 'bg-transparent'}`}>
                      {(isCompleteStep || isComplete) && <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>}
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className={`text-[11px] font-bold ${isCompleteStep || isActive || isComplete ? 'text-gray-200' : 'text-gray-500'}`}>{step.name}</span>
                    <span className={`text-[9px] ${isCompleteStep || isActive || isComplete ? 'text-gray-400' : 'text-gray-600'}`}>{step.desc}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-gray-400">
                  {step.time && <span className="text-[10px] text-gray-300 tracking-wider font-mono">{step.time}</span>}
                  <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default function AIAssistantPanel({ 
  isOpen, 
  onClose, 
  currentTab,
  onQuestionClick
}: { 
  isOpen: boolean; 
  onClose: () => void;
  currentTab: 'global' | 'district';
  onQuestionClick?: (tag: string) => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typingTag, setTypingTag] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Dragging state
  const [position, setPosition] = useState({ x: -20, y: -96 }); // Default position: right-5 bottom-24
  const [isDragging, setIsDragging] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const panelRef = useRef<HTMLDivElement>(null);

  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const deltaX = e.clientX - dragStartPos.current.x;
      const deltaY = e.clientY - dragStartPos.current.y;
      
      setPosition(prev => ({
        x: prev.x + deltaX,
        y: prev.y + deltaY
      }));
      
      dragStartPos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  if (!isOpen) return null;

  const categories = AI_ANCHOR_QUESTIONS[currentTab] || [];

  const handleLocalQuestionClick = (q: AIQuestion) => {
    // Add user message
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: q.text }]);
    setIsTyping(true);
    setTypingTag(q.tag);
    
    // Simulate thinking and then respond
    setTimeout(() => {
      let aiContent: React.ReactNode = "";
      if (q.tag === '格局分析' || q.tag === '多轮对话1') {
        aiContent = (
          <div className="flex flex-col gap-2">
            <AIWorkflowVisual tag={q.tag} isComplete={true} />
            <div className="leading-relaxed">
              已为您调取【石岩片区规划定位】专题视图。<br/><br/>
              中央地图已联动呈现全区空间格局与规划基底；右侧看板已同步提炼核心规划模块与关键指标支撑。<a href="#ref-1" className="text-[#00e5ff] text-[10px] align-super ml-0.5 hover:text-white transition-colors cursor-pointer">[1]</a><br/><br/>
              便于您全盘审阅石岩片区战略定位与发展脉络。
            </div>
            <div className="mt-2 pt-2 border-t border-[#2d60ff]/30 text-[11px] flex flex-col gap-1.5">
              <span className="text-gray-400 font-bold mb-0.5">参考文献：</span>
              <div className="flex flex-col gap-1.5 text-gray-400">
                <div id="ref-1" className="flex items-start gap-1.5">
                  <span className="text-[#00e5ff] mt-0.5">[1]</span>
                  <span className="hover:text-gray-200 transition-colors">《深圳市国土空间总体规划（2021—2035年）》</span>
                </div>
              </div>
            </div>
          </div>
        );
      } else if (q.tag === '产业分析' || q.tag === '多轮对话2') {
        aiContent = (
          <div className="flex flex-col gap-2">
            <AIWorkflowVisual tag={q.tag} isComplete={true} />
            <div>
              结合上下文，已为您打开【石岩片区】重点企业分布图层。<br/><br/>
              该片区聚集了大量国家高新技术企业和专精特新企业，主导产业以智能终端、高端装备制造为主。<br/><br/>
              近期，随着多个重点产业园区的落地，该片区产业集聚效应进一步增强，吸引了众多上下游企业入驻。<br/><br/>
              请在右侧看板查看详细企业名录与相关产业指标。
            </div>
            <div className="mt-2 pt-2 border-t border-[#2d60ff]/30 text-xs flex items-center gap-1.5 flex-wrap">
              <span className="text-gray-400">数据来源：</span>
              <a href="#" className="text-[#00e5ff] hover:text-white transition-colors underline underline-offset-2 flex items-center gap-1 group">
                宝安区亲清政企平台
              </a>
            </div>
          </div>
        );
      } else {
        aiContent = (
          <div className="flex flex-col gap-2">
            <AIWorkflowVisual tag={q.tag} isComplete={true} />
            <div>正在为您加载【{q.tag}】相关的数据与图表，请稍候查看地图及右侧面板更新...</div>
          </div>
        );
      }
      
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: aiContent }]);
      setIsTyping(false);
      setTypingTag(null);
      
      if (onQuestionClick) {
        onQuestionClick(q.tag);
      }
    }, 3000); // Increased timeout to show workflow
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    let tag = '自定义问题';
    if (inputValue.includes('规划定位')) {
      tag = '多轮对话1';
    } else if (inputValue.includes('企业')) {
      tag = '多轮对话2';
    } else if (inputValue.includes('格局分析')) {
      tag = '格局分析';
    } else if (inputValue.includes('产业分析')) {
      tag = '产业分析';
    }
    
    handleLocalQuestionClick({ tag, text: inputValue });
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <div 
      ref={panelRef}
      className="fixed w-[360px] h-[600px] max-h-[75vh] bg-[#0c1830]/85 border border-[#1049c4]/30 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200"
      style={{
        right: '0', 
        bottom: '0',
        transform: `translate(${position.x}px, ${position.y}px)`
      }}
    >
      {/* Header */}
      <div 
        className="p-4 flex justify-between items-center border-b border-white/5 cursor-move"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2">
          <div className="w-1 h-4 bg-white rounded-sm"></div>
          <span className="text-white font-bold text-base tracking-wider pointer-events-none">小宝助手</span>
        </div>
        <div className="flex items-center gap-3 text-gray-400" onMouseDown={e => e.stopPropagation()}>
          <button className="hover:text-white transition-colors cursor-pointer group relative">
            {/* Colorful orb simulation using gradient text/bg */}
            <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-purple-500 via-cyan-400 to-blue-500 flex items-center justify-center shadow-[0_0_8px_rgba(0,229,255,0.5)] group-hover:scale-110 transition-transform">
              <Sparkles className="w-2.5 h-2.5 text-white" />
            </div>
          </button>
          {messages.length > 0 && (
            <button onClick={handleClearChat} className="text-xs hover:text-[#00e5ff] transition-colors cursor-pointer" title="清空对话">
              新对话
            </button>
          )}
          <button className="hover:text-white transition-colors cursor-pointer">
            <Settings className="w-4 h-4" />
          </button>
          <button className="hover:text-white transition-colors cursor-pointer">
            <Maximize2 className="w-4 h-4" />
          </button>
          <button onClick={onClose} className="hover:text-white transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto tech-scrollbar p-4 flex flex-col gap-4">
        {messages.length === 0 ? (
          /* Presets */
          categories.map((cat, idx) => (
            <div key={idx} className="border border-[#2a4d9c]/40 rounded-lg p-3 bg-gradient-to-b from-[#102b5e]/30 to-transparent">
              <div className="text-white text-[13px] font-bold mb-3">{cat.title}</div>
              <div className="flex flex-col gap-2.5">
                {cat.questions.map((q, qIdx) => (
                  <div 
                    key={qIdx} 
                    className="flex items-start group cursor-pointer"
                    onClick={() => handleLocalQuestionClick(q)}
                  >
                    <span className="bg-[#0f4b66]/60 border border-[#00e5ff]/20 text-[#00e5ff] text-[10px] px-1.5 py-0.5 rounded flex-shrink-0 mr-2 whitespace-nowrap mt-0.5">
                      {q.tag}
                    </span>
                    <span className="text-gray-300 text-xs leading-relaxed group-hover:text-white transition-colors">
                      {q.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          /* Chat View */
          <div className="flex flex-col gap-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-lg p-3 text-[13px] leading-relaxed whitespace-pre-wrap ${msg.role === 'user' ? 'bg-[#1049c4] text-white rounded-br-sm' : 'bg-[#1a2f5e] border border-[#2d60ff]/30 text-gray-200 rounded-bl-sm'}`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex flex-col justify-start max-w-full">
                <div className="max-w-[100%] rounded-lg p-3 bg-[#1a2f5e] border border-[#2d60ff]/30 text-gray-200 rounded-bl-sm flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 h-4">
                    <div className="w-1.5 h-1.5 bg-[#00e5ff] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-[#00e5ff] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-[#00e5ff] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                  <AIWorkflowVisual tag={typingTag} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        )}
      </div>
      
      {/* Input Area */}
      <div className="p-3">
        <div className="bg-[#19253d]/90 border border-white/5 rounded-lg p-2.5 flex flex-col">
          <textarea 
            placeholder="快来输入你想问的问题吧~" 
            className="w-full bg-transparent border-none text-xs text-white placeholder-gray-400 outline-none resize-none h-[40px] tech-scrollbar"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          
          <div className="h-px bg-white/5 my-2 w-full"></div>
          
          <div className="flex justify-between items-center mt-1">
            <div className="flex items-center gap-2">
              {/* Dropdown */}
              <button className="flex items-center gap-1 bg-[#233a60]/80 hover:bg-[#233a60] border border-[#304e82] px-2 py-1 rounded text-[11px] text-white cursor-pointer transition-colors">
                哪吒
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>
              
              {/* Tool Buttons */}
              <button className="border border-white/10 hover:border-white/30 hover:bg-white/5 rounded p-1 text-gray-400 hover:text-white transition-colors cursor-pointer">
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button className="border border-white/10 hover:border-white/30 hover:bg-white/5 rounded p-1 text-gray-400 hover:text-white transition-colors cursor-pointer">
                <Clock className="w-3.5 h-3.5" />
              </button>
            </div>
            
            {/* Send Button */}
            <button 
              className="text-white hover:text-[#00e5ff] transition-colors cursor-pointer transform -rotate-45 p-1"
              onClick={handleSendMessage}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
