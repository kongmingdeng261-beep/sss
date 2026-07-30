const fs = require('fs');
let code = fs.readFileSync('src/components/GlobalSearch.tsx', 'utf8');
code = code.replace(/(\n[ \t]*)<\/div>\n[ \t]*<\/div>\n[ \t]*\)}\n[ \t]*<\/div>\n[ \t]*<\/div>\n[ \t]*\);\n[ \t]*}/, `
                </div>
              </div>
            )}
          </div>
        </div>
    </div>
  );
}`);
fs.writeFileSync('src/components/GlobalSearch.tsx', code);
