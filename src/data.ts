export const globalData = {
  metrics: [
    { label: '重点片区总数', value: '13', unit: '个' },
    { label: '总面积', value: '397', unit: 'km²' },
    { label: '规划常住人口', value: '445', unit: '万' },
    { label: '空间策略', value: '3', unit: '大' },
  ],
  streetOutput: [
    { name: '石岩', value: 2664 },
    { name: '福永', value: 1091 },
    { name: '沙井', value: 737 },
    { name: '新桥', value: 650 },
    { name: '松岗', value: 520 },
    { name: '航城', value: 480 },
    { name: '西乡', value: 450 },
    { name: '燕罗', value: 300 },
  ]
};

export const districtData = {
  q1: {
    metrics: [
      { label: '规划总面积', value: '70.3', unit: 'km²' },
      { label: '现状工业总产值', value: '2664', unit: '亿元' },
      { label: '目标工业总产值', value: '10000', unit: '亿元' },
      { label: '常住人口', value: '~65', unit: '万人' },
    ],
    strategyGrid: [
      { title: '科创走廊节点', desc: '广深港走廊与深中走廊交汇处' },
      { title: '科学-科教-智造拼图', desc: '联动光明科学城与西丽湖科教城' },
      { title: '规模化潜力空间', desc: '宝安连片产业空间最集中区域' },
      { title: '山海连城腰膂之地', desc: '三山三湖环抱的生态本底' },
    ],
    trendData: [
      { year: '2015', value: 1200 },
      { year: '2017', value: 1500 },
      { year: '2019', value: 1800 },
      { year: '2021', value: 2100 },
      { year: '2023', value: 2400 },
      { year: '2025', value: 2664 },
    ],
    planningPositioning: {
      title: '分区规划谋划“两心三特、两轴四带”',
      rows: [
        {
          leftNum: '2', leftTitle: '城市中心', leftSub: '深圳西部中心',
          rightContent: [
            { type: 'boxes', items: ['前海', '宝安腹地'] },
            { type: 'equation', left: '会展海洋城', right: '沙井河片区' }
          ]
        },
        {
          leftNum: '', leftTitle: '前海中心', leftSub: '',
          rightContent: [
            { type: 'equation', left: '前海合作区', right: '宝安中心区' }
          ]
        },
        {
          leftNum: '3', leftTitle: '功能节点', leftSub: '机场枢纽',
          rightContent: [
            { type: 'equation', left: '机场枢纽', right: '九围国际总部区\n环立新湖片区\n机场东片区' }
          ]
        },
        {
          leftNum: '', leftTitle: '燕罗片区', leftSub: '',
          rightContent: [
            { type: 'single', text: '燕罗片区' }
          ]
        },
        {
          leftNum: '', leftTitle: '石岩片区', leftSub: '',
          highlight: true,
          rightContent: [
            { type: 'single', text: '石岩片区' }
          ]
        },
        {
          leftNum: '2', leftTitle: '发展主轴', leftSub: '',
          rightContent: [
            { type: 'boxes', items: ['前海都市核心轴', '宝安城市主轴'] }
          ]
        },
        {
          leftNum: '4', leftTitle: '协同走廊', leftSub: '',
          rightContent: [
            { type: 'text', text: '茅洲河、深中、深珠、港深莞走廊' }
          ]
        }
      ]
    }
  },
  q2: {
    landUse: [
      { name: '工业用地', value: 879.8, percent: 27.6, color: '#3b82f6' },
      { name: '交通设施', value: 1024, percent: 32.2, color: '#f59e0b' },
      { name: '居住用地', value: 445.7, percent: 14.0, color: '#10b981' },
      { name: '发展备用地', value: 301, percent: 9.5, color: '#8b5cf6' },
      { name: '公服设施', value: 271.7, percent: 8.5, color: '#ef4444' },
      { name: '绿地广场', value: 204.2, percent: 6.4, color: '#14b8a6' },
      { name: '其他', value: 59.6, percent: 1.8, color: '#6b7280' },
    ],
    parks: [
      { name: '融园(AICT)', current: 1200, target: 4050 },
      { name: '智园(EAI)', current: 504, target: 2700 },
      { name: '芯园(ASemi)', current: 775, target: 1850 },
      { name: '创园(AI4S)', current: 603, target: 800 },
    ],
    trafficNetwork: [
      { type: '高速公路', count: 3, density: 0.8, standardDensity: 1.2 },
      { type: '主干路', count: 12, density: 2.5, standardDensity: 3.0 },
      { type: '次干路', count: 24, density: 4.2, standardDensity: 5.0 },
      { type: '支路', count: 56, density: 7.6, standardDensity: 8.5 },
    ]
  },
  q3: {
    spatialStatus: {
      title: '空间发展目标（2030年）',
      metrics: [
        { label: '目标工业总产值', value: '10000', unit: '亿元' },
        { label: '目标工业总建筑量', value: '2000', unit: '万㎡' },
        { label: '目标工业用地地均产值', value: '9.8', unit: '亿元/公顷' },
        { label: '目标工业建筑单位面积产值', value: '5.0', unit: '亿元/万㎡' },
      ]
    },
    industrialSpace: {
      title: '产业与空间的供需匹配',
      parks: [
        {
          name: '石岩北',
          parkName: 'AI4S产业园',
          subtitle: '(AI+科学研究产业园)',
          industries: 'AI4S(含材料)、软件与信息服务',
          buildScale: { current: 151, target: 210 },
          outputValue: { current: 312, target: 800 }
        },
        {
          name: '石岩东',
          parkName: 'ASemi产业园',
          subtitle: '(先进半导体产业园)',
          industries: '功率半导体',
          buildScale: { current: 393, target: 530 },
          outputValue: { current: 566, target: 1850 }
        },
        {
          name: '石岩西',
          parkName: 'EAI产业园',
          subtitle: '(具身智能产业园)',
          industries: 'AI+具身智能、新能源及配套软件环节',
          buildScale: { current: 258, target: 410 },
          outputValue: { current: 375, target: 2700 }
        },
        {
          name: '宝石-百旺',
          parkName: 'AICT产业园',
          subtitle: '(电子信息终端产业园)',
          industries: '电子信息、软件与信息服务领域',
          buildScale: { current: 359, target: 590 },
          outputValue: { current: 1200, target: 4100 }
        }
      ]
    },
    enterprises: {
      hundredBillion: 5,
      tenBillion: 21,
      fiveHundredMillion: 70,
      aboveScale: 861,
      specialized: 60,
      listed: 13,
      emergingRatio: 70
    },
    lowEfficiency: {
      area: 6.4,
      ratio: 53,
      far: 0.83,
      zones: ['罗租', '宝石湖', '百旺信', '龙腾', '水田', '塘头', '应人石', '石岩北']
    },
    benchmarks: [
      { label: '工业总产值', current: 2664, target: 10000, unit: '亿', multiple: 3.5 },
      { label: '地均产值', current: 2.3, target: 9.8, unit: '亿/ha', multiple: 4.3 },
      { label: '单位面积产值', current: 2.0, target: 5.0, unit: '亿/万m²', multiple: 2.5 },
      { label: '容积率', current: 1.2, target: 2.0, unit: '', multiple: 1.7 },
      { label: '建筑总量', current: 1426, target: 2000, unit: '万m²', multiple: 1.4 },
    ]
  },
  q4: {
    summary: '4集中连片 + 3提容 + 2再开发，合计保底 1,768 万 m²，目标 2,000 万 m²',
        projects: [
      { 
        type: '产业用地', 
        name: '宝石湖空地', 
        area: '65', 
        scale: '建筑面积130万平方米', 
        startYear: '2027', 
        department: '规资宝安局、石岩街道办', 
        progressAndIssues: '已收储80%用地，位于湿地自然保护区，预计年内将调出', 
        coordination: '需导入重点产业落地，同步进行片区规划法图调整。',
        zone: '融园', 
        status: '已收储80%' 
      },
      { 
        type: '产业用地', 
        name: '宝牧地块剩余储备地块', 
        area: '5.5', 
        scale: '建筑面积20万平方米', 
        startYear: '2027', 
        department: '石岩街道办、区工信局', 
        progressAndIssues: '已整备', 
        coordination: '需导入重点产业落地',
        zone: '智园', 
        status: '已整备' 
      },
      { 
        type: '产业用地', 
        name: '三代半三期剩余地块', 
        area: '6.5', 
        scale: '建筑面积25万平方米', 
        startYear: '2027', 
        department: '石岩街道办、区工信局', 
        progressAndIssues: '前期研究，位于基本生态控制线', 
        coordination: '需导入重大产业，推动基本生态控制线调整',
        zone: '芯园', 
        status: '前期研究' 
      },
      { 
        type: '产业用地', 
        name: '万海物流园', 
        area: '3.7', 
        scale: '建筑面积14万平方米', 
        startYear: '2028', 
        department: '区更新局、石岩街道办', 
        progressAndIssues: '专规编制，方案未批', 
        coordination: '需加快利益统筹实施',
        zone: '创园', 
        status: '专规编制' 
      },
      { 
        type: '产业用地', 
        name: '嘉康屠宰场', 
        area: '9.3', 
        scale: '建筑面积27万平方米', 
        startYear: '2029', 
        department: '区更新局、区集资局、石岩街道办', 
        progressAndIssues: '前期研究，未启动整备', 
        coordination: '需启动屠宰场搬迁',
        zone: '融园', 
        status: '前期研究' 
      },
      { 
        type: '产业用地', 
        name: '北大科创园', 
        area: '16.7', 
        scale: '建筑面积42万平方米', 
        startYear: '2030', 
        department: '规资宝安局、石岩街道办', 
        progressAndIssues: '前期研究', 
        coordination: '需研究盘活路径',
        zone: '创园', 
        status: '前期研究' 
      },
      {
        type: '产业项目',
        name: '森宝大楼',
        area: '0.32',
        scale: '建筑面积0.73万平方米',
        startYear: '已开工',
        department: '石岩街道办、区工信局',
        progressAndIssues: '已封顶',
        coordination: '暂无',
        zone: '融园',
        status: '已封顶'
      },
      {
        type: '产业项目',
        name: '惠科新能源产业基地项目',
        area: '6.08',
        scale: '建筑面积11.92万平方米',
        startYear: '已开工',
        department: '石岩街道办、区工信局',
        progressAndIssues: '正在主体施工',
        coordination: '暂无',
        zone: '芯园',
        status: '主体施工'
      },
      {
        type: '产业项目',
        name: '睿晟大厦项目',
        area: '0.49',
        scale: '建筑面积2.3万平方米',
        startYear: '已开工',
        department: '石岩街道办、区工信局',
        progressAndIssues: '正在主体施工',
        coordination: '暂无',
        zone: '智园',
        status: '主体施工'
      },
      {
        type: '产业项目',
        name: '银宝山新更新项目',
        area: '1.73',
        scale: '建筑面积7.2万平方米',
        startYear: '2026',
        department: '区更新局、规资宝安局、石岩街道办',
        progressAndIssues: '已完成土地出让，正在报批报建',
        coordination: '暂无',
        zone: '创园',
        status: '报批报建'
      },
      {
        type: '产业项目',
        name: '宝同化工项目',
        area: '0.39',
        scale: '建筑面积1.5万平方米',
        startYear: '2026',
        department: '规资宝安局、石岩街道办',
        progressAndIssues: '规划已批，石岩置换用地待出让',
        coordination: '需加快土地出让',
        zone: '融园',
        status: '规划已批'
      },
      {
        type: '产业项目',
        name: '领亚产业园产业提容项目',
        area: '13',
        scale: '建筑面积31.5万平方米',
        startYear: '2026',
        department: '区工信局、规资宝安局、石岩街道办',
        progressAndIssues: '已批专规，正在方案设计',
        coordination: '督促开发主体加快开工',
        zone: '融园',
        status: '方案设计'
      },
      {
        type: '产业项目',
        name: '通盈电业产业提容项目',
        area: '1',
        scale: '建筑面积2.5万平方米',
        startYear: '2026',
        department: '区工信局、规资宝安局、石岩街道办',
        progressAndIssues: '前期研究，正在提容方案设计',
        coordination: '需支持产业提容拆除比例超限',
        zone: '芯园',
        status: '方案设计'
      },
      {
        type: '产业项目',
        name: '上屋电业厂城市更新项目',
        area: '2.1',
        scale: '建筑面积6.5万平方米',
        startYear: '2026',
        department: '区更新局、规资宝安局、石岩街道办',
        progressAndIssues: '专规报审',
        coordination: '需协调市规资局加快专规审批',
        zone: '智园',
        status: '专规报审'
      },
      {
        type: '产业项目',
        name: '新安上合征返用地开发项目',
        area: '7.86',
        scale: '建筑面积12.3万平方米',
        startYear: '2026',
        department: '规资宝安局、石岩街道办',
        progressAndIssues: '前期研究',
        coordination: '督促开发主体加快开工',
        zone: '创园',
        status: '前期研究'
      }
    ]
  }
};

