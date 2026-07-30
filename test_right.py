import re
content = open('src/components/RightPanel.tsx').read()
start = content.find("              <div className=\"flex flex-col gap-4\">")
end = content.find("            </div>\n          ))}", start)
print(content[start:end])
