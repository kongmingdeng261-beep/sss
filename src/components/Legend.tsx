import React, { useState } from 'react';
import { CheckedItem } from '../App';

export default function Legend({ 
  checkedItems, 
  hiddenItems, 
  onToggleVisibility,
  onToggleAllVisibility
}: { 
  checkedItems: CheckedItem[], 
  hiddenItems: { category: string, label: string }[], 
  onToggleVisibility: (category: string, label: string) => void,
  onToggleAllVisibility?: (category: string, items: string[], isSelectAll: boolean) => void
}) {
  const [isOpen, setIsOpen] = useState(true);

  if (checkedItems.length === 0) return null;

  // Group items by category
  const groupedItems = checkedItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, CheckedItem[]>);

  return (
    <div className="absolute bottom-10 right-[400px] pointer-events-auto z-40 w-[240px] bg-[#05103a] border border-[#2d60ff] rounded-sm flex flex-col shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      {/* Header */}
      <div 
        className="flex items-center justify-between p-3 cursor-pointer bg-[#0b1c4c] border-b border-[#2d60ff]"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-4 bg-[#00e5ff]"></div>
          <span className="text-[#00e5ff] font-extrabold text-[17px] tracking-wider">已叠加图层</span>
        </div>
        <div className="text-gray-400 text-[10px] mr-1">
          {isOpen ? '▲' : '▼'}
        </div>
      </div>

      {/* Content */}
      {isOpen && (
        <div className="p-4 max-h-[500px] overflow-y-auto custom-scrollbar flex flex-col gap-4">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category} className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-[#2d60ff]/50 pb-2">
                <span className="text-white font-bold text-[15px]">{category}</span>
                {category === '会商项目' && onToggleAllVisibility && (
                  <div 
                    className="flex items-center gap-1.5 cursor-pointer text-[#00e5ff] hover:text-white transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      const allVisible = items.every(item => !hiddenItems.some(h => h.category === item.category && h.label === item.label));
                      onToggleAllVisibility(category, items.map(i => i.label), !allVisible);
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0.5" y="0.5" width="13" height="13" stroke="currentColor" strokeWidth="1"/>
                      {items.every(item => !hiddenItems.some(h => h.category === item.category && h.label === item.label)) && (
                        <path d="M3 7 L6 10 L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      )}
                    </svg>
                    <span className="text-xs font-medium tracking-wider">全选</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-3">
                {items.map((item, idx) => {
                  const isHidden = hiddenItems.some(h => h.category === item.category && h.label === item.label);
                  return (
                    <div 
                      key={idx} 
                      className="flex items-start gap-2.5 cursor-pointer group"
                      onClick={() => onToggleVisibility(item.category, item.label)}
                    >
                      <div className="mt-1 flex-shrink-0">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="0.5" y="0.5" width="13" height="13" stroke="#00e5ff" strokeWidth="1"/>
                          {!isHidden && (
                            <path d="M3 7 L6 10 L11 4" stroke="#00e5ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          )}
                        </svg>
                      </div>
                      <span className={`font-bold text-[15px] leading-snug tracking-wide group-hover:text-[#00e5ff] transition-colors ${isHidden ? 'text-gray-400' : 'text-white'}`}>
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
