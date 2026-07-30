import re
content = open('src/components/LeftPanel.tsx').read()

old_cat = "const CategoryHeader = ({ title, index, expanded, onClick }: { title: string, index: number, expanded: boolean, onClick: () => void }) => {"
new_cat = "const CategoryHeader = ({ title, index, expanded, checked, onClick }: { title: string, index: number, expanded: boolean, checked?: boolean, onClick: () => void }) => {"
content = content.replace(old_cat, new_cat)

old_span = '<span className="text-[#00e5ff] font-bold text-[14px] tracking-widest group-hover:text-white transition-colors">'
new_span = '<span className={`text-[14px] tracking-widest transition-colors ${checked ? "text-white font-bold drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]" : "text-[#00e5ff] font-bold group-hover:text-white"}`}>'
content = content.replace(old_span, new_span)

old_header_usage = """                  <CategoryHeader 
                    title={node.menus_name} 
                    index={index}
                    expanded={!!expandedCats[node.menus_name]} 
                    onClick={() => toggleCat(node.menus_name)} 
                  />"""

new_header_usage = """                  <CategoryHeader 
                    title={node.menus_name} 
                    index={index}
                    expanded={!!expandedCats[node.menus_name]}
                    checked={checkedItems.some(i => i.category === node.menus_name && i.label === node.menus_name + '概览')}
                    onClick={() => {
                      const isExpanded = !!expandedCats[node.menus_name];
                      toggleCat(node.menus_name);
                      if (node.menus_name === '会商项目') {
                        const isChecked = checkedItems.some(i => i.category === '会商项目' && i.label === '会商项目概览');
                        if (!isExpanded && !isChecked) {
                          onToggleItem('会商项目', '会商项目概览');
                        } else if (isExpanded && isChecked) {
                          onToggleItem('会商项目', '会商项目概览');
                        }
                      }
                    }} 
                  />"""
content = content.replace(old_header_usage, new_header_usage)
open('src/components/LeftPanel.tsx', 'w').write(content)
