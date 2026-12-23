'use strict';

/* ==========================================================================
   可一键修改的招生联系配置 (上线前仅需修改此处，全站自动同步)
   ========================================================================== */
const SITE_CONFIG = {
  teacherName: '李老师',
  teacherTitle: '主理人 · 硬笔卷面提分与软笔正脉导师',
  city: '深圳',
  wechatId: 'LiCalligraphy_SZ', // ← 请替换为李老师真实微信号
  phone: '138-0000-0000',       // ← 请替换为李老师真实手机号
  studioAddress: '深圳 · 精品小班私塾（预约后发送精准定位）',
  serviceHours: '每日 09:00 – 21:30（微信随时留言，课后逐一回复）',
  qrImage: '',                  // ← 可填入二维码相对路径，例如 './assets/teacher-qr.jpg'
  audioTargetVolume: 0.45
};

/* ==========================================================================
   课程 10 节课进阶数据（来自 copy-blueprint.json）
   ========================================================================== */
const ROADMAP_PHASES = [
  {
    lessonsRange: '第 1 – 3 课',
    phaseHard: '第一阶段 · 破局立规',
    themeHard: '四维诊断 · 极速控笔 · 根除三大卷面顽疾',
    summaryHard: '先止血，再立骨。精准定位发力误区与失分习惯，3 节课先让卷面立刻变干净。',
    phaseSoft: '第一阶段 · 正脉筑基',
    themeSoft: '悬腕执笔 · 篆隶养锋 · 告别江湖描涂习气',
    summarySoft: '取法乎上，从第一笔确立名家正脉发力与中锋线条质感，让零基础起步即高格调。',
    lessons: [
      {
        num: '01',
        titleHard: '四维入学诊断 × 握笔控笔重构',
        hard: '拍摄留存初始卷面档案；纠正捏死笔、挡视线、勾手腕三大坏习惯，建立轻松持久的考场发力姿势。',
        titleSoft: '正脉执笔定势 × 悬腕中锋发力',
        soft: '确立正脉执笔与悬腕发力，感受中锋行笔的纸墨阻力，告别描涂僵硬感。'
      },
      {
        num: '02',
        titleHard: '核心基本笔画 × 利落起收笔',
        hard: '攻克横、竖、撇、捺、折、钩六大高频主笔，消除笔画软塌、拖尾与毛躁感，单字立刻显精神。',
        titleSoft: '篆隶筑基笔法 × 藏锋提按律动',
        soft: '篆隶筑基笔法训练，掌握藏锋、起笔、行笔与收锋的提按律动，线条由虚变实。'
      },
      {
        num: '03',
        titleHard: '考场占格铁律 × 卷面止损法则',
        hard: '确立「占格三分之二」「错字一横轻改」考场规范，彻底消灭出格、黑墨团与字距挤压。',
        titleSoft: '经典名碑读帖 × 单字空间塑形',
        soft: '经典碑帖单字读帖方法，训练「看透一字再落笔」的精准空间观察力。'
      }
    ]
  },
  {
    lessonsRange: '第 4 – 7 课',
    phaseHard: '第二阶段 · 结构生骨',
    themeHard: '高频偏旁 · 间架黄金比例 · 字字端庄清秀',
    summaryHard: '掌握覆盖 85% 中高考常用字的偏旁与结构公式，举一反三，练会一个规律写好一类字。',
    phaseSoft: '第二阶段 · 五体生骨',
    themeSoft: '魏晋清骨 · 笔意贯通 · 领悟名家结构美学',
    summarySoft: '循赵振五体正脉拆解楷行结构与墨色韵律，让每一字既有古法法度，又见书卷灵气。',
    lessons: [
      {
        num: '04',
        titleHard: '高频左偏旁精讲 × 左右穿插避让',
        hard: '拆解单人旁、三点水、木字旁、言字旁等考场高频偏旁，解决左右分家、字形松散问题。',
        titleSoft: '魏晋楷法拆解 × 主次穿插留白',
        soft: '楷书经典结构拆解，理解左右部件的主次呼应与留白呼吸。'
      },
      {
        num: '05',
        titleHard: '上下与包围结构 × 中宫收紧法则',
        hard: '攻克字头、字底与半包围结构，学会「中宫收紧、主笔舒展」，让字形挺拔有气质。',
        titleSoft: '由静入动立骨 × 楷行牵丝映带',
        soft: '由静入动，体会楷行之间的牵丝映带与重心平衡之美。'
      },
      {
        num: '06',
        titleHard: '中高考 100 高频易错/难写字突击',
        hard: '针对语文作文高频词与古诗文默写易错难写字集中精练，既保卷面清雅，又堵错别字扣分口。',
        titleSoft: '名家五体互参 × 篆隶楷行融通',
        soft: '名家五体对比临创，打通篆隶雄浑与楷行灵动的笔意衔接。'
      },
      {
        num: '07',
        titleHard: '行气与基准线 × 告别「忽大忽小」',
        hard: '从单字跃迁至词句成行，训练横线答题卡与方格作文纸双模式「中心线拉齐」技巧。',
        titleSoft: '字组行气经营 × 枯润墨色节奏',
        soft: '字组行气训练，掌握大小错落、墨色枯润与节奏起伏。'
      }
    ]
  },
  {
    lessonsRange: '第 8 – 10 课',
    phaseHard: '第三阶段 · 考场封卷',
    themeHard: '提速疾书 · 真题实战 · 同篇对比验收',
    summaryHard: '把好字真正写进限时考场！不降速、不变形，形成长期稳固的书写肌肉记忆。',
    phaseSoft: '第三阶段 · 章法起飞',
    themeSoft: '行草笔势 · 落款用印 · 独立幅面精品创作',
    summarySoft: '告别只会写单字，完成从临摹到完整宣纸幅面作品的跨越，参展参赛落笔即惊艳。',
    lessons: [
      {
        num: '08',
        titleHard: '快写不乱 × 行楷连带提速秘诀',
        hard: '攻克「慢写好看、快写散架」核心痛点，融入实用微行楷笔势，速度提升 30% 依然清秀工整。',
        titleSoft: '行草使转启蒙 × 气脉流畅提速',
        soft: '行草笔势启蒙与节奏提速，让线条充满流畅生机与文人书卷气。'
      },
      {
        num: '09',
        titleHard: '全真答题卡 × 作文与主观题限时模拟',
        hard: '还原中高考真实作文格与文理主观题答题区，限时书写并由李老师模拟阅卷老师现场打分精批。',
        titleSoft: '条屏斗方章法 × 落款用印布局',
        soft: '条屏、斗方、册页完整章法布局实操，学习落款、用印与整体气象营造。'
      },
      {
        num: '10',
        titleHard: '脱胎换骨验收 × 个人成长档案封卷',
        hard: '重写第 1 课同一篇真题样本，前后并排装帧成个人蜕变档案，定制考前「每天10分钟防反弹」轻巩固方案。',
        titleSoft: '结业幅面创作 × 名家体系进阶规划',
        soft: '独立创作一期结业精品作品，名家体系点评留念，规划下一阶段进阶与参展路径。'
      }
    ]
  }
];

