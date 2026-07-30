import re

content = open('src/components/RightPanel.tsx').read()

start_marker = "              <div className=\"flex flex-col gap-4\">\n"
end_marker = "              </div>\n            </div>\n          ))}"

start_idx = content.find(start_marker)
end_idx = content.find(end_marker)

old_block = content[start_idx:end_idx]

# We completely rewrite the `category === '会商项目'` part
new_block = """              <div className="flex flex-col gap-4">
                {items.map((item, idx) => {
                  if (category === '会商项目') {
                    return (
                      <div id={`item-${item.label}`} key={item.label} className="scroll-mt-4">
                        <TechBox title={item.label} index={idx + 1}>
                          <div className="w-full">
                            <TimeMachinePanel 
                              onClose={() => {}}
                              projectName={`${item.label}详情`}
                            />
                          </div>
                        </TechBox>
                      </div>
                    );
                  }
                  
                  return (
                    <div id={`item-${item.label}`} key={item.label} className="scroll-mt-4">
                      {renderItemContent(item.label)}
                    </div>
                  );
                })}"""

content = content.replace(old_block, new_block)
open('src/components/RightPanel.tsx', 'w').write(content)
