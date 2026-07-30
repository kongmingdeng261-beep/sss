import re

content = open('src/components/RightPanel.tsx').read()
extract = open('extract.txt').read()

# We need to find exactly the part to replace.
# The original starts with `                {items.map((item, idx) => {`
# and ends with `                })}`

start_sig = "                {items.map((item, idx) => {"
end_sig = """                    <div id={`item-${item.label}`} key={item.label} className="scroll-mt-4">
                      {renderItemContent(item.label)}
                    </div>
                  );
                })}"""

start_idx = content.find(start_sig)
end_idx = content.find(end_sig) + len(end_sig)

original_block = content[start_idx:end_idx]

# Split extract into overview_block and detail_block
# 1. Overview block
ov_start = extract.find("                  if (item.label === '会商项目概览') {")
ov_end = extract.find("                    );\n                  }\n                  \n                  if (['产业遴选类',")

overview_code = extract[ov_start:ov_end]
overview_code = overview_code.replace("                  if (item.label === '会商项目概览') {\n", "")
overview_code = overview_code.replace("idx + 1", "1")

# 2. Detail block
dt_start = extract.find("                  if (['产业遴选类',")
dt_end = extract.find("                    );\n                  }\n                  return (")

detail_code = extract[dt_start:dt_end]
detail_code = re.sub(r"                  if \(\['产业遴选类', '城市更新类', '土地供应类', '征拆整备类'\]\.includes\(item\.label\)\) \{\n                    const currentType = item\.label;\n                    const typeCount = getCountsForType\(currentType\);\n                    const pages = Math\.ceil\(typeCount / itemsPerPage\);\n                    \n                    return \(\n",
                     "                    const currentType = item.label;\n                    const typeCount = getCountsForType(currentType);\n                    const pages = Math.ceil(typeCount / itemsPerPage);\n                    return (\n", detail_code)
detail_code = detail_code.replace("idx + 1", "1")


new_block = """                {category === '会商项目' ? (() => {
                  const subTypeItem = items.find(i => ['产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(i.label));
                  if (subTypeItem) {
                    const item = subTypeItem;
""" + detail_code + """                    );
                  } else if (items.some(i => i.label === '会商项目概览')) {
                    const item = { label: '会商项目概览' };
""" + overview_code + """                    );
                  }
                  return null;
                })() : items.map((item, idx) => {
                  return (
                    <div id={`item-${item.label}`} key={item.label} className="scroll-mt-4">
                      {renderItemContent(item.label)}
                    </div>
                  );
                })}"""

with open('src/components/RightPanel.tsx', 'w') as f:
    f.write(content[:start_idx] + new_block + content[end_idx:])

