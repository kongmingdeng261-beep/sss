import re
content = open('src/components/LeftPanel.tsx').read()

search_str = """  const [activeTab, setActiveTab] = useState<'all' | 'kz'>('kz');
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});
  const [showAreaList, setShowAreaList] = useState(false);
  
  const [hasMoreScroll, setHasMoreScroll] = useState(false);"""

replace_str = """  const [activeTab, setActiveTab] = useState<'all' | 'kz'>('kz');
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({});
  const [showAreaList, setShowAreaList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [hasMoreScroll, setHasMoreScroll] = useState(false);"""

content = content.replace(search_str, replace_str)
open('src/components/LeftPanel.tsx', 'w').write(content)
