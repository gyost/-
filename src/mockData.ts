import { AppItem, Announcement, TaskItem, DailyLog, ApprovalRequest, UserProfile, ChatSession } from './types';

// Let's seed mock data with high quality local content for Mainland Connect

export const defaultProfile: UserProfile = {
  id: 'me',
  name: '张建国',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
  title: '运营总监',
  department: '运营部',
  phone: '138-1234-5678',
  email: 'jianguo.zhang@mainland.com',
  status: 'active',
  roles: ['运营总监', '信息化委会主任', '安全运行负责人']
};

export const initialProfiles: UserProfile[] = [
  {
    id: 'user_1',
    name: '荆书典',
    avatar: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=120',
    title: '董事会办公室主任',
    department: '总经理室',
    phone: '18605310278',
    email: 'shudian.jing@mainland.com',
    status: 'active',
    gender: 'male',
    departments: ['董事会办公室', '董事会', '总经理办公室', '绩效委员会']
  },
  {
    id: 'user_2',
    name: '史俊花',
    avatar: '', // 触发文字头像
    title: '党支部书记',
    department: '党支部',
    phone: '18653117279',
    email: 'junhua.shi@mainland.com',
    status: 'active',
    gender: 'female',
    departments: ['济南梅兰德水质净化有限公司', '党支部']
  },
  {
    id: 'user_3',
    name: '王书奎',
    avatar: '', // 触发文字头像
    title: '管控中心总监',
    department: '管控一体化事业部',
    phone: '18653117200',
    email: 'shukui.wang@mainland.com',
    status: 'active',
    gender: 'male',
    departments: ['管控一体化事业部']
  },
  {
    id: 'user_4',
    name: '景波',
    avatar: '',
    title: '工程总工程师',
    department: '工程服务事业部',
    phone: '15820015215',
    email: 'bo.jing@mainland.com',
    status: 'meeting',
    gender: 'male',
    departments: ['工程服务事业部']
  },
  {
    id: 'user_5',
    name: '荆涛',
    avatar: '',
    title: '采购经理',
    department: '供应部',
    phone: '18678891107',
    email: 'tao.jing@mainland.com',
    status: 'active',
    gender: 'male',
    departments: ['供应部']
  },
  {
    id: 'user_6',
    name: '宋东升',
    avatar: '',
    title: '智慧运营总监',
    department: '运营部',
    phone: '18653156815',
    email: 'dongsheng.song@mainland.com',
    status: 'active',
    gender: 'male',
    departments: ['智慧运营事业部']
  },
  {
    id: 'user_7',
    name: '方荣',
    avatar: '',
    title: '控制研发主管',
    department: '产品部',
    phone: '18653139101',
    email: 'rong.fang@mainland.com',
    status: 'active',
    gender: 'male',
    departments: ['驱动与控制事业部']
  },
  {
    id: 'user_8',
    name: '刘海英',
    avatar: '',
    title: '组织人事主管',
    department: '人力资源部',
    phone: '18653119790',
    email: 'haiying.liu@mainland.com',
    status: 'meeting',
    gender: 'female',
    departments: ['党支部', '人力资源部']
  },
  {
    id: 'user_9',
    name: '张洪霞',
    avatar: '',
    title: '双创孵化总监',
    department: '运营部',
    phone: '18653130079',
    email: 'hongxia.zhang@mainland.com',
    status: 'active',
    gender: 'female',
    departments: ['山东德风科技企业孵化器有限公司']
  },
  {
    id: 'user_10',
    name: '王小朋',
    avatar: '',
    title: '水生态检测员',
    department: '生产部',
    phone: '18678801336',
    email: 'xiaopeng.wang@mainland.com',
    status: 'leave',
    gender: 'male',
    departments: ['水资源事业部']
  },
  {
    id: 'user_11',
    name: '王小明',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120',
    title: '财务专员',
    department: '财务部',
    phone: '13922223333',
    email: 'xiaoming.wang@mainland.com',
    status: 'active',
    gender: 'male',
    departments: ['财务部']
  },
  {
    id: 'user_12',
    name: '李娜',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    title: '产品主管',
    department: '产品部',
    phone: '13644445555',
    email: 'na.li@mainland.com',
    status: 'active',
    gender: 'female',
    departments: ['产品部']
  },
  {
    id: 'user_13',
    name: '赵强',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    title: '生产品控主任',
    department: '生产部',
    phone: '13566667777',
    email: 'qiang.zhao@mainland.com',
    status: 'meeting',
    gender: 'male',
    departments: ['生产部', '工艺品质委员会']
  },
  {
    id: 'user_14',
    name: '刘洋',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
    title: 'HRBP人事专员',
    department: '人力资源部',
    phone: '13788889999',
    email: 'yang.liu@mainland.com',
    status: 'active',
    gender: 'female',
    departments: ['人力资源部', '绩效委员会']
  },
  {
    id: 'user_15',
    name: '孙立新',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120',
    title: '总经理',
    department: '总经理室',
    phone: '13300001111',
    email: 'lixin.sun@mainland.com',
    status: 'leave',
    gender: 'male',
    departments: ['总经理室', '董事会']
  }
];