/* ==========================================================================
   江苏名家赵振 · 五体高清真迹数据（10 件实测作品，来自 works-manifest.json）
   ========================================================================== */
const SCRIPTS_META = {
  all: {
    kicker: '五体兼善 · 篆隶楷行草十件高清展品',
    title: '从金文篆隶之厚重，至魏晋楷行草之清逸',
    desc: '点击上方「篆 · 隶 · 楷 · 行 · 草」印章即可专注细赏各体真迹，轻触任意作品展开全屏高清灯箱缩放品鉴笔墨细节。',
    benefit: '五体正脉并行筑基：以篆隶养中锋定力，以楷行立端庄筋骨，以草书开章法气度，从第一笔远离民间习气。'
  },
  zhuan: {
    kicker: '篆书 · 玉箸金石 · 金文古雅',
    title: '藏锋抱朴，养中锋定力之根',
    desc: '婉通圆劲，如折钗股。赵振篆书熔铸两周金文与秦汉气象，线条匀净饱满、内含筋骨，在古雅静穆间见清朗秩序。',
    benefit: '从根源练就「中锋用笔」与沉稳控笔定力，手不飘、笔不浮，是一切书体厚重质感的源头。'
  },
  li: {
    kicker: '隶书 · 汉碑气象 · 朴茂雄强',
    title: '蚕头燕尾，开疏朗开阔之境',
    desc: '古拙雄浑而不失灵动，波磔舒展、方圆兼济。一横一捺皆具节奏呼吸，尽显汉代名碑的大度与庙堂之气。',
    benefit: '极速建立「提按顿挫」发力觉知，打开字形格局，让孩子下笔大气舒展、绝不拘谨小气。'
  },
  kai: {
    kicker: '楷书 · 魏晋清骨 · 晋唐正脉',
    title: '端严清峻，立间架结构之法',
    desc: '上溯钟繇、王羲之魏晋小楷正脉，点画精微交代分明，结体清拔俊逸、静气扑面，既有法度森严，又见书卷清风。',
    benefit: '楷书是硬笔与软笔的共同脊梁。以高古楷法立骨，既能反哺考场硬笔清秀工整，又能涵养沉静专注力。'
  },
  xing: {
    kicker: '行书 · 晋韵流风 · 米王遗韵',
    title: '行云流水，得从容书卷之气',
    desc: '熔炼米芾爽利刷字之势与王铎跌宕涨墨之韵，墨色枯润相生、章法疏密得宜，宛若宋画烟云舒卷自如。',
    benefit: '贯通实用快写与艺术创作的桥梁——让孩子既能在考场从容疾书，又能写出洒脱俊雅的文人行书作品。'
  },
  cao: {
    kicker: '草书 · 写心见象 · 国展进京展风貌',
    title: '气脉奔涌，展纵横章法之魂',
    desc: '使转精到、盘旋纵横而不失法度，大开大合间尽现「写心见象」的抒情张力与当代青年名家的锋芒气度。',
    benefit: '打开高阶审美天花板，培养章法全局观、节奏感与艺术表现力，让高阶创作惊艳四座。'
  }
};