export const poiTree = [
  {
    "menus_name": "交通",
    "children": [
      { "children_name": "地铁站", "is_enabled": 1 },
      { "children_name": "机场", "is_enabled": 1 },
      { "children_name": "公交站亭", "is_enabled": 1 },
      { "children_name": "出入口", "is_enabled": 1 }
    ]
  },
  {
    "menus_name": "居民地及设施",
    "children": [
      { "children_name": "公园广场-公园", "is_enabled": 1 },
      { "children_name": "商业住宅小区", "is_enabled": 1 },
      { "children_name": "大型商业网点（5千平米以上）", "is_enabled": 1 },
      { "children_name": "城中村", "is_enabled": 1 },
      { "children_name": "体育馆", "is_enabled": 1 }
    ]
  },
  {
    "menus_name": "植被",
    "children": [
      { "children_name": "山体", "is_enabled": 1 }
    ]
  },
  {
    "menus_name": "水系",
    "children": [
      { "children_name": "水库", "is_enabled": 1 },
      { "children_name": "河流", "is_enabled": 1 }
    ]
  },
  {
    "menus_name": "管理服务区域",
    "children": [
      { "children_name": "企业", "is_enabled": 1 },
      { "children_name": "社区微型消防站", "is_enabled": 1 },
      { "children_name": "派出所", "is_enabled": 1 },
      { "children_name": "小学", "is_enabled": 1 },
      { "children_name": "机关单位", "is_enabled": 1 },
      { "children_name": "养老院", "is_enabled": 1 },
      { "children_name": "敬老院", "is_enabled": 1 },
      { "children_name": "游乐场", "is_enabled": 1 },
      { "children_name": "社康", "is_enabled": 1 },
      { "children_name": "教育培训机构", "is_enabled": 1 },
      { "children_name": "街道办事处", "is_enabled": 1 },
      { "children_name": "行政服务大厅", "is_enabled": 1 },
      { "children_name": "幼儿园", "is_enabled": 1 },
      { "children_name": "社区养老设施", "is_enabled": 1 },
      { "children_name": "风景名胜相关-旅游景点", "is_enabled": 1 },
      { "children_name": "医院", "is_enabled": 1 },
      { "children_name": "社区工作站", "is_enabled": 1 },
      { "children_name": "消防站", "is_enabled": 1 },
      { "children_name": "中学", "is_enabled": 1 },
      { "children_name": "购物相关场所", "is_enabled": 1 },
      { "children_name": "会展中心", "is_enabled": 1 },
      { "children_name": "宾馆酒店", "is_enabled": 1 },
      { "children_name": "工业园区", "is_enabled": 1 },
      { "children_name": "职业技术学校", "is_enabled": 1 },
      { "children_name": "先进制造业片区", "is_enabled": 1 },
      { "children_name": "商务写字楼", "is_enabled": 1 }
    ]
  }
];

