import re

content = open('src/components/GlobalSearch.tsx').read()

old_action = "onSelectCategory('规划行动', '产业项目计划');"
new_action = "onSelectCategory('会商项目', '产业遴选类');"
content = content.replace(old_action, new_action)

open('src/components/GlobalSearch.tsx', 'w').write(content)
