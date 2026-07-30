const fs = require('fs');

const southPoints = [];
for (let i=0; i<30; i++) {
  southPoints.push(`  { id: 'm_s_${i}', category: '管理服务区域', subCategory: '企业', name: '企业S${i}', coords: [${22.645 + Math.random()*0.01}, ${113.915 + Math.random()*0.01}] },`);
}

const nePoints = [];
for (let i=0; i<30; i++) {
  nePoints.push(`  { id: 'm_ne_${i}', category: '管理服务区域', subCategory: '企业', name: '企业NE${i}', coords: [${22.685 + Math.random()*0.01}, ${113.945 + Math.random()*0.01}] },`);
}

console.log(southPoints.join('\n'));
console.log(nePoints.join('\n'));
