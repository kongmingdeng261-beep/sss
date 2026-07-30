import re
content = open('src/components/RightPanel.tsx').read()

old_block = """                  if (category === '会商项目') {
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
                  }"""

new_block = """                  if (category === '会商项目') {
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
                  }"""

content = content.replace(old_block, new_block)
open('src/components/RightPanel.tsx', 'w').write(content)