const WORKS_DATA = [
  {
    id: 'zhuan-1',
    script: '篆',
    scriptKey: 'zhuan',
    title: '篆书《金甬·玉鈌》七言联',
    excerpt: '金甬對酒永今夕，玉鈌作佩猶古人',
    year: '2024 · 甲辰春月',
    format: '七言对联 · 纸本',
    dimensions: '七言联 · 甲辰新作',
    description: '取法两周金文与大篆正脉，用笔苍劲浑厚而兼含飞白意趣，线条圆融中见方折骨力；结体疏密相生、古拙奇肆，配以清雅灵动的行书释文边款，尽显溯源文字本真的深厚功底。',
    file: './assets/works/zhuan-1.jpg',
    width: 1080,
    height: 3080
  },
  {
    id: 'zhuan-2',
    script: '篆',
    scriptKey: 'zhuan',
    title: '篆书《小雨·长虹》七言联',
    excerpt: '小雨藏山客坐久，長江接天帆到遲',
    year: '2026 · 丙午秋月',
    format: '七言对联 · 江苏省美术馆「写心见象」展品',
    dimensions: '180cm × 24cm × 2',
    description: '2026年江苏省美术馆个展精选力作。通篇以清雅修长之篆法入笔，中锋行笔沉着痛快，起收自然不作雕饰，墨色枯润交错间流露江南文人清旷诗意。',
    file: './assets/works/zhuan-2.jpg',
    width: 572,
    height: 1438
  },
  {
    id: 'li-1',
    script: '隶',
    scriptKey: 'li',
    title: '隶书《天生·鼎铭》七言联',
    excerpt: '天生萬寶無窮極，鼎銘百言紀子孫',
    year: '2024 · 甲辰春月',
    format: '七言对联 · 纸本',
    dimensions: '七言联 · 甲辰新作',
    description: '深得汉代摩崖与名碑神髓，横画波磔舒展而收放有度，撇捺间如刀斫斧劈、朴茂雄强；章法疏朗豁达，字字独立成势又上下呼应。',
    file: './assets/works/li-1.jpg',
    width: 1080,
    height: 3098
  },
  {
    id: 'li-2',
    script: '隶',
    scriptKey: 'li',
    title: '隶书《春酒·古书》七言联',
    excerpt: '春酒壹尊猶存生趣，古書千本以盡天年',
    year: '2026 · 丙午夏月',
    format: '七言对联 · 江苏省美术馆「写心见象」展品',
    dimensions: '180cm × 25cm × 2',
    description: '2026年江苏省美术馆「写心见象」个展代表作。结字宽博平正而不失灵动，点画沉实凝练，蚕头燕尾含蓄古雅，法度森严而又温润如玉。',
    file: './assets/works/li-2.jpg',
    width: 572,
    height: 1438
  },
  {
    id: 'kai-1',
    script: '楷',
    scriptKey: 'kai',
    title: '小楷《清代芭蕉题画诗六首》',
    excerpt: '天涯曾聽雨瀟瀟……錄清代芭蕉題畫詩六首',
    year: '2020 · 庚子初夏',
    format: '小楷立轴 · 仿古宣纸本',
    dimensions: '小楷精品（全国楷书年展百强风貌）',
    description: '上溯钟繇、王羲之魏晋小楷正脉，兼融晋唐写经之清逸。点画精微锋锐、起承转合交代清晰，行气贯通如清泉流石，堪称学习正楷结构与卷面章法的极佳范本。',
    file: './assets/works/kai-1.jpg',
    width: 1280,
    height: 1755
  },
  {
    id: 'kai-2',
    script: '楷',
    scriptKey: 'kai',
    title: '楷书《瓜果题画诗五首》',
    excerpt: '朱彈星丸粲日光，綠瓊枝散小香囊……',
    year: '2024 · 甲辰暮春',
    format: '中楷小品 · 仿古宣纸本',
    dimensions: '中楷立轴 · 甲辰新作',
    description: '字距从容、行距明朗，笔画干净利落、筋骨内含，在端庄规范的楷法之中洋溢生动文人书卷气，精致优雅且颇具行意。',
    file: './assets/works/kai-2.jpg',
    width: 1080,
    height: 1592
  },
  {
    id: 'xing-1',
    script: '行',
    scriptKey: 'xing',
    title: '行书《宋人诗二首》',
    excerpt: '一擔乾柴古渡頭……羅雀門庭無俗駕',
    year: '2023 · 癸卯春月',
    format: '行书横幅斗方 · 泥金笺',
    dimensions: '横幅斗方 · 癸卯精作',
    description: '熔炼米芾爽利刷字之势与王铎跌宕涨墨之韵，书于沉静泥金仿古笺上。大小错落自然生发，轻重提按节奏鲜明，于平正安静中流露峻拔俊逸气象。',
    file: './assets/works/xing-1.jpg',
    width: 1080,
    height: 806
  },
  {
    id: 'xing-2',
    script: '行',
    scriptKey: 'xing',
    title: '行书《松窗·兰畹》六言联',
    excerpt: '松窗翠繞凌雲久，蘭畹香清得露多',
    year: '2024 · 甲辰春月',
    format: '六言对联 · 仿古笺本',
    dimensions: '六言联 · 甲辰新作',
    description: '大字行书对联，用笔饱满雄浑、力透纸背，墨色浓淡枯湿层次丰富。字势开合跌宕却重心稳固，如苍松偃盖、幽兰含露，展现极强的笔锋控驭力。',
    file: './assets/works/xing-2.jpg',
    width: 1080,
    height: 3184
  },
  {
    id: 'cao-1',
    script: '草',
    scriptKey: 'cao',
    title: '草书《张祜诗一首》',
    excerpt: '张祜诗一首 · 大草中堂',
    year: '2023 · 癸卯深秋',
    format: '大草中堂 · 纸本',
    dimensions: '大草立轴 · 癸卯精作',
    description: '赵振最擅大草，此作以明清大草气势为骨架，融黄庭坚开张矛盾空间与张旭、怀素使转连带技法。线条疾涩顿挫、布白疏密骤变而气象浑成，尽得心手双畅之境。',
    file: './assets/works/cao-1.jpg',
    width: 1080,
    height: 2176
  },
  {
    id: 'cao-2',
    script: '草',
    scriptKey: 'cao',
    title: '草书《文徵明诗》四条屏',
    excerpt: '新霜正凛冽……2026江苏省美术馆个展条屏力作',
    year: '2026 · 丙午秋月',
    format: '草书四条屏 · 江苏省美术馆「写心见象」展品',
    dimensions: '八尺四条屏 · 2026个展力作',
    description: '2026年12月江苏省美术馆「写心见象」个展压轴条屏之一。四屏连贯如江河奔涌，取法明清之势而不失晋唐宋元内蕴，古法与自我浑然相融。',
    file: './assets/works/cao-2.jpg',
    width: 1080,
    height: 914
  }
];

/* ==========================================================================
   工具函数：剪贴板复制（兼容微信内置浏览器 / iOS Safari）与轻提示 Toast
   ========================================================================== */
let toastTimer = null;

function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  requestAnimationFrame(() => {
    toastEl.classList.add('is-visible');
  });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
    setTimeout(() => {
      if (!toastEl.classList.contains('is-visible')) {
        toastEl.hidden = true;
      }
    }, 280);
  }, 2800);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-9999px';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  ta.setSelectionRange(0, text.length);

  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

/* ==========================================================================
   1. 同步 SITE_CONFIG 至页面联系卡片
   ========================================================================== */
