import re

content = open('src/components/LeftPanel.tsx').read()

# Add searchComponent to props
old_props = """export default function LeftPanel({ 
  guideStep, 
  checkedItems, 
  onToggleItem,
  selectedAreas,
  onSelectAreas
}: { 
  guideStep: number | null, 
  checkedItems: { category: string; label: string }[], 
  onToggleItem: (cat: string, label: string) => void,
  selectedAreas: string[],
  onSelectAreas: (areas: string[]) => void
}) {"""

new_props = """export default function LeftPanel({ 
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
}) {"""

content = content.replace(old_props, new_props)

# Add searchComponent rendering
old_header = """        {/* Header */}
        <div className="flex items-center justify-between p-2.5 cursor-pointer hover:bg-[#00e5ff]/5 transition-colors border-b border-[#00e5ff]/30">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-4 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
            <span className="text-white font-bold text-lg tracking-widest text-shadow-blue">资源目录</span>
          </div>
          <ChevronDown className="w-4 h-4 text-[#00e5ff]" />
        </div>"""

new_header = """        {/* Header */}
        <div className="flex items-center justify-between p-2.5 cursor-pointer hover:bg-[#00e5ff]/5 transition-colors border-b border-[#00e5ff]/30">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-4 bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]"></div>
            <span className="text-white font-bold text-lg tracking-widest text-shadow-blue">资源目录</span>
          </div>
          <ChevronDown className="w-4 h-4 text-[#00e5ff]" />
        </div>
        
        {searchComponent && (
          <div className="px-2 pt-2">
            {searchComponent}
          </div>
        )}"""

content = content.replace(old_header, new_header)

open('src/components/LeftPanel.tsx', 'w').write(content)