export const initialApps: AppItem[] = [
  { id: 'app_1', name: '日志管理', icon: 'analytics', color: 'bg-blue-500', category: '知识管理', starred: true },
  { id: 'app_2', name: '知识库', icon: 'menu_book', color: 'bg-orange-500', category: '知识管理', starred: true },
  { id: 'app_3', name: '统计汇报', icon: 'bar_chart', color: 'bg-emerald-500', category: 'ERP', starred: true },
  { id: 'app_4', name: '工时管理', icon: 'work_history', color: 'bg-purple-500', category: '项目管理', starred: true },
  { id: 'app_5', name: '印章管理', icon: 'vpn_key', color: 'bg-sky-600', category: 'ERP', starred: true },
  { id: 'app_6', name: '智能会议室', icon: 'meeting_room', color: 'bg-cyan-500', category: '项目管理', starred: false },
  { id: 'app_7', name: '花名册', icon: 'group', color: 'bg-teal-500', category: 'ERP', starred: false },
  { id: 'app_8', name: '招聘管理', icon: 'person_add', color: 'bg-sky-500', category: 'ERP', starred: false },
  { id: 'app_9', name: '绩效量化', icon: 'assignment_turned_in', color: 'bg-blue-700', category: 'ERP', starred: false },
  { id: 'app_10', name: '排班看板', icon: 'dashboard', color: 'bg-rose-500', category: '项目管理', starred: false },
  { id: 'app_11', name: '设备巡检', icon: 'build', color: 'bg-amber-500', category: '仓库管理', starred: false },
  { id: 'app_12', name: '质量追溯', icon: 'fact_check', color: 'bg-red-500', category: '售后管理', starred: false },
  { id: 'app_13', name: '物料消耗', icon: 'inventory', color: 'bg-violet-500', category: '进销存', starred: false },
  { id: 'app_14', name: '财务入账', icon: 'receipt_long', color: 'bg-emerald-600', category: '回款管理', starred: false },
  { id: 'app_15', name: '费用报销', icon: 'payments', color: 'bg-lime-600', category: '回款管理', starred: false },
  { id: 'app_16', name: '预算核销', icon: 'account_balance_wallet', color: 'bg-yellow-600', category: '回款管理', starred: false },
  { id: 'app_17', name: '客户关系追踪', icon: 'assignment', color: 'bg-pink-500', category: 'CRM', starred: false },
  { id: 'app_18', name: '销售线索跟进', icon: 'trending_up', color: 'bg-indigo-500', category: '销售管理', starred: false },
  { id: 'app_19', name: '客户满意度评测', icon: 'thumb_up', color: 'bg-teal-600', category: '客户管理', starred: false },
  { id: 'app_20', name: '合同订单归档', icon: 'description', color: 'bg-rose-600', category: '订单管理', starred: false },
  { id: 'app_21', name: '采购补货单', icon: 'shopping_cart', color: 'bg-blue-600', category: '进销存', starred: false },
  { id: 'app_22', name: '出库备货调拨', icon: 'local_shipping', color: 'bg-amber-600', category: '仓库管理', starred: false },
  { id: 'app_23', name: '售后退换受理', icon: 'support_agent', color: 'bg-cyan-600', category: '售后管理', starred: false },
  { id: 'app_24', name: '应收及应付款表', icon: 'paid', color: 'bg-emerald-700', category: '回款管理', starred: false }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: 'ann_1',
    title: '《考勤及请休假管理工作细则》更新通知',
    content: '为规范公司考勤制度，提升协同效率，自2026年6月1日起对请休假申请、审批流及打卡考勤做重新界定。请各位员工在使用“大陆通”系统审批办理栏目时注意最新的分类提报，相关提报文件可前往考勤文档库查询。',
    category: '重要',
    time: '2026-06-01 15:36:32',
    publisher: '行政管理部 - 刘洋',
    pinned: true,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    attachments: [
      {
        name: '《2026年考勤及请休假管理工作细则(修订版)》.pdf',
        size: '1.8 MB',
        url: '#'
      },
      {
        name: '请休假提报分类及审批流示意图.png',
        size: '920 KB',
        url: '#'
      }
    ]
  },
  {
    id: 'ann_4',
    title: '关于2026年端午节放假安排及节日安全防范通知',
    content: '根据国家法定假期规定，现将我司端午节放假安排通知如下：2026年6月19日至6月21日放假，共3天。6月22日（星期一）正常上班。请各部门妥善安排好值班和安全、防火、防盗工作。特别强调，请离岗人员离开前，确认切断设备电源、关闭门窗、锁好柜锁，祝大家端午安康！',
    category: '行政',
    time: '2026-06-02 09:00:00',
    publisher: '行政管理部 - 刘洋',
    pinned: true,
    attachments: [
      {
        name: '2026年端午节期间车间及值班人员排班表.xlsx',
        size: '124 KB',
        url: '#'
      }
    ]
  },
  {
    id: 'ann_2',
    title: '关于开展生产质量管理体系（QMS）评测的通知',
    content: '为了落实本季度生产品控体系的要求，全体生产部成员及品测工程团队需在6月10日前在数字化知识库中共同学习《最新品控QMS细则V2.1版》，并参加線上质量安全测试。测试分数将纳入月度绩效考核，请大家尽早登录并进行线上学习。',
    category: '学习',
    time: '2026-05-29 14:31:13',
    publisher: '生产部 - 赵强',
    pinned: false,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
    attachments: [
      {
        name: '《生产管理规范化QMS质量参考手册V2.1》.pdf',
        size: '4.2 MB',
        url: '#'
      }
    ]
  },
  {
    id: 'ann_3',
    title: '关于2026-04号行政决议：各层级部门架构合并通告',
    content: '经总经理室审议批准，决定并建数字资产运营中心与产品运营协调室，组建统一的“运营部”，任命张建国为运营部总监。各关联系统的访问权及协同审批流均已在今日“大陆通”工作台内对应并调整完毕。',
    category: '行政',
    time: '2026-05-26 08:23:31',
    publisher: '总经理室 - 孙立新',
    pinned: false
  },
  {
    id: 'ann_5',
    title: '关于公司信息化基础设施及核心网络维护的通知',
    content: '为了提高网络服务质量及大陆通中台系统稳定性，信息技术部将于2026年6月5日（本周五）22:00 至 6月6日（周六）04:00 对核心网络设备和机房UPS进行例行安全排查及固件升级。维护期间，部分内部系统服务可能出现瞬时闪断，请各部门同仁知悉、妥善安排工作并进行备份。',
    category: '通知',
    time: '2026-06-03 10:00:00',
    publisher: '信息技术部 - 曾科',
    pinned: false
  }
];

