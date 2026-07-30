import React from 'react';

export default function MapLabels() {
  const labels = [
    { text: '燕罗湾区芯...', top: '8%', left: '46%' },
    { text: '西部城市中...', top: '25%', left: '39%' },
    { text: '新桥东先进...', top: '36%', left: '43%' },
    { text: '深港先进制...', top: '41%', left: '33%' },
    { text: '环立新湖先...', top: '48%', left: '38%' },
    { text: '石岩-百旺...', top: '56%', left: '55%' },
    { text: '机场东临空...', top: '59%', left: '38%' },
    { text: '九围国际总...', top: '63%', left: '45%' },
    { text: '宝石产研融...', top: '71%', left: '52%' },
    { text: '深中通道门...', top: '75%', left: '41%' },
    { text: '大空港创新...', top: '93%', left: '41%' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {labels.map((lbl, idx) => (
        <div
          key={idx}
          className="absolute px-3 py-1 bg-[#082054]/95 border border-[#00e5ff]/70 rounded-full text-white text-[13px] font-medium whitespace-nowrap shadow-[0_0_12px_rgba(0,229,255,0.4)] pointer-events-auto cursor-pointer hover:bg-[#0a2b75] transition-colors"
          style={{ top: lbl.top, left: lbl.left, transform: 'translate(-50%, -50%)' }}
        >
          {lbl.text}
        </div>
      ))}
    </div>
  );
}