function hydrateSiteConfig() {
  const nameEl = document.getElementById('cfgTeacherName');
  const titleEl = document.getElementById('cfgTeacherTitle');
  const wechatEl = document.getElementById('cfgWechatId');
  const phoneLink = document.getElementById('cfgPhoneLink');
  const addrEl = document.getElementById('cfgStudioAddress');
  const hoursEl = document.getElementById('cfgServiceHours');
  const qrBox = document.getElementById('teacherQrBox');

  if (nameEl) nameEl.textContent = SITE_CONFIG.teacherName;
  if (titleEl) titleEl.textContent = SITE_CONFIG.teacherTitle;
  if (wechatEl) wechatEl.textContent = SITE_CONFIG.wechatId;
  if (phoneLink) {
    phoneLink.textContent = SITE_CONFIG.phone;
    phoneLink.href = 'tel:' + SITE_CONFIG.phone.replace(/[^\d+]/g, '');
  }
  if (addrEl) addrEl.textContent = SITE_CONFIG.studioAddress;
  if (hoursEl) hoursEl.textContent = SITE_CONFIG.serviceHours;

  if (qrBox) {
    if (SITE_CONFIG.qrImage) {
      qrBox.innerHTML = `<img src="${SITE_CONFIG.qrImage}" alt="长按识别添加${SITE_CONFIG.teacherName}微信" loading="lazy">`;
    } else {
      qrBox.innerHTML = `
        <div class="qr-seal-card">
          <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
            <rect x="4" y="4" width="56" height="56" rx="6" fill="none" stroke="#A82424" stroke-width="2"/>
            <rect x="9" y="9" width="46" height="46" rx="3" fill="rgba(168,36,36,0.06)" stroke="#A82424" stroke-width="1" stroke-dasharray="3 2"/>
            <text x="32" y="29" text-anchor="middle" font-size="13" font-family="Songti SC, STSong, SimSun, serif" fill="#A82424" font-weight="700">微信</text>
            <text x="32" y="46" text-anchor="middle" font-size="13" font-family="Songti SC, STSong, SimSun, serif" fill="#A82424" font-weight="700">问诊</text>
          </svg>
          <span class="qr-seal-title">添加 ${SITE_CONFIG.teacherName} 微信 · 发作业免费红笔诊断</span>
          <span class="qr-seal-sub">点击下方「一键复制」或替换为真实微信二维码图片</span>
        </div>
      `;
    }
  }

  document.querySelectorAll('[data-copy-wechat]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(SITE_CONFIG.wechatId);
      if (ok) {
        showToast(`已复制${SITE_CONFIG.teacherName}微信号：${SITE_CONFIG.wechatId}，去微信粘贴添加即可`);
      } else {
        showToast(`请手动复制微信号：${SITE_CONFIG.wechatId}`);
      }
    });
  });
}

/* ==========================================================================
   2. 动态中高考倒计时（自动计算最近一届 6月7日高考 & 6月26日中考）
   ========================================================================== */
function initExamCountdown() {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  function getNextTarget(monthZeroBased, day) {
    let year = todayStart.getFullYear();
    let target = new Date(year, monthZeroBased, day);
    if (target.getTime() < todayStart.getTime()) {
      year += 1;
      target = new Date(year, monthZeroBased, day);
    }
    const diffDays = Math.ceil((target.getTime() - todayStart.getTime()) / 86400000);
    return { year, diffDays };
  }

  const gaokao = getNextTarget(5, 7);   // June 7
  const zhongkao = getNextTarget(5, 26); // June 26

  const gkLabel = document.getElementById('gaokaoLabel');
  const gkDays = document.getElementById('gaokaoDays');
  const zkLabel = document.getElementById('zhongkaoLabel');
  const zkDays = document.getElementById('zhongkaoDays');

  if (gkLabel) gkLabel.textContent = `距 ${gaokao.year} 高考`;
  if (gkDays) gkDays.textContent = gaokao.diffDays === 0 ? '高考加油' : `${gaokao.diffDays} 天`;
  if (zkLabel) zkLabel.textContent = `距 ${zhongkao.year} 中考`;
  if (zkDays) zkDays.textContent = zhongkao.diffDays === 0 ? '中考加油' : `${zhongkao.diffDays} 天`;
}

/* ==========================================================================
   3. 古琴环境雅乐播放器（平滑淡入淡出 + iOS/微信兼容 + Web Audio 兜底）
   ========================================================================== */
