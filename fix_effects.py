import re
content = open('src/components/LeftPanel.tsx').read()

effect_str = """  useEffect(() => {
    if (scrollRef.current) {
      const { scrollHeight, clientHeight } = scrollRef.current;
      setHasMoreScroll(scrollHeight > clientHeight);
    }
  }, [currentTree, expandedCats]);"""

replace_effect_str = """  useEffect(() => {
    if (scrollRef.current) {
      const { scrollHeight, clientHeight } = scrollRef.current;
      setHasMoreScroll(scrollHeight > clientHeight);
    }
  }, [currentTree, expandedCats]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const newExpanded: Record<string, boolean> = { ...expandedCats };
      let changed = false;
      currentTree.forEach(node => {
        if (node.menus_name.toLowerCase().includes(q) || node.children.some(c => c.children_name.toLowerCase().includes(q))) {
          if (!newExpanded[node.menus_name]) {
            newExpanded[node.menus_name] = true;
            changed = true;
          }
        }
      });
      if (changed) setExpandedCats(newExpanded);
    }
  }, [searchQuery, currentTree]);
"""

content = content.replace(effect_str, replace_effect_str)

search_comp_str = """        {searchComponent && (
          <div className="px-2 pt-2">
            {searchComponent}
          </div>
        )}"""

search_ui = """        {/* Search Bar */}
        <div className="px-2 pt-2">
          <div className="bg-[#102a70]/50 border border-[#00e5ff]/30 rounded flex items-center px-2.5 py-1.5 focus-within:border-[#00e5ff] focus-within:shadow-[0_0_8px_rgba(0,229,255,0.3)] transition-all">
            <Search className="w-4 h-4 text-[#00e5ff]/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="搜索目录..."
              className="flex-1 bg-transparent border-none outline-none text-[#00e5ff] px-2 text-xs placeholder-[#00e5ff]/40"
            />
            {searchQuery && (
              <X 
                className="w-3.5 h-3.5 text-[#00e5ff]/70 cursor-pointer hover:text-[#00e5ff]" 
                onClick={() => setSearchQuery('')} 
              />
            )}
          </div>
        </div>"""

content = content.replace(search_comp_str, search_ui)

open('src/components/LeftPanel.tsx', 'w').write(content)
