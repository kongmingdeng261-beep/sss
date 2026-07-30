import re

content = open('src/components/RightPanel.tsx').read()

# Replace the condition for the special block
old_block_start = "if (item.label === '审议项目') {"

new_block = """if (item.label === '会商项目概览') {
                    return (
                      <div id={`item-${item.label}`} key={item.label} className="scroll-mt-4">
                        <TechBox title="会商项目概览" index={idx + 1}>
                            <div className="text-xs text-[#00e5ff]/80 font-mono py-2 flex flex-col gap-3 px-2">
                              <div className="flex flex-col gap-2 mb-2">
                                <div className="text-[#00e5ff] font-bold text-[13px] mb-2 border-b border-[#00e5ff]/30 pb-1.5 flex items-center justify-between">
                                  <span>会商项目概览</span>
                                </div>
                                <div className="flex flex-col gap-3">
                                  {/* Timeline */}
                                  <div className="relative pt-3 pb-1 w-full px-2">
                                    <div className="absolute top-[17px] left-4 right-4 h-[1px] bg-[#00e5ff]/30 z-0"></div>
                                    <div className="flex justify-between relative z-10 w-full">
                                      {['全部', '2026', '2025', '2024', '2023'].map(year => (
                                        <div key={year} className="flex flex-col items-center gap-1.5 cursor-pointer group" onClick={() => setSelectedYear(year)}>
                                          <div className={`w-2.5 h-2.5 rounded-full border transition-all ${selectedYear === year ? 'bg-[#00e5ff] border-[#00e5ff] shadow-[0_0_8px_#00e5ff]' : 'bg-[#010916] border-[#00e5ff]/50 group-hover:border-[#00e5ff]'}`}></div>
                                          <div className={`text-sm font-bold font-sans transition-all pb-0.5 ${selectedYear === year ? 'text-[#00e5ff] border-b-2 border-[#00e5ff]' : 'text-white border-b-2 border-transparent group-hover:text-[#00e5ff]/70'}`}>{year}</div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                  
                                  {/* Total Projects */}
                                  <div className="flex flex-col gap-2 w-full px-1 mb-2 animate-in fade-in duration-300">
                                    <div
                                      className="flex items-center justify-between py-3 px-4 rounded border cursor-pointer transition-colors bg-[#1049c4]/20 border-[#00e5ff]/30 hover:bg-[#1049c4]/40 hover:border-[#00e5ff]/60 shadow-[inset_0_0_15px_rgba(0,229,255,0.05)]"
                                    >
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
                                          onClick={() => {
                                            if (onToggleItem && !checkedItems.some(i => i.label === type.name)) {
                                              onToggleItem('会商项目', type.name);
                                            }
                                            setTimeout(() => {
                                              document.getElementById(`item-${type.name}`)?.scrollIntoView({ behavior: 'smooth' });
                                            }, 50);
                                          }}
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
                  
                  if (['产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(item.label)) {
                    const currentType = item.label;
                    const typeCount = getCountsForType(currentType);
                    const pages = Math.ceil(typeCount / itemsPerPage);
                    
                    return (
                      <div id={`item-${item.label}`} key={item.label} className="scroll-mt-4">
                        <TechBox title={item.label} index={idx + 1}>
                          {selectedConsultation === item.label ? (
                            <div className="w-full">
                              <TimeMachinePanel 
                                onClose={() => setSelectedConsultation(null)}
                                projectName={`${item.label}详情`}
                              />
                            </div>
                          ) : (
                            <div className="text-xs text-[#00e5ff]/80 font-mono py-2 flex flex-col gap-3 px-2">
                              <div className="flex flex-col gap-2 mb-2">
                                <div className="text-[#00e5ff] font-bold text-[13px] mb-2 border-b border-[#00e5ff]/30 pb-1.5 flex items-center justify-between">
                                  <span>{item.label}</span>
                                </div>
                                <div className="flex flex-col flex-1 mx-1 mb-2 animate-in fade-in slide-in-from-right-4 duration-300 relative z-10">
                                  {/* Table Header / Back Button */}
                                  <div className="flex items-center justify-between bg-gradient-to-r from-[#1049c4]/60 to-[#1049c4]/30 border border-[#00e5ff]/40 p-2 rounded-t shadow-[inset_0_0_10px_rgba(0,229,255,0.2)]">
                                    <span className="text-white font-bold text-sm tracking-wider px-2 drop-shadow-md">
                                      {selectedYear !== '全部' ? `${selectedYear}年度` : ''}{currentType}
                                    </span>
                                    <button 
                                      onClick={() => onToggleItem?.('会商项目', item.label)} 
                                      className="text-[#00e5ff] hover:text-white transition-colors p-1 pr-2"
                                      title="关闭"
                                    >
                                      <X className="w-5 h-5" />
                                    </button>
                                  </div>
                                  
                                  {/* Table */}
                                  <div className="border-x border-b border-[#00e5ff]/30 rounded-b overflow-hidden bg-[#05103a]/80 flex flex-col shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
                                    <div className="flex text-[#00e5ff] text-[11px] font-bold bg-[#1049c4]/40 border-b border-[#00e5ff]/30">
                                      <div className="w-[50px] p-2 border-r border-[#00e5ff]/20 text-center tracking-wider">序号</div>
                                      <div className="flex-1 p-2 text-center tracking-wider">项目名称</div>
                                    </div>
                                    
                                    <div className="flex flex-col">
                                      {Array.from({ length: Math.min(itemsPerPage, typeCount - (currentPage - 1) * itemsPerPage) }).map((_, idx) => {
                                        const i = (currentPage - 1) * itemsPerPage + idx + 1;
                                        const isEven = idx % 2 === 0;
                                        return (
                                          <div 
                                            key={i} 
                                            className={`flex text-xs border-b border-[#00e5ff]/10 hover:bg-[#00e5ff]/20 cursor-pointer transition-colors ${isEven ? 'bg-transparent' : 'bg-[#1049c4]/15'}`} 
                                            onClick={() => setSelectedConsultation(item.label)}
                                          >
                                            <div className="w-[50px] p-2.5 border-r border-[#00e5ff]/10 text-center text-gray-300 font-mono">{i}</div>
                                            <div className="flex-1 p-2.5 truncate text-gray-200 pl-4" title="项目详情">
                                              {selectedYear === '2026' && i === 1 ? '流塘小学改扩建工程项目' : `${selectedYear === '全部' ? '某' : selectedYear}年度${currentType}项目${i}`}
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                    
                                    {/* Pagination Controls */}
                                    <div className="flex items-center justify-between p-2.5 bg-[#05103a] border-t border-[#00e5ff]/30 text-[11px] text-gray-300">
                                      <div className="flex items-center gap-1 font-medium">
                                        共 {typeCount} 条
                                      </div>
                                      <div className="flex items-center gap-1.5">
                                        <button 
                                          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                          disabled={currentPage === 1}
                                          className="w-6 h-6 flex items-center justify-center rounded border border-[#00e5ff]/30 hover:bg-[#00e5ff]/20 hover:text-white hover:border-[#00e5ff] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:border-[#00e5ff]/30 transition-colors cursor-pointer"
                                        >
                                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                                        </button>
                                        <div className="flex gap-1">
                                          <div className="w-6 h-6 flex items-center justify-center rounded bg-[#00e5ff] text-[#05103a] font-bold">
                                            {currentPage}
                                          </div>
                                          {pages > 1 && (
                                            <div className="w-6 h-6 flex items-center justify-center rounded border border-[#00e5ff]/30 text-[#00e5ff]">
                                              {pages}
                                            </div>
                                          )}
                                        </div>
                                        <button 
                                          onClick={() => setCurrentPage(p => Math.min(pages, p + 1))}
                                          disabled={currentPage === pages}
                                          className="w-6 h-6 flex items-center justify-center rounded border border-[#00e5ff]/30 hover:bg-[#00e5ff]/20 hover:text-white hover:border-[#00e5ff] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:border-[#00e5ff]/30 transition-colors cursor-pointer"
                                        >
                                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </TechBox>
                      </div>
                    );
                  }"""

start = content.find("if (item.label === '审议项目') {")
end = content.find("return (", start + 10)
end = content.find("return (", end + 10)

# actually let's use a robust replacement strategy
block_to_replace = content[start:content.find("return (", content.find("return (", start + 10) + 10)]

# the block goes until `return (` after `}                  return (`
# Let's find exactly the block to replace
part1 = content[:start]
# find the next `return (` after the if block
next_return_idx = content.find("return (", content.find("</TechBox>", start))
part2 = content[next_return_idx:]

with open('src/components/RightPanel.tsx', 'w') as f:
    f.write(part1 + new_block + "\n                  " + part2)

