import re

content = open('src/components/LeftPanel.tsx').read()

old_tree_kz = """  {
      "menus_name": "会商项目",
      "children": [
          { "children_name": "产业遴选类", "is_enabled": 1 },
          { "children_name": "城市更新类", "is_enabled": 1 },
          { "children_name": "土地供应类", "is_enabled": 1 },
          { "children_name": "征拆整备类", "is_enabled": 1 }
      ]
  }"""

new_tree_kz = """  {
      "menus_name": "会商项目",
      "children": [
          { 
            "children_name": "产业遴选类", 
            "is_enabled": 1,
            "children": Array.from({ length: 12 }).map((_, i) => ({ "children_name": `产业遴选类项目${i+1}`, "is_enabled": 1 }))
          },
          { 
            "children_name": "城市更新类", 
            "is_enabled": 1,
            "children": Array.from({ length: 15 }).map((_, i) => ({ "children_name": `城市更新类项目${i+1}`, "is_enabled": 1 }))
          },
          { 
            "children_name": "土地供应类", 
            "is_enabled": 1,
            "children": Array.from({ length: 14 }).map((_, i) => ({ "children_name": `土地供应类项目${i+1}`, "is_enabled": 1 }))
          },
          { 
            "children_name": "征拆整备类", 
            "is_enabled": 1,
            "children": Array.from({ length: 20 }).map((_, i) => ({ "children_name": `征拆整备类项目${i+1}`, "is_enabled": 1 }))
          }
      ]
  }"""

content = content.replace(old_tree_kz, new_tree_kz)
open('src/components/LeftPanel.tsx', 'w').write(content)

