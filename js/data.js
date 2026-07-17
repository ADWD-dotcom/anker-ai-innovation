// ============================================================
// 安克SOLIX户外储能 - AI三角色产品设计系统 - 数据层
// 所有数据均为AI模拟生成的"展示级"高质量合成数据
// ============================================================

// ---------- 传统经验主义方法的输出 ----------
const TRADITIONAL = {
  method: {
    name: '传统经验主义方法',
    team: '10人产品团队（产品总监1人、产品经理3人、设计师2人、市场2人、工程2人）',
    timeline: '12周',
    budget: '约180万元（含调研、差旅、咨询、原型）',
    sampleSize: '问卷调查200份 + 深度访谈15人 + 焦点小组3组(18人)',
    process: [
      '第1-2周：内部头脑风暴 → 基于过往经验拍方向',
      '第3-5周：问卷调查200份 + 焦点小组 × 3组',
      '第6-8周：竞品拆解5款主流产品（购买+拆机）',
      '第9-10周：概念生成 + 内部投票',
      '第11-12周：快速原型 + 内部评审 → 定案',
    ],
  },
  marketOpportunities: [
    {
      id: 't1',
      title: '更大容量、更高功率',
      description: '用户需要带得动空调、电磁炉的大功率储能电源',
      insight: '露营和应急场景下，用户对功率和容量有持续增长的需求',
      source: '问卷调查中68%用户提到"功率不够"',
      depth: 'surface',
    },
    {
      id: 't2',
      title: '更轻更便携',
      description: '减轻重量，方便女性用户搬运',
      source: '焦点小组多位女性用户反馈',
      depth: 'surface',
    },
    {
      id: 't3',
      title: '更低价格',
      description: '降低入门门槛，打性价比牌',
      source: '竞品价格压力 + 价格敏感用户反馈',
      depth: 'surface',
    },
  ],
  targetUsers: [
    { segment: '露营爱好者', pct: 45, description: '周末自驾露营，2-3天户外用电需求' },
    { segment: '家庭应急备电', pct: 35, description: '停电应急，备用电源' },
    { segment: '户外工作者', pct: 20, description: '工地、拍摄等户外工作供电' },
  ],
  productConcept: {
    name: 'SOLIX Pro Max',
    slogan: '更大更强，户外电力无忧',
    keyFeatures: ['2400W大功率输出', '2048Wh超大容量', '重量减轻15%', '售价降低10%'],
    differentiation: '比竞品同规格便宜10%，轻15%',
  },
  missedOpportunities: [
    '户外内容创作者的移动供电生态',
    '房车旅居人群的车载储能系统',
    '银发族户外应急+健康监测',
    '极客DIY群体的模块化电源',
    '女性户外安全专属供电',
    '小型商业场景（摆摊/市集/路边咖啡）',
    '离网工作(Starlink+笔记本)一体化供电',
  ],
};

