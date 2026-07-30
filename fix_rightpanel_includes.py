import re

content = open('src/components/RightPanel.tsx').read()

old_str = "checkedItems.some(i => ['会商项目概览', '产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(i.label))"
new_str = "checkedItems.some(i => i.category === '会商项目')"
content = content.replace(old_str, new_str)

old_str2 = "checkedItems.filter(i => ['会商项目概览', '产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(i.label))"
new_str2 = "checkedItems.filter(i => i.category === '会商项目')"
content = content.replace(old_str2, new_str2)

open('src/components/RightPanel.tsx', 'w').write(content)
