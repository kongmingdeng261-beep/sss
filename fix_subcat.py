import re
content = open('src/components/LeftPanel.tsx').read()

old_subcat = """        <div 
          className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-[#00e5ff]/10 transition-colors border-l-[3px] border-transparent"
          onClick={() => toggleCat(`${categoryName}-${node.children_name}`)}
        >"""

new_subcat = """        <div 
          className={`flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-[#00e5ff]/10 transition-colors border-l-[3px] ${checkedItems.some(i => i.label === node.children_name && i.category === categoryName) ? 'border-[#00e5ff] bg-[#00e5ff]/10' : 'border-transparent'}`}
          onClick={() => {
            toggleCat(`${categoryName}-${node.children_name}`);
            const isChecked = checkedItems.some(i => i.label === node.children_name && i.category === categoryName);
            if (!isChecked) {
              onToggleItem(categoryName, node.children_name);
            }
          }}
        >"""

content = content.replace(old_subcat, new_subcat)
open('src/components/LeftPanel.tsx', 'w').write(content)
