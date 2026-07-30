import re
content = open('src/components/RightPanel.tsx').read()
start = content.find("if (item.label === '审议项目') {")
end = content.find("return (", start + 10)
end = content.find("return (", end + 10)
print(content[start:start+4000]) # output a large chunk to see
