import re

content = open('src/components/GlobalSearch.tsx').read()

old_cat = "{ title: '规划行动', child: '产业项目计划' }"
new_cat = "{ title: '会商项目', child: '产业遴选类' }"
content = content.replace(old_cat, new_cat)

open('src/components/GlobalSearch.tsx', 'w').write(content)