export const initialTasks: TaskItem[] = [
  {
    id: 'task_1',
    title: '审核财务部一季度差旅支出报销单',
    description: '审阅张华组报销的差旅标准及明细，涉及金额 4,520 元，需核对原始凭证拍照附件',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-06-05'
  },
  {
    id: 'task_2',
    title: '完善Q3智慧运营规划框架',
    description: '撰写运营部门关于全员数字工作台“大陆通”的应用落地计划，提交总经办讨论',
    status: 'doing',
    priority: 'medium',
    dueDate: '2026-06-10'
  },
  {
    id: 'task_3',
    title: '组织下午14:30生产部门协同会议',
    description: '沟通新一期生产品控和QMS检测系统的打通事项，赵强等参加。已订3号会议室',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-06-03'
  },
  {
    id: 'task_4',
    title: '完成系统多模块测试联调',
    description: '已经配合总经办和各个研发线确认了花名册卡片及审批状态同步的交互性能，效果良好',
    status: 'done',
    priority: 'low',
    dueDate: '2026-06-02'
  }
];

export const initialLogs: DailyLog[] = [
  {
    id: 'log_1',
    author: '李娜',
    authorTitle: '产品主管',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    type: 'daily',
    date: '2026-06-02',
    content: {
      done: '1. 整理了“大陆通”系统审批工作流与花名册联动的产品说明文档。\n2. 完成了对协作消息中心多端通知逻辑的中期设计评审。',
      todo: '1. 与研发负责人对接，优化审批单在移动端适配折叠展现方式。\n2. 产出“数智决策大屏”销售、运营、考勤仪表盘的多维交互图表线稿。',
      problems: '需要财务审批提报多增加一个关于具体报销类型是否归属项目成本的单选项字段，明天和王小明沟通。'
    },
    likes: 8,
    likedByMe: false,
    comments: [
      { id: 'lc_1', author: '张建国', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120', text: '做的很好，产品端考虑的很周到，和各部门的对接我会在例会中帮着推进！', time: '昨天 18:22' }
    ]
  },
  {
    id: 'log_2',
    author: '王小明',
    authorTitle: '财务专员',
    authorAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120',
    type: 'weekly',
    date: '2026-05-29',
    content: {
      done: '1. 完成了5月第四周全部部门差旅与印章业务的报账录入，并对超支申请做了单独加签说明。\n2. 解决印章管理业务中的超期返还计费账单异常，挽回资产损失。',
      todo: '1. 筹划6月初的半年度税务核实和合规自查排期。\n2. 优化公司月度利润和支出的可视化大屏报表。',
      problems: '部分业务员对于提报报销的附件清晰度不足，导致财务审核反复退回，建议应用列表内置拍单引导说明。'
    },
    likes: 3,
    likedByMe: true,
    comments: []
  },
  {
    id: 'log_3',
    author: '赵强',
    authorTitle: '生产品控主任',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    type: 'daily',
    date: '2026-06-02',
    content: {
      done: '1. 完成了生产车间二线一整天的质量定点巡检，排除两个传感器告警隐患。\n2. 召集二班、三班组长现场宣讲最新下发的QMS管理细则，要求对品检单做实时输入。',
      todo: '1. 明日计划联合IT部门进行设备自动化上报数据的对接，确保统计汇报可直接获取真实数据。\n2. 与班组讨论由于端午假期引发的局部调休或轮班方案。',
      problems: '二车间的2号智能数据采集终端偶发触屏不灵敏，已联系设备运营和厂家报修。'
    },
    likes: 5,
    likedByMe: false,
    comments: [
      { id: 'lc_2', author: '刘洋', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120', text: '排班如有变动，请在大陆通中尽早发布排班公示并报备给我哦！', time: '2026-06-02 19:40' }
    ]
  }
];

export const initialApprovals: ApprovalRequest[] = [
  {
    id: 'apr_1',
    applicant: '李娜',
    applicantAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    type: 'leave',
    typeName: '请假申请',
    details: '事由: 年休假调休。预计天数: 2.5天。休假时间自2026-06-04至2026-06-06。期间工作由李小娟代收跟进，已做好工作平稳交接。',
    time: '2026-06-03 08:30:00',
    status: 'pending',
    amount: '2.5天'
  },
  {
    id: 'apr_2',
    applicant: '王小明',
    applicantAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120',
    type: 'expense',
    typeName: '费用报销',
    details: '事由: 广州差旅客户拜访、餐饮及两晚中档酒店。票据编号: GZ20260529。均按公司最高标准折返，实报实销。',
    time: '2026-06-02 16:45:10',
    status: 'pending',
    amount: '3,850元'
  },
  {
    id: 'apr_3',
    applicant: '赵强',
    applicantAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    type: 'stamp',
    typeName: '用印申请',
    details: '用印内容: 针对珠海特区物料供应商的年度供需补充框架协议。用印类别: 公司公章。需要双份签约。协议已通过法务常规预审。',
    time: '2026-06-02 10:15:24',
    status: 'approved',
    amount: '补充框架协议'
  },
  {
    id: 'apr_4',
    applicant: '刘洋',
    applicantAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
    type: 'overtime',
    typeName: '加班审批',
    details: '加班原因: 开展月度全员入职花名册审核、社保代缴公积金清算及系统结转核查。时间: 2026-06-02 18:30至21:30。预计3小时。',
    time: '2026-06-02 09:00:21',
    status: 'rejected',
    amount: '3.0小时'
  }
];

export const initialChats: ChatSession[] = [
  {
    id: 'chat_1',
    contact: initialProfiles[1], // 李娜
    unread: true,
    messages: [
      { id: 'm1_1', senderId: 'user_2', senderName: '李娜', senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120', text: '张总，我刚才在系统里提交了明天下午休假的请假单，劳烦您下午抽空在审批栏目里过一下。', time: '08:31' },
      { id: 'm1_2', senderId: 'user_2', senderName: '李娜', senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120', text: '还有关于Q3运营计划的几项调整意见，我也附在我的今日日志总结里啦！😊', time: '08:32' }
    ]
  },
  {
    id: 'chat_2',
    contact: initialProfiles[0], // 王小明
    unread: false,
    messages: [
      { id: 'm2_1', senderId: 'me', senderName: '张建国', senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120', text: '小明，上周给各组申请的物料补贴发放了吗？', time: '昨天 17:10' },
      { id: 'm2_2', senderId: 'user_1', senderName: '王小明', senderAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120', text: '张总，已经全部做账打卡发下去啦，对应的报账明细和凭单已经挂在“费用报销”审批流里，也抄送给您和总经办了。', time: '昨天 17:15' }
    ]
  },
  {
    id: 'chat_3',
    contact: initialProfiles[2], // 赵强
    unread: false,
    messages: [
      { id: 'm3_1', senderId: 'user_3', senderName: '赵强', senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120', text: '张总，下午的研讨会我们带了纸质细则，您可以在2:30提前到达3号会议室吗？技术人员也来。', time: '10:00' },
      { id: 'm3_2', senderId: 'me', senderName: '张建国', senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120', text: '没问题，我处理完手头这件事就过去。大家准备好投屏数据和大屏上的产出统计。', time: '10:05' }
    ]
  }
];

export const initialKnowledgeBase = [
  {
    id: 'kb_1',
    title: '大陆通系统用户指南与操作手册',
    category: '员工规范',
    readCount: 1240,
    time: '2026-05-10',
    content: `## 欢迎使用 大陆通 企业数字化工作台\n\n本系统致力于解决企业内部管理和生产协同的线上化难题。以下是各子板块的使用引导：\n\n### 1. 数据大屏\n可实时观察企业的生产效能、员工任务、审批通过率和业务分布指标。支持图表联动及各时间轴切换。\n\n### 2. 人事与审批管理\n- 新增审批：用户可于“审批办理”处直接发起假期、用印、报销或加班等流程申请。\n- 批复权限：主管可在办理面板中一键审批同意或执行驳回，审核通过后流转至下一级。\n\n### 3. 工作日志与消息协作\n- 日志记录：每天或每周工作完成后可随时在“日志分享”内公开发布您的心得与下一步规划，支持组内同事发表评论、点赞互动。\n- 日程表：包含轻量级的日程看板。您可通过点击日历日期安排特定任务，并用看板流（等候、进行中、已结束）来进行跟踪。`
  },
  {
    id: 'kb_2',
    title: '财务部差旅报销与限额判定规定 (2026版)',
    category: '财务制度',
    readCount: 852,
    time: '2026-04-15',
    content: `## 大陆数字化差旅费用管理细则\n\n为了保障公司资金高效利用，本细则自2026年起开始实行。\n\n### 1. 差旅类别及标准一览表\n- 一类城市（北京、上海、广州、深圳、杭州等）：住宿标准上限为 **500元/夜**；伙食补贴为 **80元/天**。\n- 二类城市（各省会城市、计划单列市等）：住宿标准上限为 **350元/夜**；伙食补贴为 **60元/天**。\n- 三类城市（其他市、县级）：住宿标准上限为 **240元/夜**；伙食补贴为 **50元/天**。\n\n### 2. 报审流程及发票上传规范\n1. 所有发票和支付凭证拍照时需确保条形码/二维码无反光现象。\n2. 在大陆通的“审批办理”中选择“费用报销”类别并如实填写大写金额、拜访客户和日期段。\n3. 所有款项在批复通过之日起 5 个工作日内发放到指定账户。`
  },
  {
    id: 'kb_3',
    title: '生产质量管理体系 QMS 检测方案细则 2.1版',
    category: '安全与质检',
    readCount: 561,
    time: '2026-05-25',
    content: `## 生产质量管理体系（QMS）落地检测案\n\n### 1. 品检频次规范\n- 一线产出点：生产前 30 分钟进行全项工艺首检；每隔 **2小时** 进行在线工艺巡抽检；每日下班前完成对成品的质检封装。\n- 二线及仓储：由品控主任每天不定时对出入库物料至少抽检 **10%** 批次大样。\n\n### 2. 异常告警响应等级及链条\n- **三级异常（黄色告警）**：巡检员单点报错。需限时 1 小时内现场修复或调优。\n- **二级异常（橙色告警）**：同批次产品超 3% 不合规。需当面通报车间主管和品控主任（赵强），并在大屏设备检测处录入故障源。\n- **一级异常（红色告警）**：产品大批量异常。需当场关停对应流水线，由品控部和总经室一同签发排障复工决定。`
  }
];