function initGuqinAudio() {
  const audioEl = document.getElementById('guqinAudio');
  const toggleBtn = document.getElementById('musicToggle');
  const labelEl = document.getElementById('musicLabel');
  const tooltip = document.getElementById('musicTooltip');
  const tooltipClose = document.getElementById('musicTooltipClose');

  if (!toggleBtn) return;

  let isPlaying = false;
  let fadeRaf = null;
  let fallbackCtx = null;
  let fallbackTimer = null;
  let usingFallback = false;

  // Show gentle tooltip after initial settle
  let tooltipHideTimer = null;
  const dismissTooltip = () => {
    if (tooltip) tooltip.classList.remove('is-visible');
    clearTimeout(tooltipHideTimer);
  };

  setTimeout(() => {
    if (!isPlaying && tooltip) {
      tooltip.classList.add('is-visible');
      tooltipHideTimer = setTimeout(dismissTooltip, 6500);
    }
  }, 1400);

  if (tooltipClose) {
    tooltipClose.addEventListener('click', (e) => {
      e.stopPropagation();
      dismissTooltip();
    });
  }

  function updateUI(playing) {
    isPlaying = playing;
    toggleBtn.classList.toggle('is-playing', playing);
    toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    if (labelEl) {
      labelEl.textContent = playing ? '琴韵中' : '琴音';
    }
  }

  function fadeVolume(target, durationMs, onComplete) {
    if (!audioEl) return;
    cancelAnimationFrame(fadeRaf);
    const startVol = audioEl.volume;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      audioEl.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      if (progress < 1) {
        fadeRaf = requestAnimationFrame(step);
      } else if (onComplete) {
        onComplete();
      }
    }
    fadeRaf = requestAnimationFrame(step);
  }

  // Gentle pentatonic D-major Guqin Web Audio fallback if <audio> fails
  function startFallbackGuqin() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      fallbackCtx = fallbackCtx || new AudioCtx();
      if (fallbackCtx.state === 'suspended') fallbackCtx.resume();
      const notes = [146.83, 164.81, 185.0, 220.0, 246.94, 293.66, 329.63, 369.99, 440.0];
      let idx = 0;
      const pattern = [0, 3, 5, 4, 2, 6, 5, 3, 1, 4, 7, 5];

      const pluck = () => {
        if (!fallbackCtx || !usingFallback) return;
        const t = fallbackCtx.currentTime;
        const freq = notes[pattern[idx % pattern.length]];
        idx += 1;
        const osc = fallbackCtx.createOscillator();
        const overtone = fallbackCtx.createOscillator();
        const gain = fallbackCtx.createGain();
        const filter = fallbackCtx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(freq * 2, t);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1100, t);
        filter.frequency.exponentialRampToValueAtTime(320, t + 3.2);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.08, t + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 3.6);

        osc.connect(filter);
        overtone.connect(filter);
        filter.connect(gain);
        gain.connect(fallbackCtx.destination);

        osc.start(t);
        overtone.start(t);
        osc.stop(t + 3.7);
        overtone.stop(t + 3.7);
      };

      usingFallback = true;
      pluck();
      fallbackTimer = setInterval(pluck, 2300);
      return true;
    } catch {
      return false;
    }
  }

  function stopFallbackGuqin() {
    usingFallback = false;
    clearInterval(fallbackTimer);
    fallbackTimer = null;
    if (fallbackCtx && fallbackCtx.state === 'running' && typeof fallbackCtx.suspend === 'function') {
      fallbackCtx.suspend().catch(() => {});
    }
  }

  function engageFallback() {
    if (usingFallback) return true;
    if (audioEl) {
      cancelAnimationFrame(fadeRaf);
      try {
        audioEl.pause();
      } catch {
        // Ignore
      }
    }
    if (startFallbackGuqin()) {
      updateUI(true);
      return true;
    }
    return false;
  }

  if (audioEl) {
    const handleAudioIssue = () => {
      if (isPlaying && !usingFallback) {
        engageFallback();
      }
    };
    audioEl.addEventListener('error', handleAudioIssue);
    audioEl.addEventListener('stalled', handleAudioIssue);
    const srcEl = audioEl.querySelector('source');
    if (srcEl) {
      srcEl.addEventListener('error', handleAudioIssue);
    }
  }

  async function toggleMusic() {
    dismissTooltip();

    if (isPlaying) {
      updateUI(false);
      stopFallbackGuqin();
      if (audioEl) {
        fadeVolume(0, 380, () => {
          try {
            audioEl.pause();
          } catch {
            // Ignore
          }
        });
      }
      return;
    }

    if (audioEl) {
      try {
        audioEl.volume = 0.01;
        const playPromise = audioEl.play();
        if (playPromise !== undefined) {
          await Promise.race([
            playPromise,
            new Promise((_, reject) => setTimeout(() => reject(new Error('Audio play timeout')), 1500))
          ]);
        }
        if (audioEl.error || audioEl.paused) {
          throw new Error('Audio element did not start');
        }
        usingFallback = false;
        updateUI(true);
        fadeVolume(SITE_CONFIG.audioTargetVolume, 900);
        return;
      } catch {
        // Fall through to built-in Web Audio pentatonic Guqin synthesizer
      }
    }

    if (!engageFallback()) {
      showToast('当前浏览器限制音频播放，请轻触再次尝试');
    }
  }

  toggleBtn.addEventListener('click', toggleMusic);
}

/* ==========================================================================
   4. KILLER FEATURE: 10节课卷面蜕变 · 中高考作文方格纸 Before/After 拖动对比
   ========================================================================== */
