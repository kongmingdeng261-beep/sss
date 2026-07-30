import re

content = open('src/components/LeftPanel.tsx').read()

# Let's add SubCategoryNode component after ResourceItem
sub_cat_comp = """
const SubCategoryNode: React.FC<{ 
  node: any, 
  index: number, 
  categoryName: string,
  expandedCats: Record<string, boolean>, 
  toggleCat: (cat: string) => void,
  checkedItems: { category: string; label: string }[],
  onToggleItem: (cat: string, label: string) => void,
  searchQuery: string
}> = ({ node, index, categoryName, expandedCats, toggleCat, checkedItems, onToggleItem, searchQuery }) => {
  if (node.children && node.children.length > 0) {
    const isExpanded = !!expandedCats[`${categoryName}-${node.children_name}`];
    return (
      <div className="flex flex-col">
        <div 
          className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-[#00e5ff]/10 transition-colors border-l-[3px] border-transparent"
          onClick={() => toggleCat(`${categoryName}-${node.children_name}`)}
        >
          <div className="w-4 h-4 flex items-center justify-center">
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-[#00e5ff]" /> : <ChevronUp className="w-3.5 h-3.5 text-[#00e5ff]/60" className="rotate-90" />}
          </div>
          <span className="text-[13px] tracking-wide text-[#00e5ff] font-bold">
            {index + 1}.{' '}
            {searchQuery && node.children_name.toLowerCase().includes(searchQuery.toLowerCase()) ? (
              <>
                {node.children_name.split(new RegExp(`(${searchQuery})`, 'gi')).map((part: string, i: number) => 
                  part.toLowerCase() === searchQuery.toLowerCase() ? (
                    <span key={i} className="bg-[#00e5ff] text-[#020b22] px-0.5 rounded-sm">{part}</span>
                  ) : (
                    <span key={i}>{part}</span>
                  )
                )}
              </>
            ) : (
              node.children_name
            )}
          </span>
        </div>
        {isExpanded && (
          <div className="pl-6 py-1 bg-black/20 flex flex-col border-l border-[#00e5ff]/20 ml-5 mr-2">
            {node.children.map((child: any, childIdx: number) => (
              <ResourceItem 
                key={child.children_name} 
                label={child.children_name} 
                index={childIdx}
                dim={child.is_enabled === 0}
                checked={checkedItems.some(i => i.label === child.children_name && i.category === categoryName)}
                onToggle={() => onToggleItem(categoryName, child.children_name)}
                highlightText={searchQuery}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <ResourceItem 
      label={node.children_name} 
      index={index}
      dim={node.is_enabled === 0}
      checked={checkedItems.some(i => i.label === node.children_name && i.category === categoryName)}
      onToggle={() => onToggleItem(categoryName, node.children_name)}
      highlightText={searchQuery}
    />
  );
};
"""

content = content.replace("export default function LeftPanel({", sub_cat_comp + "\nexport default function LeftPanel({")

# Now update the map to use SubCategoryNode
old_map = """                      {node.children.map((child, childIdx) => (
                        <ResourceItem 
                          key={child.children_name} 
                          label={child.children_name} 
                          index={childIdx}
                          dim={child.is_enabled === 0}
                          checked={checkedItems.some(i => i.label === child.children_name && i.category === node.menus_name)}
                          onToggle={() => onToggleItem(node.menus_name, child.children_name)}
                          highlightText={searchQuery}
                        />
                      ))}"""

new_map = """                      {node.children.map((child, childIdx) => (
                        <SubCategoryNode
                          key={child.children_name}
                          node={child}
                          index={childIdx}
                          categoryName={node.menus_name}
                          expandedCats={expandedCats}
                          toggleCat={toggleCat}
                          checkedItems={checkedItems}
                          onToggleItem={onToggleItem}
                          searchQuery={searchQuery}
                        />
                      ))}"""

content = content.replace(old_map, new_map)

# Expand search to consider subchildren
old_search_logic = """        if (node.menus_name.toLowerCase().includes(q) || node.children.some(c => c.children_name.toLowerCase().includes(q))) {
          if (!newExpanded[node.menus_name]) {
            newExpanded[node.menus_name] = true;
            changed = true;
          }
        }"""
new_search_logic = """        let matchFound = false;
        if (node.menus_name.toLowerCase().includes(q)) matchFound = true;
        
        node.children.forEach(c => {
          let cMatch = false;
          if (c.children_name.toLowerCase().includes(q)) {
            matchFound = true;
            cMatch = true;
          }
          if (c.children && c.children.some((sub: any) => sub.children_name.toLowerCase().includes(q))) {
            matchFound = true;
            cMatch = true;
          }
          if (cMatch && !newExpanded[`${node.menus_name}-${c.children_name}`]) {
            newExpanded[`${node.menus_name}-${c.children_name}`] = true;
            changed = true;
          }
        });

        if (matchFound && !newExpanded[node.menus_name]) {
          newExpanded[node.menus_name] = true;
          changed = true;
        }"""
content = content.replace(old_search_logic, new_search_logic)

open('src/components/LeftPanel.tsx', 'w').write(content)

