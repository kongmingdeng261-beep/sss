import re

content = open('src/components/LeftPanel.tsx').read()

# 1. Add searchQuery state
state_block = """export default function LeftPanel({ 
  guideStep, 
  checkedItems, 
  onToggleItem,
  selectedAreas,
  onSelectAreas,
  searchComponent
}: { 
  guideStep: number | null, 
  checkedItems: { category: string; label: string }[], 
  onToggleItem: (cat: string, label: string) => void,
  selectedAreas: string[],
  onSelectAreas: (areas: string[]) => void,
  searchComponent?: React.ReactNode
}) {
  const [activeTab, setActiveTab] = useState<'all' | 'kz'>('kz');
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});
  const [showAreaList, setShowAreaList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');"""

content = content.replace("  const [activeTab, setActiveTab] = useState<'all' | 'kz'>('kz');\n  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});",
                          "  const [activeTab, setActiveTab] = useState<'all' | 'kz'>('kz');\n  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});\n  const [searchQuery, setSearchQuery] = useState('');")

# 2. Add effect for search expanding
effect_code = """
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

# inject after scrollRef
content = content.replace("const scrollRef = useRef<HTMLDivElement>(null);", "const scrollRef = useRef<HTMLDivElement>(null);" + effect_code)

# 3. Modify search Component part to be just the input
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

content = content.replace("""        {searchComponent && (
          <div className="px-2 pt-2">
            {searchComponent}
          </div>
        )}""", search_ui)


# 4. Modify rendering of items to highlight if matches searchQuery
# Wait, let's change CategoryHeader and ResourceItem to accept highlight prop or handle it inside
# To make it simple, we can just pass searchQuery to them, or we can just apply a span with bg-yellow inside LeftPanel?
# It's better to update ResourceItem and CategoryHeader in the file.
