content = open('src/components/GlobalSearch.tsx').read()
lines = content.split('\n')
new_lines = lines[:-15] + [
'                  <button className="p-1 text-gray-400 hover:text-white cursor-pointer"><ChevronRight className="w-4 h-4" /></button>',
'                  <span className="ml-2">前往</span>',
'                  <input type="text" className="w-8 h-6 bg-transparent border border-[#2d60ff]/50 rounded text-center text-white mx-1 outline-none" defaultValue="1" />',
'                  <span>页</span>',
'                </div>',
'              </div>',
'            )}',
'          </div>',
'      </div>',
'    </div>',
'  );',
'}'
]
open('src/components/GlobalSearch.tsx', 'w').write('\n'.join(new_lines))
