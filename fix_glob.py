import re

content = open('src/components/GlobalSearch.tsx').read()

old_results = """      {/* Results Container */}
      <div className="bg-[#0b1b4d] border border-[#2d60ff] rounded-md shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-top-2 duration-200">"""

new_results = """      {/* Results Container */}
      {query && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#0b1b4d] border border-[#2d60ff] rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-50 flex flex-col animate-in slide-in-from-top-2 duration-200">"""

content = content.replace(old_results, new_results)

# Now we need to close the curly brace for the new condition
old_end = """        </div>
    </div>
  );
}"""

new_end = """        </div>
      )}
    </div>
  );
}"""

content = content.replace(old_end, new_end)

# change container to relative
old_container = """className="flex flex-col gap-2 pointer-events-auto w-full\""""
new_container = """className="flex flex-col gap-2 pointer-events-auto w-full relative z-[60]\""""
content = content.replace(old_container, new_container)

open('src/components/GlobalSearch.tsx', 'w').write(content)
