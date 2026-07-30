import re

content = open('src/components/RightPanel.tsx').read()

old_portal_cond = "{(selectedProject !== null || (checkedItems && checkedItems.some(i => i.label === '审议项目'))) && createPortal("
new_portal_cond = "{(selectedProject !== null || (checkedItems && checkedItems.some(i => ['会商项目概览', '产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(i.label)))) && createPortal("
content = content.replace(old_portal_cond, new_portal_cond)

old_portal_check1 = "{checkedItems.some(i => i.label === '审议项目') ? ("
new_portal_check1 = "{checkedItems.some(i => ['会商项目概览', '产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(i.label)) ? ("
content = content.replace(old_portal_check1, new_portal_check1)

old_portal_filter = "{checkedItems.filter(i => i.label === '审议项目').map((item, index) => {"
new_portal_filter = "{checkedItems.filter(i => ['会商项目概览', '产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(i.label)).map((item, index) => {"
content = content.replace(old_portal_filter, new_portal_filter)

old_portal_label = "审议7项用地方案"
new_portal_label = "{item.label}项目点"
content = content.replace(old_portal_label, new_portal_label)

open('src/components/RightPanel.tsx', 'w').write(content)
