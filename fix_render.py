import re
content = open('src/components/GlobalSearch.tsx').read()

func = """
  const getTagStyle = (tag: string) => {
    switch (tag) {
      case '空间实体': return 'bg-purple-500/20 text-purple-300 border-purple-500/50';
      case '图层目录': return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
      case '业务对象': return 'bg-green-500/20 text-green-300 border-green-500/50';
      case '统计指标': return 'bg-orange-500/20 text-orange-300 border-orange-500/50';
      default: return 'bg-[#2d60ff]/20 text-[#00e5ff] border-[#2d60ff]/30';
    }
  };

  return (
"""

content = content.replace("  return (\n", func)

old_span = """                            <span 
                              key={tagIndex} 
                              className={`px-2 py-0.5 rounded text-[11px] ${
                                tagIndex === 0 
                                  ? 'bg-[#2d60ff]/50 text-[#90c0ff]' 
                                  : 'bg-[#2d60ff]/30 text-[#00e5ff]'
                              }`}
                            >"""

new_span = """                            <span 
                              key={tagIndex} 
                              className={`px-2 py-0.5 rounded text-[11px] border ${getTagStyle(tag)}`}
                            >"""

content = content.replace(old_span, new_span)
open('src/components/GlobalSearch.tsx', 'w').write(content)