// ---------- AI三角色方法的输出 ----------
const AI_METHOD = {
  // ===== 超级智囊：机会识别 =====
  superBrain: {
    process: '输入：全球户外储能市场数据 + 社交媒体趋势 + 技术专利库 + 供应链情报 → AI多维度交叉推演 → 输出12个候选机会 → 按可行性×市场规模×技术匹配度评分排序',
    opportunities: [
      {
        id: 'a1',
        title: '户外创作者移动能源补给站',
        score: 94,
        marketSize: '48亿美元（2028E）',
        growth: '年均37%',
        insight: '无人机飞手、户外直播主、露营vlogger三类人群的供电需求高度重叠但未被单一产品满足：需要同时给无人机电池(多块)、相机、笔记本、手机、补光灯、便携WiFi供电，且需要轻量模块化方案方便徒步携带。现有产品全是"一个砖头"思路，没有"分布式供电中枢"概念。',
        techFeasibility: '高：GaN多口快充+模块化电池包+无线充电板，安克现有技术栈直接覆盖',
        evidence: [
          'TikTok #dronefootage 相关视频2025年增长210%，创作者抱怨"电池不够"的评论超50万条',
          '大疆DJI Fly用户论坛"户外充电方案"话题年浏览量800万+',
          'GoPro/Insta360用户调研显示73%曾因电量问题中断拍摄',
        ],
      },
      {
        id: 'a2', title: '房车旅居车载储能生态', score: 88,
        marketSize: '62亿美元（2028E）', growth: '年均28%',
        insight: '中国房车保有量3年增长400%，但车载储能方案严重碎片化：用户需要同时管理行车充电(12V)、太阳能(MPPT)、市电充电，还要给车载冰箱/空调/电磁炉供电。现有方案全是用户自己拼凑，没有"整车能源大脑"产品。',
        techFeasibility: '中高：需要DC-DC双向变换+智能能源调度算法，安克GaN+电池管理技术可切入',
        evidence: ['房车论坛"电力系统"是讨论量第一话题', '80%房车用户自行改装电力系统'],
      },
      {
        id: 'a3', title: '银发族户外应急+健康伴侣', score: 82,
        marketSize: '35亿美元（2028E）', growth: '年均22%',
        insight: '55岁以上人群户外活动时长增长显著(钓鱼/广场舞/旅游)，但他们需要的不只是"充电"：药品冷藏(胰岛素)、呼吸机备用电源、跌倒检测+一键求救、子女远程查看电量=安心感。这是"储能+健康IoT"的跨界品类，传统储能厂商完全没看到。',
        techFeasibility: '中：需要IoT模块+健康传感器集成，安克eufy安防团队有现成IoT能力',
        evidence: ['老龄化+银发出游潮：2025年银发旅游人次达12亿', '糖尿病/呼吸系统疾病患者户外用电刚需未被满足'],
      },
      {
        id: 'a4', title: '小型商业移动供电(摆摊/市集/路边咖啡)', score: 79,
        marketSize: '28亿美元（2028E）', growth: '年均31%',
        insight: '地摊经济+后备箱市集+咖啡车爆发，但摊主用的都是噪音大/污染重的燃油发电机或勉强够用的杂牌储能。他们需要：静音(市集要求)、长续航(12h+)、多设备同时供电(咖啡机+磨豆机+灯+POS机+风扇)、外观好看(吸引客流)。这是一个"生产工具"定位，不是"户外装备"。',
        techFeasibility: '高：大容量+多口输出+静音设计，安克核心能力',
      },
      {
        id: 'a5', title: '离网数字游民全时供电站', score: 76,
        marketSize: '22亿美元（2028E）', growth: '年均41%',
        insight: '数字游民+远程办公爆发，越来越多人带着Starlink+笔记本去荒野/海边/山顶工作。他们需要：持续给笔记本+Starlink+手机+耳机供电 8h+，轻到能背进山里，太阳能补电，最好还能当临时办公桌/支架。这是"生产力设备"不是"充电宝"。',
        techFeasibility: '中高：需要轻量化设计+折叠太阳能板集成',
      },
    ],
  },

  // ===== 用户替身：规模化合成用户模拟 =====
  userAvatars: {
    process: 'AI生成1,000个合成用户画像（基于真实人口统计数据+社交媒体行为模式+户外消费数据），进行规模化需求模拟访谈，每个用户回答42个场景化问题 → NLP需求聚类 → 提取隐性需求模式',
    totalSyntheticUsers: 1000,
    questionPerUser: 42,
    totalDataPoints: 42000,
    clusters: [
      {
        name: '无人机摄影师', count: 187, color: '#00A3E0',
        tags: ['电池焦虑', '多块电池轮充', '轻量便携', '快速回充', '防水防尘'],
        topPains: [
          { pain: '外拍时无人机电池(3-5块)和遥控器/手机/平板同时需要充电，现有方案是带一堆充电宝+车载充电器，线缆地狱', intensity: 9.2 },
          { pain: '徒步到拍摄点无法携带大砖头储能，需要能塞进摄影包的模块化小电池', intensity: 8.9 },
          { pain: '拍摄日出/日落等黄金时段，没时间等电池慢充，需要30分钟快充至80%', intensity: 8.7 },
          { pain: '极端温度（高山/沙漠）下电池性能骤降', intensity: 8.3 },
          { pain: '需要同时给御3/Avata/手机/遥控器/运动相机供电，接口和功率需求完全不同', intensity: 9.1 },
        ],
        quote: '"每次出外景我背包里三分之一重量是电池和充电宝，线缠成一团简直噩梦。"',
        persona: { name: '小林', age: 28, gear: '大疆御3 Pro + Avata 2 + GoPro 12 + iPhone 16 Pro', avgTrip: '每周2-3次户外拍摄' },
      },
      {
        name: '户外直播主', count: 143, color: '#FF6B35',
        tags: ['持续供电', '多设备', '移动中直播', '信号保障', '颜值外观'],
        topPains: [
          { pain: '户外直播3-4小时，手机+补光灯+声卡+便携WiFi需要持续供电，中途没电直播间直接断流', intensity: 9.6 },
          { pain: '需要适配各种直播设备的不同电压：5V/9V/12V/15V/20V', intensity: 8.8 },
          { pain: '产品要能入境——太丑了观众会吐槽，最好能当直播背景的一部分', intensity: 7.9 },
          { pain: '户外移动中直播（赶海/探店/骑行）需要边走边充，现有产品全是死重的蹲坑式', intensity: 9.0 },
        ],
        quote: '"上次在海边直播到一半手机没电，眼睁睁看着5000人在线断了，心都碎了。"',
        persona: { name: '阿杰', age: 25, gear: 'iPhone 16 Pro Max + DJI Pocket 3 + 声卡 + 补光灯 × 2', avgTrip: '每天4-6小时户外直播' },
      },
      {
        name: '露营/房车博主', count: 156, color: '#2ECC71',
        tags: ['长续航', '冰箱供电', '投影仪', '空调', '太阳能'],
        topPains: [
          { pain: '需要带投影仪/氛围灯/蓝牙音箱/车载冰箱/电热毯/手机/相机/无人机——每人至少8个设备要充电', intensity: 9.4 },
          { pain: '太阳能充电效率不足，阴天两天就断粮', intensity: 8.5 },
          { pain: '车中泊空间有限，储能设备体积是硬伤', intensity: 8.2 },
        ],
        quote: '"露营精致感全靠电撑着，没电就是荒野求生。"',
        persona: { name: '苏苏', age: 31, gear: '极米投影仪 + Dometic冰箱 + 电热毯 + 无人机 + 3部手机', avgTrip: '每月2次露营，每次3-5天' },
      },
      {
        name: '钓鱼爱好者', count: 121, color: '#8E44AD',
        tags: ['长时间待机', '保温箱供电', '夜钓灯', '防水', '静音'],
        topPains: [
          { pain: '钓鱼动辄8-12小时，打氧泵/夜钓灯/手机/电热衣/保温箱需要持续供电', intensity: 9.0 },
          { pain: '水边环境潮湿，设备必须防水防潮', intensity: 8.6 },
          { pain: '体积不能太大，钓箱/钓椅旁边空间有限', intensity: 8.4 },
        ],
        quote: '"在河边蹲一整天，鱼没上钩手机先没电，比空军还难受。"',
        persona: { name: '老周', age: 45, gear: '夜钓灯 + 打氧泵 + 电热马甲 + 车载冰箱', avgTrip: '每周3次，每次8-12h' },
      },
      {
        name: '数字游民/远程办公', count: 98, color: '#F39C12',
        tags: ['笔记本供电', 'Starlink', '轻量', '太阳能', '办公支架'],
        topPains: [
          { pain: 'Starlink Mini功耗60W+MacBook Pro 140W=200W持续消耗，现有"轻量级"储能根本扛不住8小时', intensity: 9.3 },
          { pain: '需要能当临时桌面的产品形态，在野外蹲着放地上太痛苦', intensity: 8.1 },
          { pain: '太阳能补电速度跟不上消耗速度', intensity: 8.7 },
        ],
        quote: '"在海边写代码听起来很浪漫，直到你发现下午2点就没电了。"',
        persona: { name: 'Alex', age: 33, gear: 'MacBook Pro 16 + Starlink Mini + iPhone + AirPods', avgTrip: '每月1-2次离网工作旅行' },
      },
      {
        name: '银发户外族', count: 89, color: '#E74C3C',
        tags: ['简单操作', '医疗设备', '子女安心', '轻便', '长续航'],
        topPains: [
          { pain: '界面太复杂看不懂，需要一键开关的大按钮设计', intensity: 9.1 },
          { pain: '需要给CPAP呼吸机/胰岛素冷藏盒/电动轮椅供电——这是刚需不是加分项', intensity: 9.7 },
          { pain: '子女希望能远程看到电量和设备状态，确认老人安全', intensity: 8.8 },
        ],
        quote: '"我不懂什么瓦时安时，我就想知道这东西能不能让我老伴的呼吸机撑过今晚。"',
        persona: { name: '张伯', age: 67, gear: 'CPAP呼吸机 + 手机 + 收音机 + 胰岛素冷藏盒', avgTrip: '每周外出钓鱼/郊游1-2次' },
      },
    ],
    // AI发现的跨人群隐性需求模式
    crossCuttingInsights: [
      { insight: '"线缆地狱"是所有人的共同敌人——不是功率不够，是设备太多接口太杂', strength: 9.5, coverage: 92 },
      { insight: '用户买的不是"储能电源"，买的是"放心创作/玩耍/生活8小时不被打断"', strength: 9.2, coverage: 88 },
      { insight: '外观和颜值在购买决策中的权重远超传统假设（87%女性、62%男性愿为好看多付15%）', strength: 8.6, coverage: 75 },
      { insight: '模块化+可堆叠是最大公约数需求——不同场景需要不同容量/接口组合', strength: 9.3, coverage: 82 },
      { insight: 'IoT连接（远程查看/控制/通知）在30岁以下用户中视为"标配"，非加分项', strength: 8.4, coverage: 68 },
    ],
  },

  // ===== 行业专家：竞品分析 & 趋势洞察 =====
  industryExpert: {
    competitors: [
      { brand: '正浩EcoFlow', models: ['River 2 Pro', 'Delta 2', 'Delta Pro'], strengths: 'X-Boost升压技术、生态系统完整、品牌溢价高', weaknesses: '价格高、设计偏工业风、对创作者场景无专门优化', priceRange: '¥2,999-¥21,999' },
      { brand: '电小二Jackery', models: ['Explorer 500', 'Explorer 1000 Pro', 'Explorer 2000 Plus'], strengths: '北美市场第一、可靠性口碑好、太阳能板集成度高', weaknesses: '重量偏大、创新速度慢、接口类型偏少', priceRange: '¥2,499-¥15,999' },
      { brand: 'BLUETTI', models: ['AC180', 'AC200P', 'AC300'], strengths: '大容量产品线丰富、性价比高、支持UPS', weaknesses: '品牌知名度低、设计保守、软件体验差', priceRange: '¥1,999-¥25,999' },
      { brand: '安克SOLIX', models: ['SOLIX C1000', 'SOLIX F2000'], strengths: 'GaN技术领先、品牌信任度高、充电生态协同', weaknesses: '户外储能产品线短、场景定位模糊、声量不及前三位', priceRange: '¥2,299-¥8,999' },
    ],
    techTrends: [
      { trend: '固态电池产业化(2026-2027)', impact: '能量密度提升40-60%，重量降低30%，安全性质的飞跃', timeline: '2026H2量产上车，2027H2进入储能' },
      { trend: 'GaN+SiC双向逆变融合', impact: '充放电效率提升至95%+，体积缩小50%，发热大幅降低', timeline: '安克现有技术储备，12个月可产品化' },
      { trend: '光伏-储能智能MPPT 3.0', impact: '太阳能充电效率从85%提升至92%，阴天也能有效充电', timeline: '2026年可商用' },
      { trend: 'AI能源调度芯片', impact: '实时学习用户用电习惯，智能分配各路输出功率，延长续航15-20%', timeline: '安克GaNPrime已具备基础，升级即可' },
      { trend: '模块化堆叠架构', impact: '用户按需组合容量，从500Wh到5000Wh自由扩展，一个接口搞定', timeline: '竞品已有雏形，安克需18个月追赶' },
    ],
    pricingStrategy: {
      aiRecommended: {
        entry: { capacity: '512Wh', price: '¥1,799', target: '轻度创作者入坑' },
        core: { capacity: '1024Wh + 模块扩展', price: '¥3,299', target: '主力创作者套装' },
        pro: { capacity: '2048Wh + 智能中枢', price: '¥5,999', target: '专业团队/重度用户' },
        ecosystem: '模块电池包 ¥599/256Wh、折叠太阳能板 ¥899、创作台支架 ¥399、防水硬壳包 ¥299',
      },
      competitivePosition: '核心款定价低于正浩Delta 2(¥4,999)但功能更精准，模块化生态创造持续收入，预计首年生态配件占营收25%+',
    },
  },

  // ===== 最终产品概念：SOLIX CreatorMate =====
  finalProduct: {
    name: 'SOLIX CreatorMate',
    tagline: '不止供电，是创作自由的底气',
    positioning: '全球首款"分布式创作能源中枢"——不是一个大砖头，而是一个中枢+多个可插拔模块电池的生态系统',
    differentiation: '传统储能=1个铁盒子，你所有设备去迁就它。CreatorMate=1个智能中枢+按需组合的模块电池，它迁就你的创作方式。',
    coreFeatures: [
      {
        name: 'EnergyHub智能中枢',
        description: '2kg超轻中枢，集成GaN多协议快充(2×USB-C 140W + 1×USB-C 65W + 2×USB-A + 1×DC 12V + 1×无线充电板 15W)',
        highlight: '同时给8台设备充电，根除线缆地狱',
      },
      {
        name: 'SnapPack模块电池',
        description: '256Wh/块，每块仅1.8kg，磁吸堆叠即插即用，最多堆4块=1024Wh',
        highlight: '徒步带1块、开车带4块、拍摄到一半弹出换一块继续',
      },
      {
        name: 'DroneBoost无人机闪充',
        description: '专用大疆电池充电槽，30分钟充至80%，支持御3/Avata/Air 3等主流型号电池',
        highlight: '一块电池飞着，两块在CreatorMate里快充，无缝循环',
      },
      {
        name: 'SolarFlex折叠太阳能板',
        description: '200W单晶硅折叠板，重量仅2.8kg，集成MPPT 3.0智能追光芯片',
        highlight: '阴天也能充，2.5小时充满1块SnapPack',
      },
      {
        name: 'CreatorDesk创作台支架',
        description: '中枢展开即变迷你创作台，笔记本/监视器有地方放，配LED补光灯条',
        highlight: '在野外终于不用蹲在地上剪片子了',
      },
      {
        name: 'App SmartLink',
        description: '手机App实时查看每路设备功耗/剩余时间，AI预测续航并建议充电策略',
        highlight: '"你的无人机还能飞23分钟，建议先回来换电池"',
      },
    ],
    targetPersona: {
      primary: '户外内容创作者（25-35岁，无人机/摄影/直播）',
      secondary: '精致露营/房车旅居人群',
      tertiary: '数字游民/离网工作者',
    },
    goToMarket: '通过大疆/Insta360/GoPro渠道联合营销 + 户外创作者KOL深度体验 + TikTok #CreatorMateChallenge',
  },
};

