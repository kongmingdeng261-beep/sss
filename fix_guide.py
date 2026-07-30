import re
content = open('src/App.tsx').read()
content = content.replace("会商项目概览页交互", "会商项目交互")
open('src/App.tsx', 'w').write(content)
