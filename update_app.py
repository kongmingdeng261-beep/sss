import re
content = open('src/App.tsx').read()

search_comp_str = """          <LeftPanel guideStep={guideStep} checkedItems={checkedItems} onToggleItem={handleToggleItem} selectedAreas={selectedAreas} onSelectAreas={setSelectedAreas} />"""
new_search_comp_str = """          <LeftPanel 
            guideStep={guideStep} 
            checkedItems={checkedItems} 
            onToggleItem={handleToggleItem} 
            selectedAreas={selectedAreas} 
            onSelectAreas={setSelectedAreas} 
            searchComponent={
              <GlobalSearch 
                onClose={() => {}} 
                onSelectArea={(area) => setSelectedAreas([area])} 
                onTabChange={() => {}} 
                onSelectCategory={(category, label) => {
                  if (label && !checkedItems.some(i => i.category === category && i.label === label)) {
                    handleToggleItem(category, label);
                  }
                }} 
              />
            }
          />"""

content = content.replace(search_comp_str, new_search_comp_str)
open('src/App.tsx', 'w').write(content)