function initExamPaperComparison() {
  const stage = document.getElementById('compareStage');
  const handle = document.getElementById('compareHandle');
  const gridBefore = document.getElementById('gridBefore');
  const gridAfter = document.getElementById('gridAfter');
  const pills = document.querySelectorAll('.compare-pill');
  const diagMetrics = document.querySelectorAll('.diag-metric');
  const stageTitle = document.getElementById('diagnosisStageTitle');
  const verdictBadge = document.getElementById('diagnosisVerdictBadge');

  if (!stage || !handle || !gridBefore || !gridAfter) return;

  // Authentic 3-sentence essay passage (2 indent spaces + 62 chars = 64 filled cells in a 12x6 = 72 grid)
  const passage =
    '  清风拂过江南古陌，墨色在素纸间徐徐铺展。' +
    '少年立志不在朝夕喧嚣，而在静水流深的笃定。' +
    '每一笔横平竖稳，皆是心性沉淀后的从容回响。';

  // Deterministic pseudo-random generator so messy Before layout is consistent & realistic
  function seeded(i) {
    const x = Math.sin((i + 1) * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  }

  // Indices of characters with heavy black ink smudge cross-outs on Before sheet
  const smudgeIndices = new Set([9, 31, 56]);
  // One deliberate clean single-line strike-through on After sheet demonstrating Teacher Li's exam rule
  const cleanStrikeIndex = 31;

  const totalCells = 72;
  const beforeFrag = document.createDocumentFragment();
  const afterFrag = document.createDocumentFragment();

  for (let i = 0; i < totalCells; i += 1) {
    const ch = passage[i] || '';
    const isSpace = ch === ' ' || ch === '';

    // BEFORE CELL
    const cellB = document.createElement('div');
    cellB.className = 'grid-cell';
    if (!isSpace) {
      const span = document.createElement('span');
      span.className = 'cell-char';
      span.textContent = ch;

      const r1 = seeded(i * 3 + 1);
      const r2 = seeded(i * 3 + 2);
      const r3 = seeded(i * 3 + 3);
      const scale = (0.78 + r1 * 0.44).toFixed(2);
      const rot = (-13 + r2 * 25).toFixed(1);
      const tx = (-22 + r3 * 44).toFixed(1);
      // Slight downward drift across each row + irregular vertical jitter
      const col = i % 12;
      const ty = (-16 + r1 * 34 + col * 1.1).toFixed(1);

      span.style.transform = `translate(${tx}%, ${ty}%) rotate(${rot}deg) scale(${scale})`;
      cellB.appendChild(span);

      if (smudgeIndices.has(i)) {
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 40 40');
        svg.setAttribute('class', 'ink-smudge');
        svg.innerHTML =
          '<path d="M5,11 L34,8 L8,18 L36,16 L6,25 L35,23 L9,32 L33,30" fill="none" stroke="#1E1D1B" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>' +
          '<ellipse cx="20" cy="20" rx="13" ry="10" fill="#1E1D1B" opacity="0.28"/>';
        cellB.appendChild(svg);
      }
    }
    beforeFrag.appendChild(cellB);

    // AFTER CELL
    const cellA = document.createElement('div');
    cellA.className = 'grid-cell';
    if (!isSpace) {
      const span = document.createElement('span');
      span.className = 'cell-char';
      if (i === cleanStrikeIndex) {
        span.classList.add('clean-strike');
      }
      span.textContent = ch;
      cellA.appendChild(span);
    }
    afterFrag.appendChild(cellA);
  }

  gridBefore.appendChild(beforeFrag);
  gridAfter.appendChild(afterFrag);

  let currentSplit = 50;

  function applySplit(pct, fromUser) {
    currentSplit = Math.max(0, Math.min(100, pct));
    stage.style.setProperty('--split', `${currentSplit.toFixed(2)}%`);
    stage.classList.toggle('is-edge-start', currentSplit <= 1);
    stage.classList.toggle('is-edge-end', currentSplit >= 99);
    handle.setAttribute('aria-valuenow', String(Math.round(currentSplit)));

    if (fromUser) {
      stage.classList.add('has-interacted');
    }

    // Update quick-tap pills active state
    pills.forEach((pill) => {
      const target = Number(pill.dataset.split);
      pill.classList.toggle('is-active', Math.abs(currentSplit - target) <= 8);
    });

    // Live-interpolate 4D diagnosis metrics (split=100% -> full Before; split=0% -> full After)
    const afterRatio = (100 - currentSplit) / 100;

    diagMetrics.forEach((metric) => {
      const beforeVal = Number(metric.dataset.before);
      const afterVal = Number(metric.dataset.after);
      const val = Math.round(beforeVal + (afterVal - beforeVal) * afterRatio);

      const valEl = metric.querySelector('.diag-val');
      const fillEl = metric.querySelector('.diag-fill');
      const noteEl = metric.querySelector('.diag-note');

      if (valEl) valEl.textContent = `${val}`;
      if (fillEl) {
        fillEl.style.width = `${val}%`;
        fillEl.classList.toggle('is-low', val < 60);
      }
      if (noteEl) {
        if (afterRatio < 0.35) {
          noteEl.textContent = noteEl.dataset.beforeNote;
        } else if (afterRatio > 0.65) {
          noteEl.textContent = noteEl.dataset.afterNote;
        } else {
          noteEl.textContent = `10 课蜕变跃升：${beforeVal} → ${afterVal} 分`;
        }
      }
    });

    if (stageTitle && verdictBadge) {
      if (afterRatio < 0.3) {
        stageTitle.textContent = '第 1 课前 · 入学原始卷面诊断';
        verdictBadge.textContent = '阅卷初判：印象扣分 −18 分';
        verdictBadge.style.background = 'rgba(168, 36, 36, 0.1)';
        verdictBadge.style.color = '#A82424';
      } else if (afterRatio > 0.7) {
        stageTitle.textContent = '第 10 课后 · 考场一类高分卷面';
        verdictBadge.textContent = '阅卷初判：隐形加分 +20 分';
        verdictBadge.style.background = 'rgba(74, 93, 84, 0.14)';
        verdictBadge.style.color = '#4A5D54';
      } else {
        stageTitle.textContent = '中线对比 · 实时见证四维跃升';
        verdictBadge.textContent = '左右滑动查看分数变化';
        verdictBadge.style.background = 'rgba(74, 93, 84, 0.09)';
        verdictBadge.style.color = '#4A5D54';
      }
    }
  }

  function updateFromClientX(clientX) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    applySplit(pct, true);
  }

  let dragging = false;

  stage.addEventListener('pointerdown', (e) => {
    dragging = true;
    stage.classList.add('is-dragging');
    stage.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    try {
      stage.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already released
    }
  };

  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      applySplit(currentSplit - 6, true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      applySplit(currentSplit + 6, true);
    }
  });

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      applySplit(Number(pill.dataset.split), true);
    });
  });

  applySplit(50, false);
}

/* ==========================================================================
   5. 10 节课双轨进阶路线图（Apple Segmented Switcher + 折叠阶段）
   ========================================================================== */
