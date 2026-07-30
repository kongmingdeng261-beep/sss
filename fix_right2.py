import re

content = open('src/components/RightPanel.tsx').read()

old_block = """                              <div className="flex flex-col gap-2 mb-2">
                                <div className="text-[#00e5ff] font-bold text-[13px] mb-2 border-b border-[#00e5ff]/30 pb-1.5 flex items-center justify-between">
                                  <span>{item.label}</span>
                                </div>"""

new_block = """                              <div className="flex flex-col gap-2 mb-2">"""

content = content.replace(old_block, new_block)

open('src/components/RightPanel.tsx', 'w').write(content)
