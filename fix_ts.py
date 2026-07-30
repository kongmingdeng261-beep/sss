import re

content = open('src/components/LeftPanel.tsx').read()

# Fix duplicate attribute
content = content.replace(
    '<ChevronUp className="w-3.5 h-3.5 text-[#00e5ff]/60" className="rotate-90" />',
    '<ChevronUp className="w-3.5 h-3.5 text-[#00e5ff]/60 rotate-90" />'
)

# Fix type issue for treeKz and treeAll
content = content.replace("const treeKz = [", "const treeKz: any[] = [")
content = content.replace("const treeAll = [", "const treeAll: any[] = [")

open('src/components/LeftPanel.tsx', 'w').write(content)

