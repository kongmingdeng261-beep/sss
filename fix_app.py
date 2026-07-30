import re

content = open('src/App.tsx').read()

old_func = """  const handleToggleItem = (category: string, label: string) => {
    setCheckedItems(prev => {
      const exists = prev.find(p => p.label === label && p.category === category);
      if (exists) {
        return prev.filter(p => !(p.label === label && p.category === category));
      }
      return [...prev, { category, label }];
    });
  };"""

new_func = """  const handleToggleItem = (category: string, label: string) => {
    setCheckedItems(prev => {
      const exists = prev.find(p => p.label === label && p.category === category);
      if (exists) {
        return prev.filter(p => !(p.label === label && p.category === category));
      }
      
      let next = [...prev];
      if (category === '会商项目' && ['产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(label)) {
        next = next.filter(p => !(p.category === '会商项目' && ['产业遴选类', '城市更新类', '土地供应类', '征拆整备类'].includes(p.label)));
      }
      
      return [...next, { category, label }];
    });
  };"""

content = content.replace(old_func, new_func)
open('src/App.tsx', 'w').write(content)