export const areaList = [
  { area_name: "宝石产研融合示范区" },
  { area_name: "新桥东先进制造园区" },
  { area_name: "石岩南智造城" },
  { area_name: "燕罗国际智能制造生态城" },
  { area_name: "松岗商业中心" },
  { area_name: "沙井海岸城" },
  { area_name: "福海深港先进制造业合作区" },
  { area_name: "桃花源科技创新生态园" },
  { area_name: "西乡铁仔山科技城" },
  { area_name: "尖岗山国家高新园区" },
  { area_name: "大铲湾数字经济港" },
  { area_name: "九围国际总部区" },
  { area_name: "立新湖科创总部区" }
];

export interface POIInstance {
  id: string;
  category: string;
  subCategory: string;
  name: string;
  coords: [number, number];
}

export const poiPoints: POIInstance[] = [
  // 1. 交通
  { id: 't1', category: '交通', subCategory: '地铁站', name: '石岩地铁站', coords: [22.682, 113.931] },
  { id: 't2', category: '交通', subCategory: '地铁站', name: '上屋地铁站', coords: [22.693, 113.928] },
  { id: 't3', category: '交通', subCategory: '地铁站', name: '官田地铁站', coords: [22.671, 113.942] },
  { id: 't4', category: '交通', subCategory: '机场', name: '深圳宝安国际机场', coords: [22.625, 113.811] },
  { id: 't5', category: '交通', subCategory: '公交站亭', name: '石岩中心客运站', coords: [22.681, 113.923] },
  { id: 't6', category: '交通', subCategory: '公交站亭', name: '新桥东总站', coords: [22.712, 113.824] },
  { id: 't7', category: '交通', subCategory: '出入口', name: '石岩高速出入口', coords: [22.675, 113.911] },
  { id: 't8', category: '交通', subCategory: '出入口', name: '水朗高速出入口', coords: [22.668, 113.953] },

  // 2. 居民地及设施
  { id: 'r1', category: '居民地及设施', subCategory: '公园广场-公园', name: '石岩湿地公园', coords: [22.662, 113.918] },
  { id: 'r2', category: '居民地及设施', subCategory: '公园广场-公园', name: '羊台山森林公园', coords: [22.645, 113.945] },
  { id: 'r3', category: '居民地及设施', subCategory: '商业住宅小区', name: '宏发世纪城', coords: [22.684, 113.933] },
  { id: 'r4', category: '居民地及设施', subCategory: '商业住宅小区', name: '岁宝星城住宅', coords: [22.678, 113.927] },
  { id: 'r5', category: '居民地及设施', subCategory: '大型商业网点（5千平米以上）', name: '万联购物广场', coords: [22.680, 113.925] },
  { id: 'r6', category: '居民地及设施', subCategory: '城中村', name: '罗租村', coords: [22.675, 113.929] },
  { id: 'r7', category: '居民地及设施', subCategory: '城中村', name: '官田村', coords: [22.669, 113.939] },
  { id: 'r8', category: '居民地及设施', subCategory: '体育馆', name: '石岩体育馆', coords: [22.687, 113.924] },

  // 3. 植被
  { id: 'v1', category: '植被', subCategory: '山体', name: '羊台山山顶', coords: [22.639, 113.951] },
  { id: 'v2', category: '植被', subCategory: '山体', name: '凤凰山体', coords: [22.672, 113.805] },

  // 4. 水系
  { id: 'w1', category: '水系', subCategory: '水库', name: '石岩水库', coords: [22.651, 113.906] },
  { id: 'w2', category: '水系', subCategory: '水库', name: '铁岗水库', coords: [22.612, 113.902] },
  { id: 'w3', category: '水系', subCategory: '河流', name: '石岩河', coords: [22.673, 113.921] },

  // 5. 管理服务区域
  { id: 'm_s_0', category: '管理服务区域', subCategory: '企业', name: '企业S0', coords: [22.646542863803187, 113.91610638570862] },
  { id: 'm_s_1', category: '管理服务区域', subCategory: '企业', name: '企业S1', coords: [22.65067220409446, 113.91556714715384] },
  { id: 'm_s_2', category: '管理服务区域', subCategory: '企业', name: '企业S2', coords: [22.645458484385408, 113.91769380838521] },
  { id: 'm_s_3', category: '管理服务区域', subCategory: '企业', name: '企业S3', coords: [22.65239350073994, 113.91955249971353] },
  { id: 'm_s_4', category: '管理服务区域', subCategory: '企业', name: '企业S4', coords: [22.654738714920867, 113.92004991775619] },
  { id: 'm_s_5', category: '管理服务区域', subCategory: '企业', name: '企业S5', coords: [22.64982257963853, 113.92131077689928] },
  { id: 'm_s_6', category: '管理服务区域', subCategory: '企业', name: '企业S6', coords: [22.652009808316507, 113.92177857488142] },
  { id: 'm_s_7', category: '管理服务区域', subCategory: '企业', name: '企业S7', coords: [22.651797246564985, 113.92315172770594] },
  { id: 'm_s_8', category: '管理服务区域', subCategory: '企业', name: '企业S8', coords: [22.649577736908647, 113.91614873495404] },
  { id: 'm_s_9', category: '管理服务区域', subCategory: '企业', name: '企业S9', coords: [22.647037204934744, 113.9196519057376] },
  { id: 'm_s_10', category: '管理服务区域', subCategory: '企业', name: '企业S10', coords: [22.64584809820414, 113.92127047867585] },
  { id: 'm_s_11', category: '管理服务区域', subCategory: '企业', name: '企业S11', coords: [22.65486674581492, 113.91930234217179] },
  { id: 'm_s_12', category: '管理服务区域', subCategory: '企业', name: '企业S12', coords: [22.654297451361614, 113.91894788014325] },
  { id: 'm_s_13', category: '管理服务区域', subCategory: '企业', name: '企业S13', coords: [22.650141379873055, 113.91561257351715] },
  { id: 'm_s_14', category: '管理服务区域', subCategory: '企业', name: '企业S14', coords: [22.6487968622754, 113.91942587509666] },
  { id: 'm_s_15', category: '管理服务区域', subCategory: '企业', name: '企业S15', coords: [22.64720305699905, 113.92216083406693] },
  { id: 'm_s_16', category: '管理服务区域', subCategory: '企业', name: '企业S16', coords: [22.649700605829157, 113.92029354844489] },
  { id: 'm_s_17', category: '管理服务区域', subCategory: '企业', name: '企业S17', coords: [22.65225194725412, 113.92363715516043] },
  { id: 'm_s_18', category: '管理服务区域', subCategory: '企业', name: '企业S18', coords: [22.653631350660223, 113.91796882904096] },
  { id: 'm_s_19', category: '管理服务区域', subCategory: '企业', name: '企业S19', coords: [22.646431425457454, 113.9190441084613] },
  { id: 'm_s_20', category: '管理服务区域', subCategory: '企业', name: '企业S20', coords: [22.65286161129542, 113.91911404821832] },
  { id: 'm_s_21', category: '管理服务区域', subCategory: '企业', name: '企业S21', coords: [22.654421744724424, 113.91895082710909] },
  { id: 'm_s_22', category: '管理服务区域', subCategory: '企业', name: '企业S22', coords: [22.646462595096807, 113.91644715356338] },
  { id: 'm_s_23', category: '管理服务区域', subCategory: '企业', name: '企业S23', coords: [22.646147663728843, 113.92370885241135] },
  { id: 'm_s_24', category: '管理服务区域', subCategory: '企业', name: '企业S24', coords: [22.654311887239764, 113.92385697701097] },
  { id: 'm_s_25', category: '管理服务区域', subCategory: '企业', name: '企业S25', coords: [22.65120143958423, 113.919390715417] },
  { id: 'm_s_26', category: '管理服务区域', subCategory: '企业', name: '企业S26', coords: [22.64776946026953, 113.91559509423443] },
  { id: 'm_s_27', category: '管理服务区域', subCategory: '企业', name: '企业S27', coords: [22.652146009202877, 113.9224723124808] },
  { id: 'm_s_28', category: '管理服务区域', subCategory: '企业', name: '企业S28', coords: [22.653020720206804, 113.92147073011716] },
  { id: 'm_s_29', category: '管理服务区域', subCategory: '企业', name: '企业S29', coords: [22.649884493453303, 113.91993841964172] },
  { id: 'm_ne_0', category: '管理服务区域', subCategory: '企业', name: '企业NE0', coords: [22.690922845103643, 113.94854064428858] },
  { id: 'm_ne_1', category: '管理服务区域', subCategory: '企业', name: '企业NE1', coords: [22.68747919910725, 113.94552525926683] },
  { id: 'm_ne_2', category: '管理服务区域', subCategory: '企业', name: '企业NE2', coords: [22.692844047510903, 113.94717037933404] },
  { id: 'm_ne_3', category: '管理服务区域', subCategory: '企业', name: '企业NE3', coords: [22.687142178758947, 113.95102429581517] },
  { id: 'm_ne_4', category: '管理服务区域', subCategory: '企业', name: '企业NE4', coords: [22.69043526310377, 113.95073206247591] },
  { id: 'm_ne_5', category: '管理服务区域', subCategory: '企业', name: '企业NE5', coords: [22.69187747915059, 113.95009200051877] },
  { id: 'm_ne_6', category: '管理服务区域', subCategory: '企业', name: '企业NE6', coords: [22.693839326873487, 113.95415762608167] },
  { id: 'm_ne_7', category: '管理服务区域', subCategory: '企业', name: '企业NE7', coords: [22.693857298989773, 113.94696448711026] },
  { id: 'm_ne_8', category: '管理服务区域', subCategory: '企业', name: '企业NE8', coords: [22.687924086573446, 113.94682420889909] },
  { id: 'm_ne_9', category: '管理服务区域', subCategory: '企业', name: '企业NE9', coords: [22.692692995819243, 113.95097893410966] },
  { id: 'm_ne_10', category: '管理服务区域', subCategory: '企业', name: '企业NE10', coords: [22.694703615482847, 113.9464543107355] },
  { id: 'm_ne_11', category: '管理服务区域', subCategory: '企业', name: '企业NE11', coords: [22.68754504872697, 113.9464505878149] },
  { id: 'm_ne_12', category: '管理服务区域', subCategory: '企业', name: '企业NE12', coords: [22.685518259300185, 113.94781828448298] },
  { id: 'm_ne_13', category: '管理服务区域', subCategory: '企业', name: '企业NE13', coords: [22.689168791993744, 113.94500934378534] },
  { id: 'm_ne_14', category: '管理服务区域', subCategory: '企业', name: '企业NE14', coords: [22.692067314229966, 113.95260708744836] },
  { id: 'm_ne_15', category: '管理服务区域', subCategory: '企业', name: '企业NE15', coords: [22.68909263505871, 113.95339196501615] },
  { id: 'm_ne_16', category: '管理服务区域', subCategory: '企业', name: '企业NE16', coords: [22.69011861471972, 113.94660549341127] },
  { id: 'm_ne_17', category: '管理服务区域', subCategory: '企业', name: '企业NE17', coords: [22.694282014703173, 113.94608457311647] },
  { id: 'm_ne_18', category: '管理服务区域', subCategory: '企业', name: '企业NE18', coords: [22.686290774156042, 113.94992189677797] },
  { id: 'm_ne_19', category: '管理服务区域', subCategory: '企业', name: '企业NE19', coords: [22.69297154018236, 113.95415336173146] },
  { id: 'm_ne_20', category: '管理服务区域', subCategory: '企业', name: '企业NE20', coords: [22.691356443785928, 113.95051158520367] },
  { id: 'm_ne_21', category: '管理服务区域', subCategory: '企业', name: '企业NE21', coords: [22.6926208435591, 113.94991156721348] },
  { id: 'm_ne_22', category: '管理服务区域', subCategory: '企业', name: '企业NE22', coords: [22.691508597248273, 113.95326472405665] },
  { id: 'm_ne_23', category: '管理服务区域', subCategory: '企业', name: '企业NE23', coords: [22.69431466174999, 113.94525770215084] },
  { id: 'm_ne_24', category: '管理服务区域', subCategory: '企业', name: '企业NE24', coords: [22.69121729787333, 113.95136838463468] },
  { id: 'm_ne_25', category: '管理服务区域', subCategory: '企业', name: '企业NE25', coords: [22.691801955187966, 113.95205978360777] },
  { id: 'm_ne_26', category: '管理服务区域', subCategory: '企业', name: '企业NE26', coords: [22.68504255426839, 113.95353001527462] },
  { id: 'm_ne_27', category: '管理服务区域', subCategory: '企业', name: '企业NE27', coords: [22.69422668721288, 113.94893450894777] },
  { id: 'm_ne_28', category: '管理服务区域', subCategory: '企业', name: '企业NE28', coords: [22.689630904188384, 113.95225500067488] },
  { id: 'm_ne_29', category: '管理服务区域', subCategory: '企业', name: '企业NE29', coords: [22.6884938747728, 113.94654806110735] },
  { id: 'm1', category: '管理服务区域', subCategory: '企业', name: '创维集团研发中心', coords: [22.685, 113.948] },
  { id: 'm2', category: '管理服务区域', subCategory: '企业', name: '恩斯迈电子(深圳)', coords: [22.695, 113.937] },
  { id: 'm3', category: '管理服务区域', subCategory: '社区微型消防站', name: '罗租社区微型消防站', coords: [22.673, 113.927] },
  { id: 'm4', category: '管理服务区域', subCategory: '派出所', name: '石岩派出所', coords: [22.683, 113.919] },
  { id: 'm5', category: '管理服务区域', subCategory: '小学', name: '石岩公学小学部', coords: [22.686, 113.918] },
  { id: 'm6', category: '管理服务区域', subCategory: '机关单位', name: '石岩街道办事处', coords: [22.682, 113.921] },
  { id: 'm7', category: '管理服务区域', subCategory: '养老院', name: '石岩社会福利中心', coords: [22.688, 113.914] },
  { id: 'm8', category: '管理服务区域', subCategory: '敬老院', name: '石岩敬老院', coords: [22.688, 113.915] },
  { id: 'm9', category: '管理服务区域', subCategory: '游乐场', name: '石岩儿童游乐场', coords: [22.679, 113.928] },
  { id: 'm10', category: '管理服务区域', subCategory: '社康', name: '罗租社区健康服务中心', coords: [22.674, 113.928] },
  { id: 'm11', category: '管理服务区域', subCategory: '教育培训机构', name: '新东方石岩分校', coords: [22.681, 113.929] },
  { id: 'm12', category: '管理服务区域', subCategory: '街道办事处', name: '石岩街道办行政大楼', coords: [22.682, 113.921] },
  { id: 'm13', category: '管理服务区域', subCategory: '行政服务大厅', name: '石岩街道行政服务大厅', coords: [22.683, 113.921] },
  { id: 'm14', category: '管理服务区域', subCategory: '幼儿园', name: '金太阳幼儿园', coords: [22.672, 113.931] },
  { id: 'm15', category: '管理服务区域', subCategory: '社区养老设施', name: '官田社区日间照料中心', coords: [22.685, 113.916] },
  { id: 'm16', category: '管理服务区域', subCategory: '风景名胜相关-旅游景点', name: '羊台叠翠景区', coords: [22.641, 113.947] },
  { id: 'm17', category: '管理服务区域', subCategory: '医院', name: '石岩人民医院', coords: [22.689, 113.922] },
  { id: 'm18', category: '管理服务区域', subCategory: '社区工作站', name: '官田社区工作站', coords: [22.670, 113.941] },
  { id: 'm19', category: '管理服务区域', subCategory: '消防站', name: '石岩消防救援站', coords: [22.691, 113.939] },
  { id: 'm20', category: '管理服务区域', subCategory: '中学', name: '石岩公学中学部', coords: [22.685, 113.917] },
  { id: 'm21', category: '管理服务区域', subCategory: '购物相关场所', name: '岁宝百货', coords: [22.680, 113.925] },
  { id: 'm22', category: '管理服务区域', subCategory: '会展中心', name: '宝安科技会展中心', coords: [22.698, 113.785] },
  { id: 'm23', category: '管理服务区域', subCategory: '宾馆酒店', name: '维也纳国际酒店石岩店', coords: [22.683, 113.924] },
  { id: 'm24', category: '管理服务区域', subCategory: '工业园区', name: '山城工业园区', coords: [22.694, 113.945] },
  { id: 'm25', category: '管理服务区域', subCategory: '职业技术学校', name: '宝安区职业技术学校', coords: [22.684, 113.912] },
  { id: 'm26', category: '管理服务区域', subCategory: '先进制造业片区', name: '石岩先进制造重点片区', coords: [22.688, 113.940] },
  { id: 'm27', category: '管理服务区域', subCategory: '商务写字楼', name: '创维高新写字楼', coords: [22.686, 113.947] }
];