function initRoadmap() {
  const container = document.getElementById('roadmapPhases');
  const segBtns = document.querySelectorAll('[data-roadmap-track]');
  if (!container) return;

  let activeTrack = 'hard';
  const openPhases = new Set([0]);

  function render() {
    const isHard = activeTrack === 'hard';
    container.innerHTML = ROADMAP_PHASES.map((phase, idx) => {
      const isOpen = openPhases.has(idx);
      const phaseTitle = isHard ? phase.phaseHard : phase.phaseSoft;
      const phaseTheme = isHard ? phase.themeHard : phase.themeSoft;
      const phaseSummary = isHard ? phase.summaryHard : phase.summarySoft;

      const lessonsHtml = phase.lessons
        .map(
          (lesson) => `
          <div class="lesson-item">
            <div class="lesson-head">
              <span class="lesson-num tabular">第${lesson.num}课</span>
              <h4>${isHard ? lesson.titleHard : lesson.titleSoft}</h4>
            </div>
            <p class="lesson-detail">${isHard ? lesson.hard : lesson.soft}</p>
          </div>
        `
        )
        .join('');

      return `
        <article class="phase-card ${isOpen ? 'is-open' : ''}">
          <button type="button" class="phase-trigger" data-phase-toggle="${idx}" aria-expanded="${isOpen}">
            <div class="phase-trigger-main">
              <span class="phase-range">${phase.lessonsRange} · ${phaseTheme}</span>
              <strong class="phase-name">${phaseTitle}</strong>
              <span class="phase-summary">${phaseSummary}</span>
            </div>
            <span class="phase-chevron" aria-hidden="true">⌄</span>
          </button>
          <div class="phase-panel">
            <div class="phase-panel-inner">
              <div class="lesson-list">${lessonsHtml}</div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('[data-phase-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.phaseToggle);
        if (openPhases.has(idx)) {
          openPhases.delete(idx);
        } else {
          openPhases.add(idx);
        }
        render();
      });
    });
  }

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTrack = btn.dataset.roadmapTrack;
      segBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      render();
    });
  });

  render();
}

/* ==========================================================================
   6. 江苏赵振 · 篆隶楷行草五体展厅 & 全屏缩放灯箱
   ========================================================================== */
function initGalleryAndLightbox() {
  const grid = document.getElementById('worksGrid');
  const tabs = document.querySelectorAll('.script-tab');
  const spKicker = document.getElementById('spotlightKicker');
  const spTitle = document.getElementById('spotlightTitle');
  const spDesc = document.getElementById('spotlightDesc');
  const spBenefit = document.getElementById('spotlightBenefit');

  const lightbox = document.getElementById('artworkLightbox');
  const lbImage = document.getElementById('lbImage');
  const lbViewport = document.getElementById('lbViewport');
  const lbScript = document.getElementById('lightboxScript');
  const lbIndexText = document.getElementById('lightboxIndexText');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbMeta = document.getElementById('lightboxMeta');
  const lbExcerpt = document.getElementById('lightboxExcerpt');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbZoomBtn = document.getElementById('lbZoomBtn');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  if (!grid) return;

  let activeScript = 'all';
  let currentList = WORKS_DATA.slice();
  let lbIdx = 0;
  let zoomScale = 1;
  let panX = 0;
  let panY = 0;

  function renderGallery() {
    currentList =
      activeScript === 'all'
        ? WORKS_DATA.slice()
        : WORKS_DATA.filter((w) => w.scriptKey === activeScript);

    const meta = SCRIPTS_META[activeScript] || SCRIPTS_META.all;
    if (spKicker) spKicker.textContent = meta.kicker;
    if (spTitle) spTitle.textContent = meta.title;
    if (spDesc) spDesc.textContent = meta.desc;
    if (spBenefit) spBenefit.textContent = meta.benefit;

    grid.innerHTML = currentList
      .map((work, index) => `
          <figure class="work-card">
            <button type="button" class="work-mat-btn" data-open-work="${index}" aria-label="点击全屏高清赏析 ${work.title}">
              <div class="work-silk-frame">
                <img
                  src="${work.file}"
                  alt="江苏青年书法家赵振 ${work.title}（${work.excerpt}）"
                  width="${work.width}"
                  height="${work.height}"
                  loading="lazy"
                  decoding="async"
                >
              </div>
              <span class="work-script-seal" aria-hidden="true">${work.script}</span>
              <span class="work-zoom-hint">高清放大赏析</span>
            </button>
            <figcaption class="work-info">
              <div class="work-info-top">
                <h4 class="work-title">${work.title}</h4>
                <span class="work-year">${work.year}</span>
              </div>
              <p class="work-excerpt">释文：${work.excerpt}</p>
              <p class="work-desc">${work.description}</p>
              <span class="work-format">${work.format} · ${work.dimensions}</span>
            </figcaption>
          </figure>
        `)
      .join('');

    grid.querySelectorAll('[data-open-work]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.dataset.openWork));
      });
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeScript = tab.dataset.script;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderGallery();
    });
  });

  function applyZoomTransform() {
    if (!lbImage || !lbViewport || !lbZoomBtn) return;
    lbImage.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoomScale})`;
    lbViewport.classList.toggle('is-zoomed', zoomScale > 1);
    lbZoomBtn.textContent = zoomScale > 1 ? '还原 1×' : '放大 2×';
  }

  function resetZoom() {
    zoomScale = 1;
    panX = 0;
    panY = 0;
    applyZoomTransform();
  }

  function showLightboxItem(index) {
    if (!currentList.length) return;
    lbIdx = (index + currentList.length) % currentList.length;
    const work = currentList[lbIdx];
    resetZoom();

    if (lbImage) {
      lbImage.src = work.file;
      lbImage.alt = `赵振 ${work.title}`;
    }
    if (lbScript) lbScript.textContent = work.script;
    if (lbIndexText) lbIndexText.textContent = `${lbIdx + 1} / ${currentList.length}`;
    if (lbTitle) lbTitle.textContent = work.title;
    if (lbMeta) lbMeta.textContent = `${work.year} · ${work.format} · ${work.dimensions}`;
    if (lbExcerpt) lbExcerpt.textContent = `释文：${work.excerpt}`;
    if (lbDesc) lbDesc.textContent = work.description;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    showLightboxItem(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    resetZoom();
  }

  if (lbZoomBtn) {
    lbZoomBtn.addEventListener('click', () => {
      if (zoomScale > 1) {
        resetZoom();
      } else {
        zoomScale = 2;
        panX = 0;
        panY = 0;
        applyZoomTransform();
      }
    });
  }

  if (lbPrev) lbPrev.addEventListener('click', () => showLightboxItem(lbIdx - 1));
  if (lbNext) lbNext.addEventListener('click', () => showLightboxItem(lbIdx + 1));

  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  // Pointer pan when zoomed + tap/swipe when 1x
  if (lbViewport) {
    let isPanning = false;
    let startX = 0;
    let startY = 0;
    let startPanX = 0;
    let startPanY = 0;
    let movedDist = 0;

    lbViewport.addEventListener('pointerdown', (e) => {
      isPanning = true;
      movedDist = 0;
      startX = e.clientX;
      startY = e.clientY;
      startPanX = panX;
      startPanY = panY;
      lbViewport.setPointerCapture(e.pointerId);
      if (zoomScale > 1) lbViewport.classList.add('is-panning');
    });

    lbViewport.addEventListener('pointermove', (e) => {
      if (!isPanning) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      movedDist = Math.hypot(dx, dy);
      if (zoomScale > 1) {
        panX = Math.max(-360, Math.min(360, startPanX + dx));
        panY = Math.max(-520, Math.min(520, startPanY + dy));
        applyZoomTransform();
      }
    });

    const endPan = (e) => {
      if (!isPanning) return;
      isPanning = false;
      lbViewport.classList.remove('is-panning');
      const dx = e.clientX - startX;
      try {
        lbViewport.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }

      if (zoomScale === 1 && Math.abs(dx) > 55) {
        showLightboxItem(dx < 0 ? lbIdx + 1 : lbIdx - 1);
      } else if (movedDist < 8) {
        if (zoomScale > 1) {
          resetZoom();
        } else {
          zoomScale = 2;
          panX = 0;
          panY = 0;
          applyZoomTransform();
        }
      }
    };

    lbViewport.addEventListener('pointerup', endPan);
    lbViewport.addEventListener('pointercancel', endPan);

    lbViewport.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.25 : -0.25;
        zoomScale = Math.max(1, Math.min(3, Number((zoomScale + delta).toFixed(2))));
        if (zoomScale === 1) {
          panX = 0;
          panY = 0;
        }
        applyZoomTransform();
      },
      { passive: false }
    );
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxItem(lbIdx - 1);
    if (e.key === 'ArrowRight') showLightboxItem(lbIdx + 1);
  });

  renderGallery();
}