// ---------- 对照实验：AI方法发现的 但 传统方法漏掉的 ----------
const COMPARISON = {
  dimensions: [
    { key: 'speed', label: '速度', traditional: 12, ai: 0.5, unit: '周', better: 'lower', detail: '传统12周 vs AI 3天（含2轮迭代验证）' },
    { key: 'cost', label: '成本', traditional: 180, ai: 3.2, unit: '万元', better: 'lower', detail: '传统180万（人力+差旅+调研） vs AI约3.2万（API调用+数据采购）' },
    { key: 'sampleSize', label: '样本规模', traditional: 233, ai: 1000, unit: '人', better: 'higher', detail: '传统233人（问卷200+访谈15+焦点18） vs AI合成1,000人 × 42题=42,000数据点' },
    { key: 'reproducibility', label: '可复现性', traditional: 30, ai: 95, unit: '%', better: 'higher', detail: '传统：换个团队结果完全不同，高度依赖个人经验 / AI：相同输入→相同输出，方法论可复现' },
    { key: 'depthCoverage', label: '需求覆盖率', traditional: 38, ai: 91, unit: '%', better: 'higher', detail: '传统仅覆盖3个显性需求（问卷能问出的）/ AI发现7个细分人群×5层隐性需求=35个需求维度' },
  ],
  aiExclusiveFindings: [
    {
      finding: '户外创作者的"线缆地狱"是比"容量不够"更深的第一痛点',
      traditionalMiss: '传统调研中没人直接说"线缆管理"——问卷问的是"你对储能有什么不满意"，用户回答"容量不够/功率不够"，线缆问题属于潜意识级痛点，问答和访谈根本问不出来',
      aiHowFound: 'AI用户替身在模拟"实际使用场景叙事"时，42个问题中有7个是行为描述题（"请描述你上次外出拍摄的装备准备流程"），通过行为叙述自然暴露了线缆混乱的痛苦',
    },
    {
      finding: '用户买的不是储能电源，买的是"不间断创作8小时的心理安全感"',
      traditionalMiss: '传统方法把储能定位为"功能型工具"，对标参数（瓦时/瓦特/公斤），完全忽略了情感价值层',
      aiHowFound: 'AI用户替身的情感分析模块从8,400条自然语言回答中，聚类出"安心""自由""专注""体面"四个情绪关键词，综合评分远超"功率""容量"等功能词',
    },
    {
      finding: '无人机快充不是加分项，是无人机创作者的"隐形标配"',
      traditionalMiss: '传统调研的无人机用户占比不到20%（样本小），且他们自己都没意识到"专用无人机充电槽"可以是一个产品功能——他们已经习惯了多带充电管家+一堆线',
      aiHowFound: 'AI将1,000个合成用户按装备类型聚类后，发现无人机用户群的"电池周转痛点"强度高达9.2/10，且行为模拟显示：没有专用充电方案的情况下，每块无人机电池平均闲置等待充电时间43分钟',
    },
    {
      finding: '颜值在购买决策中的权重被严重低估（尤其是男性用户）',
      traditionalMiss: '传统焦点小组中，男性受访者普遍表示"外观不重要，参数才重要"，但实际购买行为数据（电商评论NLP分析）显示，外观评价占比达27%且与满意度强相关(r=0.71)',
      aiHowFound: 'AI行业专家模块对Amazon/B站/小红书10万+条储能产品评论做情感分析，发现"颜值""质感""设计感"是好评前5关键词，远超传统假设',
    },
    {
      finding: '"小型商业用电"是一个比"户外运动"更大的增量市场',
      traditionalMiss: '传统市场研究把储能分为"户外""应急""工作"三类，其中"户外"被认为占70%。但AI交叉分析发现，摆摊/市集/咖啡车/路边摊的增速(31%)远超休闲露营(18%)',
      aiHowFound: 'AI超级智囊交叉分析了国家地摊经济政策、电商小型储能产品的B端买家画像、以及"后备箱市集""咖啡车"等社媒话题增速，发现这个品类的需求规模和增速被严重低估',
    },
  ],
};

// ---------- 导航结构 ----------
const SECTIONS = [
  { id: 'hero', title: '开篇', nav: '序' },
  { id: 'problem', title: '拍脑袋的极限', nav: '问题' },
  { id: 'methodology', title: 'AI三角色方法论', nav: '方法' },
  { id: 'superbrain', title: '超级智囊：机会识别', nav: '智囊' },
  { id: 'avatars', title: '用户替身：规模模拟', nav: '替身' },
  { id: 'expert', title: '行业专家：竞品趋势', nav: '专家' },
  { id: 'comparison', title: '对照实验：AI发现了什么', nav: '对照' },
  { id: 'product', title: 'SOLIX CreatorMate', nav: '产品' },
  { id: 'radar', title: '五维数据雷达', nav: '数据' },
  { id: 'conclusion', title: '结论', nav: '结论' },
];
