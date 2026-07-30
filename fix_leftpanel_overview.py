import re

content = open('src/components/LeftPanel.tsx').read()

old_click = """                    onClick={() => {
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
                    }}"""
new_click = """                    onClick={() => {
                      toggleCat(node.menus_name);
                    }}"""
content = content.replace(old_click, new_click)

old_checked = """checked={checkedItems.some(i => i.category === node.menus_name && i.label === node.menus_name + '概览')}"""
new_checked = """checked={false}"""
content = content.replace(old_checked, new_checked)

open('src/components/LeftPanel.tsx', 'w').write(content)
