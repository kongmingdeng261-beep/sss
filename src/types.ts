export type TabType = 'global' | 'district';
export type AnchorQuestion = number | null;

export interface AIQuestion {
  tag: string;
  text: string;
}

export interface AIQuestionCategory {
  title: string;
  questions: AIQuestion[];
}

export const AI_ANCHOR_QUESTIONS: Record<TabType, AIQuestionCategory[]> = {
  global: [
    {
      title: '空间洞察',
      questions: [
        { tag: '格局分析', text: '看一眼宝安区规划定位' },
        { tag: '产业分析', text: '打开石岩-百旺智造城片区的重点企业分布图层' }
      ]
    }
  ],
  district: [
    {
      title: '空间洞察',
      questions: [
        { tag: '多轮对话1', text: '石岩片区的规划定位是什么？' },
        { tag: '多轮对话2', text: '那它的重点企业有哪些？' }
      ]
    }
  ]
};
