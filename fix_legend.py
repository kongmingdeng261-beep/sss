import re

content = open('src/components/Legend.tsx').read()

old_grouping = """  const groupedItems = checkedItems.reduce((acc, item) => {
    if (item.label === '审议项目') {
      if (!acc['审议项目']) {
        acc['审议项目'] = [];
      }
      const layers = ['产业遴选类', '城市更新类', '土地供应类', '征拆整备类'];
      layers.forEach(layer => {
        acc['审议项目'].push({ category: '审议项目', label: layer });
      });
      return acc;
    }

    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, CheckedItem[]>);"""

new_grouping = """  const groupedItems = checkedItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, CheckedItem[]>);"""
content = content.replace(old_grouping, new_grouping)

old_toggle = """                {category === '审议项目' && onToggleAllVisibility && ("""
new_toggle = """                {category === '会商项目' && onToggleAllVisibility && ("""
content = content.replace(old_toggle, new_toggle)

open('src/components/Legend.tsx', 'w').write(content)
