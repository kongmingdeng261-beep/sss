import re
content = open('src/components/RightPanel.tsx').read()

old_state = "const [showInfo, setShowInfo] = useState(false);"
new_state = "const [showInfo, setShowInfo] = useState(true);"
content = content.replace(old_state, new_state)

open('src/components/RightPanel.tsx', 'w').write(content)