/* ==========================================================================
   7. 家长问答平滑手风琴
   ========================================================================== */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const opening = !item.classList.contains('is-open');
      items.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (opening) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   8. 预约免费 1 对 1 卷面诊断弹窗（100% 纯静态生成回执 + 一键复制发微信）
   ========================================================================== */
function initBookingModal() {
  const modal = document.getElementById('bookingModal');
  const formView = document.getElementById('bookingFormView');
  const resultView = document.getElementById('bookingResultView');
  const form = document.getElementById('bookingForm');
  const errorEl = document.getElementById('bookingError');
  const receiptEl = document.getElementById('receiptText');
  const copyReceiptBtn = document.getElementById('copyReceiptBtn');
  const editBtn = document.getElementById('editBookingBtn');

  if (!modal || !form) return;

  let lastReceiptText = '';

  function openModal(preferredTrack) {
    if (preferredTrack === 'soft-pen') {
      const softRadio = form.querySelector('input[name="track"][value*="软笔"]');
      if (softRadio) softRadio.checked = true;
    } else if (preferredTrack === 'hard-pen') {
      const hardRadio = form.querySelector('input[name="track"][value*="硬笔 · 卷面"]');
      if (hardRadio) hardRadio.checked = true;
    }

    formView.hidden = false;
    resultView.hidden = true;
    if (errorEl) errorEl.hidden = true;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openBooking));
  });

  document.querySelectorAll('[data-close-booking]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const track = formData.get('track') || '硬笔 · 卷面提分特训';
    const grade = formData.get('grade') || '初中（中考冲刺）';
    const pains = formData.getAll('pain');
    const studentName = String(formData.get('studentName') || '').trim();
    const parentContact = String(formData.get('parentContact') || '').trim();

    if (!studentName || !parentContact) {
      if (errorEl) {
        errorEl.textContent = '请填写孩子姓名/家长称呼以及您的手机号或微信号，方便李老师对接诊断。';
        errorEl.hidden = false;
      }
      return;
    }

    if (errorEl) errorEl.hidden = true;

    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    lastReceiptText = [
      '【写心书院 · 免费1对1卷面诊断 / 试听预约】',
      `意向方向：${track}`,
      `孩子年级：${grade}`,
      `重点关注：${pains.length ? pains.join('、') : '综合卷面提升'}`,
      `称呼姓名：${studentName}`,
      `联系方式：${parentContact}`,
      `预约日期：${stamp}（3–6月6–8人精品小班）`,
      `李老师微信：${SITE_CONFIG.wechatId}`
    ].join('\n');

    if (receiptEl) receiptEl.textContent = lastReceiptText;
    formView.hidden = true;
    resultView.hidden = false;
  });

  if (copyReceiptBtn) {
    copyReceiptBtn.addEventListener('click', async () => {
      const ok = await copyText(lastReceiptText);
      if (ok) {
        showToast(`已复制预约信息！打开微信添加 ${SITE_CONFIG.wechatId} 粘贴发送即可`);
      } else {
        showToast(`请手动长按上方回执复制，并添加微信 ${SITE_CONFIG.wechatId}`);
      }
    });
  }

  if (editBtn) {
    editBtn.addEventListener('click', () => {
      resultView.hidden = true;
      formView.hidden = false;
    });
  }
}

/* ==========================================================================
   9. 滚动渐显、导航毛玻璃态与 Hero 轻微视差
   ========================================================================== */
function initScrollEffects() {
  const header = document.getElementById('siteHeader');
  const heroBackdrop = document.getElementById('heroBackdrop');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = Array.from(document.querySelectorAll('.reveal'));

  function revealInViewport() {
    const vh = window.innerHeight || 800;
    for (let i = 0; i < reveals.length; i += 1) {
      const el = reveals[i];
      if (el.classList.contains('is-visible')) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 140 && rect.bottom >= -100) {
        el.classList.add('is-visible');
      }
    }
  }

  // Reveal observer (eager trigger so jumping to #window/#gallery never leaves cards faint)
  if ('IntersectionObserver' in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 140px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
    revealInViewport();
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  window.addEventListener('hashchange', () => {
    requestAnimationFrame(() => {
      revealInViewport();
      setTimeout(revealInViewport, 120);
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      setTimeout(revealInViewport, 80);
      setTimeout(revealInViewport, 350);
    });
  });

  // Subtle Hero parallax + header elevation + eager reveal sweep
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
      }
      if (heroBackdrop && !prefersReduced && y < window.innerHeight * 1.2) {
        heroBackdrop.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      }
      revealInViewport();
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  hydrateSiteConfig();
  initExamCountdown();
  initGuqinAudio();
  initExamPaperComparison();
  initRoadmap();
  initGalleryAndLightbox();
  initFaqAccordion();
  initBookingModal();
  initScrollEffects();
});
