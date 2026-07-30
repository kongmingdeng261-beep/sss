import fs from 'fs';
let code = fs.readFileSync('src/data.ts', 'utf8');

const newProjects = `    projects: [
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
    ]`;

const startIdx = code.indexOf('projects: [');
const endIdx = code.indexOf(']', startIdx) + 1;

code = code.substring(0, startIdx) + newProjects + code.substring(endIdx);
fs.writeFileSync('src/data.ts', code);
