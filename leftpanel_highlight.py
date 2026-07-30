import re

content = open('src/components/LeftPanel.tsx').read()

# Update CategoryHeader signature and rendering
content = content.replace("const CategoryHeader = ({ title, index, expanded, checked, onClick }: { title: string, index: number, expanded: boolean, checked?: boolean, onClick: () => void }) => {",
                          "const CategoryHeader = ({ title, index, expanded, checked, onClick, highlightText = '' }: { title: string, index: number, expanded: boolean, checked?: boolean, onClick: () => void, highlightText?: string }) => {")

cat_render_old = """        <span className={`text-[14px] tracking-widest transition-colors ${checked ? "text-white font-bold drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]" : "text-[#00e5ff] font-bold group-hover:text-white"}`}>
          {prefix}{title}
        </span>"""

cat_render_new = """        <span className={`text-[14px] tracking-widest transition-colors ${checked ? "text-white font-bold drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]" : "text-[#00e5ff] font-bold group-hover:text-white"}`}>
          {prefix}
          {highlightText && title.toLowerCase().includes(highlightText.toLowerCase()) ? (
            <>
              {title.split(new RegExp(`(${highlightText})`, 'gi')).map((part, i) => 
                part.toLowerCase() === highlightText.toLowerCase() ? (
                  <span key={i} className="bg-[#00e5ff] text-[#020b22] px-0.5 rounded-sm">{part}</span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </>
          ) : (
            title
          )}
        </span>"""
content = content.replace(cat_render_old, cat_render_new)

# Update ResourceItem signature and rendering
content = content.replace("const ResourceItem: React.FC<{ label: string, index: number, dim?: boolean, checked?: boolean, onToggle: () => void }> = ({ label, index, dim = false, checked = false, onToggle }) => {",
                          "const ResourceItem: React.FC<{ label: string, index: number, dim?: boolean, checked?: boolean, onToggle: () => void, highlightText?: string }> = ({ label, index, dim = false, checked = false, onToggle, highlightText = '' }) => {")

res_render_old = """      <span className={`text-[13px] tracking-wide flex-1 transition-colors ${checked ? 'text-white font-bold text-shadow-blue' : 'text-[#00e5ff]/80 hover:text-white'}`}>
        {index + 1}. {label}
      </span>"""

res_render_new = """      <span className={`text-[13px] tracking-wide flex-1 transition-colors ${checked ? 'text-white font-bold text-shadow-blue' : 'text-[#00e5ff]/80 hover:text-white'}`}>
        {index + 1}.{' '}
        {highlightText && label.toLowerCase().includes(highlightText.toLowerCase()) ? (
            <>
              {label.split(new RegExp(`(${highlightText})`, 'gi')).map((part, i) => 
                part.toLowerCase() === highlightText.toLowerCase() ? (
                  <span key={i} className="bg-[#00e5ff] text-[#020b22] px-0.5 rounded-sm">{part}</span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </>
          ) : (
            label
          )}
      </span>"""
content = content.replace(res_render_old, res_render_new)

# Update the render calls inside the map
cat_call_old = """                  <CategoryHeader 
                    title={node.menus_name} 
                    index={index}
                    expanded={!!expandedCats[node.menus_name]}
                    checked={checkedItems.some(i => i.category === node.menus_name && i.label === node.menus_name + '概览')}
                    onClick={() => {"""
cat_call_new = """                  <CategoryHeader 
                    title={node.menus_name} 
                    index={index}
                    expanded={!!expandedCats[node.menus_name]}
                    checked={checkedItems.some(i => i.category === node.menus_name && i.label === node.menus_name + '概览')}
                    highlightText={searchQuery}
                    onClick={() => {"""
content = content.replace(cat_call_old, cat_call_new)

res_call_old = """                        <ResourceItem 
                          key={child.children_name} 
                          label={child.children_name} 
                          index={childIdx}
                          dim={child.is_enabled === 0}
                          checked={checkedItems.some(i => i.label === child.children_name && i.category === node.menus_name)}
                          onToggle={() => onToggleItem(node.menus_name, child.children_name)}
                        />"""
res_call_new = """                        <ResourceItem 
                          key={child.children_name} 
                          label={child.children_name} 
                          index={childIdx}
                          dim={child.is_enabled === 0}
                          checked={checkedItems.some(i => i.label === child.children_name && i.category === node.menus_name)}
                          onToggle={() => onToggleItem(node.menus_name, child.children_name)}
                          highlightText={searchQuery}
                        />"""
content = content.replace(res_call_old, res_call_new)

open('src/components/LeftPanel.tsx', 'w').write(content)

