window.__ModuleLoader__.load({
  id: '@local/ai-video-studio',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useCallback, useEffect, useMemo, useState } = React;

    const NS = 'ai-video-studio';
    const PANEL_ID = 'ai-video-studio';
    const PACKAGE_NAME = '@local/ai-video-studio';
    const STYLE_ID = 'ai-video-studio-style';
    const DRAFT_KEY = 'dsh.ai-video-studio.draft.v1';
    const BUILD = 'build 1.5';

    const ZH = {
      'panel.title': 'AI 视频创作',
      'panel.subtitle': '从一个想法开始：拆解分镜、生成镜头提示词，再交给智能体完成创作。',
      'field.project': '项目名称',
      'field.project.placeholder': '未命名项目',
      'field.idea': '视频创意',
      'field.idea.placeholder': '描述画面、人物、动作与情绪。例如：清晨的东京街头，一只机器猫穿过人群，寻找它的主人……',
      'field.style': '画面风格',
      'field.ratio': '画面比例',
      'field.duration': '单镜头时长',
      'field.count': '镜头数量',
      'field.narration': '同时生成旁白文案',
      'example.label': '试试这些创意',
      'example.city.name': '赛博都市追逐',
      'example.city.idea': '雨夜的赛博都市，霓虹倒映在积水里，一个信使穿过天桥，追逐一架低空飞行的无人机',
      'example.breakfast.name': '治愈系清晨',
      'example.breakfast.idea': '治愈系清晨：一杯手冲咖啡在窗边慢慢冒着热气，阳光里的灰尘缓缓漂浮，猫在桌角打盹',
      'example.myth.name': '山海经异兽',
      'example.myth.idea': '山海经异兽：烛龙从云海抬头，鳞片映出星河，镜头缓慢环绕，云雾翻涌',
      'example.k1.name': '数字不会说谎？',
      'example.k1.idea': '为什么假账总被数字 1 出卖？从本福特定律讲起，看数字分布如何暴露伪造',
      'example.k2.name': '一张纸到月球',
      'example.k2.idea': '一张纸对折多少次能到月球？用指数增长一步步推到 42 次，并解释为什么现实中做不到',
      'example.k3.name': '古代没有冰箱',
      'example.k3.idea': '如果你活在古代没有冰箱，夏天怎么存冰？讲凌阴、冰鉴与藏冰制度',
      'field.category': '风格分类',
      'category.narrative': '叙事短片',
      'category.knowledge': '知识讲解',
      'field.family': '风格家族',
      'field.captions': '同时生成字幕稿',
      'knowledge.hint': '参考 Vibe 知识大赏：深色底、五区布局、无旁白双语字幕、每个数字都有出处，建议 16:9 横屏 2–3 分钟。',
      'board.title': '分镜脚本',
      'board.regenerate': '重新生成',
      'board.summary': '共 {count} 个镜头 · 约 {seconds} 秒',
      'board.empty.title': '还没有分镜',
      'board.empty.hint': '在左侧写下创意，分镜会自动出现。',
      'board.copy': '复制提示词',
      'action.copyAll': '复制完整提示词',
      'action.send': '用智能体创作',
      'action.open': '打开工作台',
      'notice.copied': '已复制到剪贴板',
      'notice.copyFailed': '复制失败，请手动选择文本',
      'notice.sent': '已填入新会话输入框，按 Enter 开始创作',
      'notice.noWorkspace': '会话服务暂不可用，请稍后再试',
      'notice.failed': '无法创建会话，请检查当前工作区',
      'unit.second': '秒',
      'unit.minute': '分钟',
    };

    const EN = {
      'panel.title': 'AI Video Studio',
      'panel.subtitle': 'Start from one idea: split it into shots, generate model-ready prompts, then hand the brief to the agent.',
      'field.project': 'Project',
      'field.project.placeholder': 'Untitled project',
      'field.idea': 'Video idea',
      'field.idea.placeholder': 'Describe the scene, subject, action, and mood. For example: a robot cat crossing a crowded Tokyo street at dawn, searching for its owner…',
      'field.style': 'Visual style',
      'field.ratio': 'Aspect ratio',
      'field.duration': 'Shot length',
      'field.count': 'Shots',
      'field.narration': 'Write voice-over lines',
      'example.label': 'Try an idea',
      'example.city.name': 'Neon chase',
      'example.city.idea': 'A cyberpunk city in the rain at night, neon reflected in puddles, a courier crossing a skybridge while chasing a low-flying drone',
      'example.breakfast.name': 'Slow morning',
      'example.breakfast.idea': 'A healing slow morning: pour-over coffee steaming by the window, dust drifting in the sunlight, a cat dozing on the table corner',
      'example.myth.name': 'Mythic beast',
      'example.myth.idea': 'A mythic beast from the Classic of Mountains and Seas: the Zhulong lifts its head from a sea of clouds, scales mirroring the galaxy, camera orbiting slowly',
      'example.k1.name': 'Numbers never lie?',
      'example.k1.idea': 'Why does a fake ledger always get caught by the digit 1? Start from Benford\'s law and show how digit distribution exposes forgery',
      'example.k2.name': 'Paper to the moon',
      'example.k2.idea': 'How many times must you fold a sheet of paper to reach the moon? Walk the exponential growth to 42 folds and explain why reality stops first',
      'example.k3.name': 'No fridge, ancient China',
      'example.k3.idea': 'If you lived in ancient China without a fridge, how would you store ice through summer? Explain ice cellars, the bingjian vessel, and the ice tax',
      'field.category': 'Style category',
      'category.narrative': 'Narrative',
      'category.knowledge': 'Knowledge explainer',
      'field.family': 'Style family',
      'field.captions': 'Write caption lines',
      'knowledge.hint': 'Modelled on the Vibe Knowledge Awards: dark stage, five-zone layout, no voice-over, bilingual subtitles, a source for every number. 16:9 and 2–3 minutes recommended.',
      'board.title': 'Storyboard',
      'board.regenerate': 'Regenerate',
      'board.summary': '{count} shots · about {seconds}s',
      'board.empty.title': 'No shots yet',
      'board.empty.hint': 'Write an idea on the left and the storyboard appears.',
      'board.copy': 'Copy prompt',
      'action.copyAll': 'Copy full brief',
      'action.send': 'Create with agent',
      'action.open': 'Open studio',
      'notice.copied': 'Copied to clipboard',
      'notice.copyFailed': 'Copy failed — select the text manually',
      'notice.sent': 'Filled into a new session draft. Press Enter to start.',
      'notice.noWorkspace': 'Session service is unavailable right now',
      'notice.failed': 'Could not create a session; check the current workspace',
      'unit.second': 's',
      'unit.minute': 'min',
    };

    const NARRATIVE_STYLES = [
      { id: 'cinematic', category: 'narrative', zh: '电影感', en: 'cinematic film still', lightZh: '自然光与浅景深', lightEn: 'natural light, shallow depth of field' },
      { id: 'anime', category: 'narrative', zh: '动漫', en: 'anime key visual', lightZh: '明快通透的动画光', lightEn: 'bright, translucent animation lighting' },
      { id: 'cyberpunk', category: 'narrative', zh: '赛博朋克', en: 'cyberpunk neon', lightZh: '霓虹与雨夜反光', lightEn: 'neon glow and rain-soaked reflections' },
      { id: 'ink', category: 'narrative', zh: '水墨', en: 'chinese ink wash painting', lightZh: '留白与淡墨晕染', lightEn: 'negative space and soft ink diffusion' },
      { id: 'clay', category: 'narrative', zh: '黏土 3D', en: 'stop-motion clay render', lightZh: '柔和的棚拍布光', lightEn: 'soft studio lighting' },
      { id: 'documentary', category: 'narrative', zh: '纪实', en: 'documentary handheld', lightZh: '自然光与轻微颗粒', lightEn: 'available light with slight grain' },
    ];

    /** Knowledge-explainer style families, following the Vibe Knowledge Awards library. */
    const KNOWLEDGE_FAMILIES = [
      { id: 'oriental', zh: '东方', en: 'Oriental' },
      { id: 'dark', zh: '暗场概念', en: 'Dark concept' },
      { id: 'game', zh: '游戏', en: 'Game' },
      { id: 'doc', zh: '剪辑与纪实', en: 'Edit & documentary' },
      { id: 'pop', zh: '明亮流行', en: 'Bright pop' },
      { id: 'diagram', zh: '图解与设计', en: 'Diagram & design' },
      { id: 'print', zh: '印刷与纸', en: 'Print & paper' },
      { id: 'cinema', zh: '电影感', en: 'Cinematic' },
    ];

    const KNOWLEDGE_STYLES = [
      { id: 'k-gufeng', category: 'knowledge', family: 'oriental', zh: '古风', en: 'ancient Chinese silk painting', lightZh: '绢本设色与宣纸肌理', lightEn: 'silk texture, mineral pigments' },
      { id: 'k-paper', category: 'knowledge', family: 'oriental', zh: '水墨纸本', en: 'ink wash on rice paper', lightZh: '淡墨晕染、大面积留白', lightEn: 'soft ink diffusion, large negative space' },
      { id: 'k-dunhuang', category: 'knowledge', family: 'oriental', zh: '敦煌壁画', en: 'Dunhuang fresco mural', lightZh: '土红石青、斑驳墙皮', lightEn: 'earthy reds and mineral blues, weathered wall' },
      { id: 'k-qinghua', category: 'knowledge', family: 'oriental', zh: '青花', en: 'blue-and-white porcelain painting', lightZh: '钴蓝勾线、釉面留白', lightEn: 'cobalt lines on glazed white' },
      { id: 'k-woodcut', category: 'knowledge', family: 'oriental', zh: '木刻', en: 'Chinese woodblock print', lightZh: '刀刻粗线、单色套印', lightEn: 'carved black lines, flat ink' },
      { id: 'k-minimal', category: 'knowledge', family: 'oriental', zh: '留白极简', en: 'minimal ink composition', lightZh: '几乎无背景、单点墨色', lightEn: 'near-empty frame, a single ink accent' },
      { id: 'k-scroll', category: 'knowledge', family: 'oriental', zh: '长卷', en: 'horizontal handscroll painting', lightZh: '横向展开、题跋印章', lightEn: 'continuous horizontal scenery, seals and colophons' },

      { id: 'k-starfield', category: 'knowledge', family: 'dark', zh: '星空光点', en: 'deep navy starfield with glowing particles', lightZh: '深蓝黑底、星点微光', lightEn: 'deep navy background, glowing points of light' },
      { id: 'k-darkgold', category: 'knowledge', family: 'dark', zh: '暗金线描', en: 'black background with gold line art', lightZh: '纯黑底、金色细线', lightEn: 'pure black ground, fine gold strokes' },
      { id: 'k-darkmath', category: 'knowledge', family: 'dark', zh: '深色数学', en: 'dark mathematical visualization', lightZh: '幽蓝底、发光公式与网格', lightEn: 'glowing formulas over a dark grid' },
      { id: 'k-neon', category: 'knowledge', family: 'dark', zh: '霓虹赛博', en: 'cyberpunk neon', lightZh: '霓虹青紫、雨夜反光', lightEn: 'neon cyan and magenta, wet reflections' },
      { id: 'k-keynote', category: 'knowledge', family: 'dark', zh: '发布会极简', en: 'dark keynote stage', lightZh: '纯色舞台、极简字重', lightEn: 'flat dark stage, restrained typography' },
      { id: 'k-aurora', category: 'knowledge', family: 'dark', zh: '极光', en: 'aurora gradients on a night sky', lightZh: '绿色极光、深空渐变', lightEn: 'green aurora ribbons over deep space' },
      { id: 'k-deco', category: 'knowledge', family: 'dark', zh: '装饰艺术金线', en: 'art deco gold geometry', lightZh: '金色对称、黑金几何', lightEn: 'symmetrical gold lines on black' },

      { id: 'k-pixel', category: 'knowledge', family: 'game', zh: '像素', en: '8-bit pixel art', lightZh: '低分辨率色块、抖动过渡', lightEn: 'limited palette, dithered shading' },
      { id: 'k-rpg', category: 'knowledge', family: 'game', zh: 'RPG 对话框', en: 'retro RPG dialogue UI', lightZh: '像素窗口、对话框边框', lightEn: 'pixel window frames and dialogue boxes' },
      { id: 'k-cards', category: 'knowledge', family: 'game', zh: '卡牌对战', en: 'collectible card battle UI', lightZh: '卡面金属框、稀有度光效', lightEn: 'foil card frames and rarity glows' },
      { id: 'k-farm', category: 'knowledge', family: 'game', zh: '田园像素', en: 'cozy farm pixel art', lightZh: '田园色块、柔和颗粒', lightEn: 'warm greens, soft pixel grain' },

      { id: 'k-caption-news', category: 'knowledge', family: 'doc', zh: '字幕新闻', en: 'news caption card', lightZh: '新闻下三分之一、红白条', lightEn: 'broadcast lower-third, red and white bars' },
      { id: 'k-investigation', category: 'knowledge', family: 'doc', zh: '视觉调查', en: 'investigation evidence board', lightZh: '证据墙、红线连线', lightEn: 'pinned photos, red string connections' },
      { id: 'k-desktop', category: 'knowledge', family: 'doc', zh: '复古桌面', en: 'retro desktop OS', lightZh: '灰蓝窗口、像素图标', lightEn: 'grey-blue windows and pixel icons' },
      { id: 'k-lighttable', category: 'knowledge', family: 'doc', zh: '档案灯台', en: 'archive light table with film negatives', lightZh: '背光灯箱、胶片齿孔', lightEn: 'backlit lightbox, film sprocket holes' },
      { id: 'k-tvnews', category: 'knowledge', family: 'doc', zh: '电视新闻包装', en: 'TV news broadcast package', lightZh: '蓝色演播室、滚动字条', lightEn: 'blue studio set, scrolling ticker' },

      { id: 'k-variety', category: 'knowledge', family: 'pop', zh: '综艺花字', en: 'variety show kinetic captions', lightZh: '高饱和花字、描边', lightEn: 'saturated captions with thick outlines' },
      { id: 'k-memphis', category: 'knowledge', family: 'pop', zh: '孟菲斯波普', en: 'memphis pop geometry', lightZh: '撞色几何、黑色粗边', lightEn: 'clashing shapes with bold black edges' },
      { id: 'k-journal', category: 'knowledge', family: 'pop', zh: '手账涂鸦', en: 'bullet journal doodles', lightZh: '米白纸、手写标注', lightEn: 'cream paper, handwritten notes' },
      { id: 'k-vapor', category: 'knowledge', family: 'pop', zh: '蒸汽波', en: 'vaporwave pastel grid', lightZh: '粉紫渐变、网格地平线', lightEn: 'pink-purple gradients over a wireframe horizon' },
      { id: 'k-clay', category: 'knowledge', family: 'pop', zh: '黏土卡哇伊', en: 'cute clay 3D', lightZh: '黏土质感、马卡龙色', lightEn: 'soft clay surfaces, pastel palette' },

      { id: 'k-chalk', category: 'knowledge', family: 'diagram', zh: '粉笔黑板', en: 'chalkboard with chalk handwriting', lightZh: '墨绿黑板、粉笔白', lightEn: 'green slate, dusty white chalk' },
      { id: 'k-blueprint', category: 'knowledge', family: 'diagram', zh: '蓝图专利图', en: 'blueprint patent drawing', lightZh: '蓝色晒图、白色细线', lightEn: 'cyanotype blue, white hairline drafting' },
      { id: 'k-isometric', category: 'knowledge', family: 'diagram', zh: '等轴测剖面', en: 'isometric cutaway diagram', lightZh: '等轴测、剖面标注', lightEn: 'isometric projection with labeled cutaways' },
      { id: 'k-swiss', category: 'knowledge', family: 'diagram', zh: '瑞士网格动态字', en: 'swiss grid kinetic typography', lightZh: '严格栅格、无衬线大字', lightEn: 'strict grid, large grotesque type' },
      { id: 'k-metro', category: 'knowledge', family: 'diagram', zh: '地铁线路图', en: 'metro map diagram', lightZh: '彩色线路、站点圆点', lightEn: 'coloured transit lines and station dots' },
      { id: 'k-isotype', category: 'knowledge', family: 'diagram', zh: '象形统计', en: 'isotype pictogram statistics', lightZh: '重复象形符号、量化对比', lightEn: 'repeated pictograms, quantitative comparison' },
      { id: 'k-copper', category: 'knowledge', family: 'diagram', zh: '铜版博物', en: 'copperplate natural history engraving', lightZh: '细密排线、棕褐旧纸', lightEn: 'fine hatching on aged sepia paper' },
      { id: 'k-sketch', category: 'knowledge', family: 'diagram', zh: '手绘过程', en: 'hand-drawn marker process', lightZh: '马克笔上色、逐笔生长', lightEn: 'marker colouring, strokes growing in' },

      { id: 'k-riso', category: 'knowledge', family: 'print', zh: '孔版印刷', en: 'risograph print', lightZh: '双色错版、油墨颗粒', lightEn: 'two-ink misregistration, grainy ink' },
      { id: 'k-collage', category: 'knowledge', family: 'print', zh: '半调拼贴', en: 'halftone collage', lightZh: '网点印刷、剪贴边缘', lightEn: 'halftone dots, cut-paper edges' },
      { id: 'k-ransom', category: 'knowledge', family: 'print', zh: '剪报拼字', en: 'ransom note cut-out letters', lightZh: '报纸剪字、歪斜拼接', lightEn: 'newspaper letters pasted askew' },
      { id: 'k-editorial', category: 'knowledge', family: 'print', zh: '杂志编辑', en: 'magazine editorial layout', lightZh: '分栏排版、衬线大标题', lightEn: 'column grid with serif headlines' },
      { id: 'k-poster', category: 'knowledge', family: 'print', zh: '国家公园海报', en: 'national park poster', lightZh: '平涂风景、粗体标题', lightEn: 'flat landscape shapes, bold titling' },

      { id: 'k-titles', category: 'knowledge', family: 'cinema', zh: '剪影片头', en: 'film title sequence', lightZh: '黑底大字、光学合成', lightEn: 'black ground, optical title compositing' },
      { id: 'k-silent', category: 'knowledge', family: 'cinema', zh: '默片字卡', en: 'silent film intertitle', lightZh: '颗粒胶片、复古字卡', lightEn: 'grainy film, vintage title cards' },
      { id: 'k-constructivist', category: 'knowledge', family: 'cinema', zh: '构成主义蒙太奇', en: 'constructivist montage', lightZh: '红黑斜切、粗体拼贴', lightEn: 'red and black diagonals, bold montage' },
    ];

    const ALL_STYLES = NARRATIVE_STYLES.concat(KNOWLEDGE_STYLES);
    const DEFAULT_KNOWLEDGE_STYLE = 'k-starfield';

    const FRAMINGS = [
      { zh: '远景', en: 'extreme wide shot' },
      { zh: '全景', en: 'wide shot' },
      { zh: '中景', en: 'medium shot' },
      { zh: '近景', en: 'close shot' },
      { zh: '特写', en: 'close-up' },
    ];

    const MOVES = [
      { zh: '固定机位', en: 'locked-off camera' },
      { zh: '缓慢推近', en: 'slow dolly in' },
      { zh: '缓慢拉远', en: 'slow dolly out' },
      { zh: '横向平移', en: 'lateral tracking shot' },
      { zh: '环绕运镜', en: 'orbiting camera' },
      { zh: '跟随镜头', en: 'follow shot' },
    ];

    /** Narrative arc of a Vibe Knowledge Awards short: hook → anchor → mechanism → turn → sources. */
    const ARC_STAGES = [
      { id: 'hook', zh: '钩子', en: 'hook', cue: 'bold on-screen question as the opening hook' },
      { id: 'anchor', zh: '事实锚点', en: 'evidence anchor', cue: 'archival evidence insert with a cited source' },
      { id: 'mechanism', zh: '机制拆解', en: 'mechanism', cue: 'annotated mechanism diagram with labeled parts' },
      { id: 'turn', zh: '反直觉转折', en: 'turn', cue: 'counterintuitive reveal with emphatic typography' },
      { id: 'landing', zh: '落点与出处', en: 'landing', cue: 'closing citation card with sources and disclaimer' },
    ];

    /** Presentation actions used by knowledge-explainer frames. */
    const PRESENT_ACTIONS = [
      { zh: '配图推拉', en: 'slow image push-in' },
      { zh: '逐句出字', en: 'line-by-line text reveal' },
      { zh: '数字计数', en: 'on-screen counter animation' },
      { zh: '剖面对比', en: 'cutaway comparison' },
      { zh: '图标阵列', en: 'pictogram array' },
      { zh: '转场切分', en: 'graphic transition wipe' },
      { zh: '线稿生长', en: 'line drawing growing in' },
    ];

    const RATIOS = ['16:9', '9:16', '1:1'];
    const DURATIONS = [3, 5, 8, 10, 15, 30];
    const COUNTS = [3, 4, 5, 6, 7, 8];

    const DEFAULT_DRAFT = {
      idea: '',
      project: '',
      style: 'cinematic',
      ratio: '9:16',
      duration: 5,
      count: 6,
      narration: true,
      seed: 0,
    };

    function formatText(template, params) {
      const text = typeof template === 'string' ? template : String(template == null ? '' : template);
      if (!params) return text;
      return text.replace(/\{(\w+)\}/g, (match, key) => (
        params[key] === undefined || params[key] === null ? match : String(params[key])
      ));
    }

    function hashString(value) {
      let hash = 2166136261;
      const text = String(value);
      for (let i = 0; i < text.length; i += 1) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      return hash >>> 0;
    }

    function createRandom(seed) {
      let state = seed >>> 0;
      return function random() {
        state = (state + 0x6D2B79F5) | 0;
        let value = Math.imul(state ^ (state >>> 15), 1 | state);
        value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
      };
    }

    function splitBeats(idea) {
      return String(idea || '')
        .split(/[。！？!?\n；;]+/)
        .map((part) => part.trim())
        .filter((part) => part.length > 0)
        .slice(0, 16);
    }

    function pickOne(list, random) {
      return list[Math.floor(random() * list.length) % list.length];
    }

    function styleById(id) {
      for (const item of ALL_STYLES) if (item.id === id) return item;
      return NARRATIVE_STYLES[0];
    }

    function stylesOfCategory(category, family) {
      if (category === 'knowledge') {
        return family
          ? KNOWLEDGE_STYLES.filter((item) => item.family === family)
          : KNOWLEDGE_STYLES;
      }
      return NARRATIVE_STYLES;
    }

    function firstStyleOfFamily(family) {
      for (const item of KNOWLEDGE_STYLES) if (item.family === family) return item;
      return styleById(DEFAULT_KNOWLEDGE_STYLE);
    }

    function arcStageIndex(index, count) {
      if (count <= 2) return index === 0 ? 0 : 4;
      if (index === 0) return 0;
      if (index === 1) return 1;
      if (index === count - 1) return 4;
      if (index === count - 2) return 3;
      return 2;
    }

    function sanitizeDraft(value) {
      const draft = Object.assign({}, DEFAULT_DRAFT);
      if (!value || typeof value !== 'object') return draft;
      if (typeof value.idea === 'string') draft.idea = value.idea;
      if (typeof value.project === 'string') draft.project = value.project;
      if (ALL_STYLES.some((item) => item.id === value.style)) draft.style = value.style;
      if (RATIOS.indexOf(value.ratio) >= 0) draft.ratio = value.ratio;
      if (DURATIONS.indexOf(value.duration) >= 0) draft.duration = value.duration;
      if (COUNTS.indexOf(value.count) >= 0) draft.count = value.count;
      draft.narration = value.narration !== false;
      if (typeof value.seed === 'number' && Number.isFinite(value.seed)) draft.seed = value.seed;
      return draft;
    }

    function loadDraft() {
      try {
        const raw = window.localStorage.getItem(DRAFT_KEY);
        if (!raw) return Object.assign({}, DEFAULT_DRAFT);
        return sanitizeDraft(JSON.parse(raw));
      } catch (error) {
        return Object.assign({}, DEFAULT_DRAFT);
      }
    }

    function saveDraft(draft) {
      try {
        window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } catch (error) {
        /* storage is best effort */
      }
    }

    function buildShots(draft, lang) {
      const style = styleById(draft.style);
      if (style.category === 'knowledge') return buildKnowledgeShots(draft, style, lang);
      return buildNarrativeShots(draft, style, lang);
    }

    function shotCount(draft) {
      return COUNTS.indexOf(draft.count) >= 0 ? draft.count : DEFAULT_DRAFT.count;
    }

    function shotDuration(draft) {
      return DURATIONS.indexOf(draft.duration) >= 0 ? draft.duration : DEFAULT_DRAFT.duration;
    }

    function buildNarrativeShots(draft, style, lang) {
      const beats = splitBeats(draft.idea);
      const isZh = lang !== 'en';
      const count = shotCount(draft);
      const duration = shotDuration(draft);
      const random = createRandom(hashString(draft.idea + '|' + draft.style + '|' + draft.ratio + '|' + draft.seed));
      const shots = [];
      let cursor = 0;

      for (let index = 0; index < count; index += 1) {
        let framing;
        if (index === 0) framing = FRAMINGS[0];
        else if (index === count - 1) framing = FRAMINGS[3];
        else framing = FRAMINGS[1 + (index % 3)];

        let move = pickOne(MOVES, random);
        const previous = shots[shots.length - 1];
        if (previous && previous.moveZh === move.zh) {
          move = MOVES[(MOVES.indexOf(move) + 1) % MOVES.length];
        }

        const beat = beats.length > 0 ? beats[index % beats.length] : '';
        const framingName = isZh ? framing.zh : framing.en;
        const moveName = isZh ? move.zh : move.en;
        const styleName = isZh ? style.zh : style.en;
        const lightName = isZh ? style.lightZh : style.lightEn;

        let description;
        if (beat) {
          description = isZh
            ? `${framingName}，${moveName}。${beat}。${styleName}质感，${lightName}。`
            : `${framingName}, ${moveName}. ${beat}. ${styleName} texture, ${lightName}.`;
        } else {
          description = isZh
            ? `${framingName}，${moveName}。${styleName}质感，${lightName}。`
            : `${framingName}, ${moveName}. ${styleName} texture, ${lightName}.`;
        }

        const prompt = [
          style.en,
          framing.en,
          move.en,
          draft.ratio + ' aspect ratio',
          duration + 's continuous shot',
          style.lightEn,
          beat ? beat : null,
          'consistent subject and color grade',
        ].filter(Boolean).join(', ');

        const narration = draft.narration && beat ? (isZh ? '旁白：' + beat : 'VO: ' + beat) : '';
        const start = cursor;
        const end = start + duration;

        shots.push({
          index,
          no: String(index + 1).padStart(2, '0'),
          start,
          end,
          duration,
          tags: [framingName, moveName],
          framingZh: framing.zh,
          framingEn: framing.en,
          moveZh: move.zh,
          moveEn: move.en,
          desc: description,
          prompt,
          narration,
        });

        cursor = end;
      }

      return shots;
    }

    function buildKnowledgeShots(draft, style, lang) {
      const beats = splitBeats(draft.idea);
      const isZh = lang !== 'en';
      const count = shotCount(draft);
      const duration = shotDuration(draft);
      const random = createRandom(hashString(draft.idea + '|' + draft.style + '|' + draft.ratio + '|' + draft.seed));
      const shots = [];
      let cursor = 0;

      for (let index = 0; index < count; index += 1) {
        const stage = ARC_STAGES[arcStageIndex(index, count)];
        let action = pickOne(PRESENT_ACTIONS, random);
        const previous = shots[shots.length - 1];
        if (previous && previous.actionZh === action.zh) {
          action = PRESENT_ACTIONS[(PRESENT_ACTIONS.indexOf(action) + 1) % PRESENT_ACTIONS.length];
        }

        const beat = beats.length > 0 ? beats[index % beats.length] : '';
        const stageName = isZh ? stage.zh : stage.en;
        const actionName = isZh ? action.zh : action.en;
        const styleName = isZh ? style.zh : style.en;
        const textureName = isZh ? style.lightZh : style.lightEn;

        const description = beat
          ? (isZh
            ? `${stageName}｜${styleName}：${beat}。${textureName}。`
            : `${stageName} | ${styleName}: ${beat}. ${textureName}.`)
          : (isZh
            ? `${stageName}｜${styleName}：${textureName}。`
            : `${stageName} | ${styleName}: ${textureName}.`);

        const prompt = [
          'knowledge explainer short video',
          style.en,
          stage.en + ' beat',
          stage.cue,
          action.en,
          style.lightEn,
          draft.ratio + ' aspect ratio',
          duration + 's',
          'clean lower band reserved for subtitles, short legible labels, consistent styling',
          beat ? beat : null,
        ].filter(Boolean).join(', ');

        const narration = draft.narration && beat ? (isZh ? '字幕：' + beat : 'Caption: ' + beat) : '';
        const start = cursor;
        const end = start + duration;

        shots.push({
          index,
          no: String(index + 1).padStart(2, '0'),
          start,
          end,
          duration,
          tags: [stageName, actionName],
          actionZh: action.zh,
          stageZh: stage.zh,
          stageEn: stage.en,
          desc: description,
          prompt,
          narration,
        });

        cursor = end;
      }

      return shots;
    }

    function buildAgentPrompt(draft, shots, lang, style) {
      const isZh = lang !== 'en';
      const knowledge = style.category === 'knowledge';
      const styleLabel = isZh ? style.zh : style.en;
      const seconds = shots.length * draft.duration;
      const idea = String(draft.idea || '').trim();
      const project = String(draft.project || '').trim();
      const lines = [];

      if (isZh) {
        lines.push('# AI 视频创作任务', '');
        if (project) lines.push('## 项目', project, '');
        lines.push('## 创意', idea || '（未填写，请先帮我把创意补全）', '');
        lines.push('## 规格');
        lines.push('- 分类：' + (knowledge ? '知识讲解（参考 Vibe 知识大赏）' : '叙事短片'));
        lines.push('- 风格：' + styleLabel);
        lines.push('- 画面比例：' + draft.ratio);
        lines.push('- 镜头：' + shots.length + ' 个，每镜 ' + draft.duration + ' 秒，共约 ' + seconds + ' 秒');
        lines.push(knowledge
          ? '- 声音：无旁白，信息全部做成中英双语字幕'
          : '- 旁白：' + (draft.narration ? '需要' : '不需要'), '');
        if (knowledge) {
          lines.push('## 知识影像规范（参考 Vibe 知识大赏）');
          lines.push('- 五区布局：水印 / 顶部标签 / 中央演示 / 注释带 / 字幕带；');
          lines.push('- 每个数字、人名、年份、引文都要有出处，结尾给学术引用与免责声明；');
          lines.push('- 数字先算后写，模拟用固定种子，屏上计数必须是真的；');
          lines.push('- 六段叙事弧：钩子 → 事实锚点 → 机制拆解 → 反直觉转折 → 落点与出处；');
          lines.push('- 建议 16:9 横屏、2–3 分钟、76–78 BPM 纯器乐 BGM。', '');
        }
        lines.push('## 分镜草稿');
        shots.forEach((shot) => {
          lines.push(shot.no + '. [' + shot.duration + 's | ' + shot.tags.join(' | ') + '] ' + shot.desc);
        });
        lines.push('', '## 镜头提示词');
        shots.forEach((shot) => {
          lines.push(shot.no + '. ' + shot.prompt);
        });
        lines.push('', '## 请你完成');
        if (knowledge) {
          lines.push('1. 先判断题选能否 3 秒内让人先猜 / 先选，给出 3 个更锋利的切入角度；');
          lines.push('2. 建事实清单：每个数字、人名、年份、引文都标出处，说法有分歧时两说并列；');
          lines.push('3. 按六段叙事弧重写分镜表，每句都要画得出来，标注呈现动作与转场；');
          lines.push('4. 为每个镜头给出可执行的画面实现（代码逐帧或视频模型提示词），写明画幅、时长、字体与配色；');
          lines.push('5. 给出 BGM 与字幕节奏建议，以及渲染合成、OCR 质检的可执行步骤。');
        } else {
          lines.push('1. 评估并优化分镜，调整节奏、景别与镜头语言；');
          lines.push('2. 为每个镜头给出可直接投喂视频模型的提示词（中英双语），写明画幅、时长与参考图要点；');
          lines.push('3. 先询问我使用哪种视频生成方案（本地工具 / 第三方 API），再按选定方案执行；');
          lines.push('4. 若环境具备图片生成与 ffmpeg，给出合成、拼接与配乐的可执行步骤。');
        }
      } else {
        lines.push('# AI video production brief', '');
        if (project) lines.push('## Project', project, '');
        lines.push('## Idea', idea || '(empty — help me flesh the idea out first)', '');
        lines.push('## Specs');
        lines.push('- Category: ' + (knowledge ? 'knowledge explainer (modelled on the Vibe Knowledge Awards)' : 'narrative short'));
        lines.push('- Style: ' + styleLabel);
        lines.push('- Aspect ratio: ' + draft.ratio);
        lines.push('- Shots: ' + shots.length + ' × ' + draft.duration + 's, about ' + seconds + 's total');
        lines.push(knowledge
          ? '- Audio: no voice-over; every claim becomes a bilingual on-screen line'
          : '- Voice-over: ' + (draft.narration ? 'yes' : 'no'), '');
        if (knowledge) {
          lines.push('## Knowledge-video conventions (Vibe Knowledge Awards)');
          lines.push('- Five-zone layout: watermark / top label / central demo / annotation band / subtitle band.');
          lines.push('- Every number, name, year, and quote carries a source; close with references and a disclaimer.');
          lines.push('- Compute numbers before writing them; simulate with a fixed seed; on-screen counters must be real.');
          lines.push('- Six-beat arc: hook → evidence anchor → mechanism → counterintuitive turn → landing and sources.');
          lines.push('- Recommended: 16:9, 2–3 minutes, 76–78 BPM instrumental score.', '');
        }
        lines.push('## Draft storyboard');
        shots.forEach((shot) => {
          lines.push(shot.no + '. [' + shot.duration + 's | ' + shot.tags.join(' | ') + '] ' + shot.desc);
        });
        lines.push('', '## Shot prompts');
        shots.forEach((shot) => {
          lines.push(shot.no + '. ' + shot.prompt);
        });
        lines.push('', '## What I need from you');
        if (knowledge) {
          lines.push('1. Rate the topic: can it make viewers guess or choose within 3 seconds? Offer three sharper angles.');
          lines.push('2. Build a fact sheet: every number, name, year, and quote has a source; conflicting readings side by side.');
          lines.push('3. Rewrite the storyboard on the six-beat arc; every line must be picturable, with presentation action and transition noted.');
          lines.push('4. Give each shot an executable treatment (code-rendered frames or a video-model prompt), including aspect ratio, duration, type, and palette.');
          lines.push('5. Propose the subtitle rhythm and score, plus executable steps for rendering, compositing, and OCR QA.');
        } else {
          lines.push('1. Review and improve the storyboard: pacing, shot sizes, and camera language.');
          lines.push('2. Give each shot a prompt ready for a video model (bilingual), including aspect ratio, duration, and reference-image notes.');
          lines.push('3. Ask which generation route I want (local tooling or a third-party API) before running anything.');
          lines.push('4. If image generation and ffmpeg are available, provide executable steps for compositing, stitching, and scoring.');
        }
      }

      return lines.join('\n');
    }

    async function copyText(text) {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (error) {
        return false;
      }
      return false;
    }

    const CSS = `
.avs-page {
  height: 100%;
  min-height: 0;
  overflow: auto;
  box-sizing: border-box;
  padding: 26px clamp(16px, 3.4vw, 44px) 40px;
  color: var(--dsw-alias-label-primary, #1f2329);
  background: var(--dsw-alias-bg-base, transparent);
  font-size: 14px;
}
.avs-inner { max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
.avs-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.avs-title { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: 0.2px; }
.avs-sub { margin: 6px 0 0; max-width: 660px; font-size: 13px; line-height: 1.65; color: var(--dsw-alias-label-secondary, #6b7280); }
.avs-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.avs-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 34px; padding: 0 14px; border-radius: 9px; box-sizing: border-box;
  font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; color: inherit;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.35));
  background: transparent;
  transition: background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
}
.avs-btn:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.1)); }
.avs-btn:disabled { opacity: 0.45; cursor: default; }
.avs-btn-primary {
  border-color: transparent; background: var(--dsw-alias-brand-primary, #4d6bfe);
  color: var(--dsw-alias-bg-base, #0b0b0f); font-weight: 600;
}
.avs-btn-primary:disabled {
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.12));
  color: var(--dsw-alias-label-secondary, #6b7280);
  opacity: 1;
}
.avs-btn-primary:hover:not(:disabled) { background: var(--dsw-alias-brand-primary, #4d6bfe); filter: brightness(1.06); }
.avs-btn-tiny { height: 26px; padding: 0 10px; font-size: 12px; border-radius: 7px; }
.avs-btn:focus-visible, .avs-chip:focus-visible, .avs-textarea:focus-visible, .avs-input:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4d6bfe); outline-offset: 2px;
}
.avs-notice {
  font-size: 12.5px; line-height: 1.6; padding: 8px 12px; border-radius: 9px;
  color: var(--dsw-alias-label-primary, inherit);
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.08));
  border: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.2));
}
.avs-grid {
  display: grid; gap: 18px; align-items: start;
  grid-template-columns: minmax(280px, 356px) minmax(0, 1fr);
}
.avs-card {
  box-sizing: border-box; padding: 18px; border-radius: 14px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.22));
  background: var(--dsw-alias-bg-layer-1, rgba(128, 128, 128, 0.04));
}
.avs-form { display: flex; flex-direction: column; gap: 16px; position: sticky; top: 0; }
.avs-field { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
.avs-label {
  font-size: 11.5px; font-weight: 600; letter-spacing: 0.4px;
  color: var(--dsw-alias-label-secondary, #6b7280);
}
.avs-textarea, .avs-input {
  width: 100%; box-sizing: border-box; font: inherit; font-size: 13.5px; line-height: 1.65;
  color: inherit; outline: none; border-radius: 10px; padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.32));
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.06));
  transition: border-color 0.15s ease;
}
.avs-textarea { resize: vertical; min-height: 104px; }
.avs-textarea:focus, .avs-input:focus { border-color: var(--dsw-alias-brand-primary, #4d6bfe); }
.avs-textarea::placeholder, .avs-input::placeholder { color: var(--dsw-alias-label-secondary, #6b7280); opacity: 0.75; }
.avs-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.avs-chip {
  font: inherit; font-size: 12.5px; line-height: 18px; padding: 5px 11px;
  border-radius: 999px; cursor: pointer; color: var(--dsw-alias-label-secondary, #6b7280);
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.32));
  background: transparent; transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}
.avs-chip:hover { background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.1)); }
.avs-chip[data-active="true"] {
  border-color: var(--dsw-alias-brand-primary, #4d6bfe);
  color: var(--dsw-alias-brand-primary, #4d6bfe);
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.08));
  font-weight: 600;
}
.avs-hint {
  margin: 0; padding: 8px 10px; border-radius: 8px;
  font-size: 12px; line-height: 1.6;
  color: var(--dsw-alias-label-secondary, #6b7280);
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.06));
}
.avs-switch { display: flex; align-items: center; gap: 9px; font-size: 13px; cursor: pointer; }
.avs-switch input { width: 15px; height: 15px; margin: 0; accent-color: var(--dsw-alias-brand-primary, #4d6bfe); }
.avs-meta {
  display: flex; flex-wrap: wrap; gap: 10px; padding-top: 12px; font-size: 12px;
  color: var(--dsw-alias-label-secondary, #6b7280);
  border-top: 1px dashed var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.22));
}
.avs-board { display: flex; flex-direction: column; gap: 12px; min-height: 300px; }
.avs-board-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.avs-board-title { margin: 0; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 650; }
.avs-count {
  font-size: 11.5px; font-weight: 500; padding: 1px 8px; border-radius: 999px;
  color: var(--dsw-alias-label-secondary, #6b7280);
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.08));
}
.avs-shots { display: flex; flex-direction: column; gap: 10px; }
.avs-shot {
  display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.2));
  background: var(--dsw-alias-bg-base, rgba(128, 128, 128, 0.02));
}
.avs-shot-head { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
.avs-shot-no {
  font-size: 11.5px; font-weight: 700; letter-spacing: 0.5px; padding: 2px 7px; border-radius: 6px;
  color: var(--dsw-alias-bg-base, #0b0b0f); background: var(--dsw-alias-brand-primary, #4d6bfe);
}
.avs-tag {
  font-size: 11.5px; line-height: 16px; padding: 1px 8px; border-radius: 999px;
  color: var(--dsw-alias-label-secondary, #6b7280);
  border: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.22));
}
.avs-shot-time { margin-left: auto; font-size: 11.5px; color: var(--dsw-alias-label-secondary, #6b7280); }
.avs-shot-desc { margin: 0; font-size: 13px; line-height: 1.7; }
.avs-prompt {
  margin: 0; padding: 8px 10px; border-radius: 8px; font-size: 12px; line-height: 1.65;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: var(--dsw-alias-label-secondary, #6b7280);
  background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.06));
  word-break: break-word;
}
.avs-narr { margin: 0; font-size: 12.5px; line-height: 1.6; color: var(--dsw-alias-label-secondary, #6b7280); }
.avs-shot-foot { display: flex; justify-content: flex-end; }
.avs-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
  flex: 1; min-height: 240px; padding: 24px; text-align: center;
  border: 1px dashed var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.32)); border-radius: 12px;
  color: var(--dsw-alias-label-secondary, #6b7280);
}
.avs-empty-title { margin: 0; font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary, inherit); }
.avs-empty-hint { margin: 0; font-size: 12.5px; line-height: 1.6; }
.avs-version { margin-left: auto; font-size: 11px; opacity: 0.7; letter-spacing: 0.4px; }
.avs-send-inline { width: 100%; height: 36px; }
.avs-error {
  display: flex; flex-direction: column; gap: 8px; padding: 16px; border-radius: 12px;
  border: 1px solid var(--dsw-alias-state-error-primary, #d9534f);
  background: var(--dsw-alias-bg-layer-1, transparent);
}
.avs-error-title { margin: 0; font-size: 14px; font-weight: 650; color: var(--dsw-alias-state-error-primary, #d9534f); }
.avs-error-body {
  margin: 0; font-size: 12px; line-height: 1.65; word-break: break-word;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: var(--dsw-alias-label-primary, inherit);
}
.avs-error-hint { margin: 0; font-size: 12px; color: var(--dsw-alias-label-secondary, #6b7280); }
.avs-pluginOpen {
  display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box;
  height: 30px; padding: 0 14px; border-radius: 8px; cursor: pointer;
  font: inherit; font-size: 13px; line-height: 20px;
  color: var(--dsw-alias-label-primary, inherit);
  border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.4));
  background: var(--dsw-alias-bg-layer-1, transparent);
}
.avs-pluginOpen:hover { background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.12)); }
.avs-pluginOpen:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary, #4d6bfe); outline-offset: 3px; }
@media (max-width: 900px) {
  .avs-grid { grid-template-columns: minmax(0, 1fr); }
  .avs-form { position: static; }
}
`;

    function installStyles() {
      if (typeof document === 'undefined') return function noop() {};
      const previous = document.getElementById(STYLE_ID);
      if (previous && previous.parentNode) previous.parentNode.removeChild(previous);
      const element = document.createElement('style');
      element.id = STYLE_ID;
      element.textContent = CSS;
      document.head.appendChild(element);
      return function removeStyles() {
        if (element.parentNode) element.parentNode.removeChild(element);
      };
    }

    function SidebarIcon(props) {
      const size = props && typeof props.size === 'number' ? props.size : 16;
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': true,
      },
      h('rect', {
        x: 2.4, y: 5.2, width: 17.2, height: 13.6, rx: 3.4,
        stroke: 'currentColor', strokeWidth: 1.6, opacity: 0.92,
      }),
      h('path', { d: 'M10.1 9.6v4.8l4.2-2.4z', fill: 'currentColor' }),
      h('path', { d: 'M19.2 1.9l.62 1.86 1.86.62-1.86.62-.62 1.86-.62-1.86-1.86-.62 1.86-.62z', fill: 'currentColor' }));
    }

    class PageBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { error: null };
      }

      static getDerivedStateFromError(error) {
        return { error: error };
      }

      componentDidCatch(error, info) {
        if (typeof console !== 'undefined' && typeof console.error === 'function') {
          console.error('[ai-video-studio] panel render failed', error, info);
        }
      }

      render() {
        if (this.state.error) {
          const message = this.state.error && this.state.error.message
            ? String(this.state.error.message)
            : String(this.state.error);
          return h('div', { className: 'avs-page' },
            h('div', { className: 'avs-inner' },
              h('div', { className: 'avs-error', role: 'alert' },
                h('p', { className: 'avs-error-title' }, '工作台渲染出错'),
                h('p', { className: 'avs-error-body' }, message),
                h('p', { className: 'avs-error-hint' }, '把这段文字发给我即可定位。'))));
        }
        return this.props.children;
      }
    }

    function OpenStudioAction(props) {
      const subject = props && props.subject;
      if (!subject) return null;
      const kind = subject.kind;
      if (kind !== 'bundle' && kind !== 'row') return null;
      const pkg = subject.pkg;
      if (!pkg || pkg.name !== PACKAGE_NAME) return null;
      if (kind === 'row' && !(subject.row && subject.row.moduleName === PACKAGE_NAME)) return null;

      let label = ZH['action.open'];
      if (props && typeof props.t === 'function') {
        const value = props.t('action.open');
        if (value && value !== 'action.open') label = value;
      }

      const onOpen = props && props.onOpen;
      return h('button', {
        type: 'button',
        className: 'avs-pluginOpen',
        onClick: function openStudio() {
          if (typeof onOpen === 'function') onOpen();
        },
      }, label);
    }

    function StudioPage(props) {
      return h(PageBoundary, null, h(StudioPageBody, props));
    }

    function StudioPageBody(props) {
      const host = (props && props.host) || {};
      let active = 'zh';
      try {
        if (host.locale && typeof host.locale.getLocale === 'function') {
          active = host.locale.getLocale().active || 'zh';
        }
      } catch (error) {
        active = 'zh';
      }
      const lang = String(active).toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
      const dictionary = lang === 'en' ? EN : ZH;
      const providedT = props && typeof props.t === 'function' ? props.t : null;
      const rawT = function dictionaryLookup(key) {
        if (providedT) {
          try {
            const value = providedT(key);
            if (value && value !== key) return value;
          } catch (error) {
            /* fall back to the bundled dictionary */
          }
        }
        return dictionary[key] || key;
      };
      const t = function translate(key, params) { return formatText(rawT(key), params); };

      const [draft, setDraft] = useState(loadDraft);
      const [notice, setNotice] = useState('');

      useEffect(function persistDraft() {
        saveDraft(draft);
      }, [draft]);

      useEffect(function clearNotice() {
        if (!notice) return undefined;
        const timer = setTimeout(function dismiss() { setNotice(''); }, 2600);
        return function cancel() { clearTimeout(timer); };
      }, [notice]);

      const ready = draft.idea.trim().length > 0;
      const currentStyle = styleById(draft.style);
      const category = currentStyle.category;
      const family = category === 'knowledge' ? currentStyle.family : '';
      const exampleKeys = category === 'knowledge'
        ? ['k1', 'k2', 'k3']
        : ['city', 'breakfast', 'myth'];

      const shots = useMemo(function computeShots() {
        if (!ready) return [];
        return buildShots(draft, lang);
      }, [ready, draft.idea, draft.style, draft.ratio, draft.duration, draft.count, draft.narration, draft.seed, lang]);

      const agentPrompt = useMemo(function computePrompt() {
        return buildAgentPrompt(draft, shots, lang, currentStyle);
      }, [draft.idea, draft.project, draft.ratio, draft.duration, draft.narration, shots, lang, currentStyle, t]);

      const seconds = shots.length * draft.duration;

      const update = useCallback(function updateDraft(patch) {
        setDraft(function merge(previous) { return Object.assign({}, previous, patch); });
      }, []);

      const onCopy = useCallback(function handleCopy(text) {
        copyText(text).then(function done(ok) {
          setNotice(t(ok ? 'notice.copied' : 'notice.copyFailed'));
        });
      }, [t]);

      const onSend = useCallback(function handleSend() {
        const workspace = host.uiWorkspace;
        if (!workspace || typeof workspace.startSession !== 'function') {
          setNotice(t('notice.noWorkspace'));
          return;
        }
        try {
          /* startSession already navigates to the resolved blank Session.
             A second navigation here would supersede that open and drop the
             viewer back on the previously selected Session. */
          const pending = workspace.startSession(undefined, {
            prompt: agentPrompt,
            whenDraftExists: 'append',
          });
          if (pending && typeof pending.then === 'function') {
            pending.catch(function startFailed(error) {
              if (typeof console !== 'undefined' && typeof console.error === 'function') {
                console.error('[ai-video-studio] startSession failed', error);
              }
              setNotice(t('notice.failed'));
            });
          }
        } catch (error) {
          if (typeof console !== 'undefined' && typeof console.error === 'function') {
            console.error('[ai-video-studio] startSession failed', error);
          }
          setNotice(t('notice.failed'));
        }
      }, [agentPrompt, t]);

      const field = function field(label, control) {
        return h('div', { className: 'avs-field' },
          h('span', { className: 'avs-label' }, label),
          control);
      };

      const chips = function chips(items, value, onPick, label) {
        return h('div', { className: 'avs-chips' }, items.map(function chip(item) {
          return h('button', {
            key: String(item),
            type: 'button',
            className: 'avs-chip',
            'data-active': String(value === item),
            'aria-pressed': value === item,
            onClick: function pick() { onPick(item); },
          }, label ? label(item) : String(item));
        }));
      };

      const shotCard = function shotCard(shot) {
        return h('article', { key: shot.no, className: 'avs-shot' },
          h('div', { className: 'avs-shot-head' },
            h('span', { className: 'avs-shot-no' }, shot.no),
            h('span', { className: 'avs-tag' }, shot.duration + 's'),
            shot.tags.map(function tag(text, tagIndex) {
              return h('span', { key: String(tagIndex), className: 'avs-tag' }, text);
            }),
            h('span', { className: 'avs-shot-time' }, shot.start + '–' + shot.end + 's')),
          h('p', { className: 'avs-shot-desc' }, shot.desc),
          h('p', { className: 'avs-prompt' }, shot.prompt),
          shot.narration ? h('p', { className: 'avs-narr' }, shot.narration) : null,
          h('div', { className: 'avs-shot-foot' },
            h('button', {
              type: 'button',
              className: 'avs-btn avs-btn-tiny',
              onClick: function copyShot() { onCopy(shot.prompt); },
            }, t('board.copy'))));
      };

      return h('div', { className: 'avs-page' },
        h('div', { className: 'avs-inner' },
          h('header', { className: 'avs-head' },
            h('div', null,
              h('h1', { className: 'avs-title' }, t('panel.title')),
              h('p', { className: 'avs-sub' }, t('panel.subtitle'))),
            h('div', { className: 'avs-actions' },
              h('button', {
                type: 'button',
                className: 'avs-btn',
                disabled: !ready,
                onClick: function copyAll() { onCopy(agentPrompt); },
              }, t('action.copyAll')),
              h('button', {
                type: 'button',
                className: 'avs-btn avs-btn-primary',
                disabled: !ready,
                onClick: onSend,
              }, t('action.send')))),
          notice ? h('div', { className: 'avs-notice', role: 'status' }, notice) : null,
          h('div', { className: 'avs-grid' },
            h('section', { className: 'avs-card avs-form' },
              h('div', { className: 'avs-field' },
                h('span', { className: 'avs-label' }, t('field.category')),
                chips(['narrative', 'knowledge'], category, function pickCategory(value) {
                  if (value === category) return;
                  update({
                    style: value === 'knowledge' ? DEFAULT_KNOWLEDGE_STYLE : NARRATIVE_STYLES[0].id,
                  });
                }, function categoryLabel(value) { return t('category.' + value); })),
              field(t('field.project'), h('input', {
                className: 'avs-input',
                type: 'text',
                value: draft.project,
                placeholder: t('field.project.placeholder'),
                onChange: function changeProject(event) { update({ project: event.target.value }); },
              })),
              field(t('field.idea'), h('textarea', {
                className: 'avs-textarea',
                rows: 5,
                value: draft.idea,
                placeholder: t('field.idea.placeholder'),
                onChange: function changeIdea(event) { update({ idea: event.target.value }); },
              })),
              h('div', { className: 'avs-field' },
                h('span', { className: 'avs-label' }, t('example.label')),
                h('div', { className: 'avs-chips' },
                  exampleKeys.map(function example(key) {
                    return h('button', {
                      key,
                      type: 'button',
                      className: 'avs-chip',
                      onClick: function useExample() { update({ idea: t('example.' + key + '.idea') }); },
                    }, t('example.' + key + '.name'));
                  }))),
              category === 'knowledge' ? h('div', { className: 'avs-field' },
                h('span', { className: 'avs-label' }, t('field.family')),
                chips(KNOWLEDGE_FAMILIES.map(function familyId(item) { return item.id; }), family, function pickFamily(value) {
                  update({ style: firstStyleOfFamily(value).id });
                }, function familyLabel(value) {
                  for (const item of KNOWLEDGE_FAMILIES) {
                    if (item.id === value) return lang === 'en' ? item.en : item.zh;
                  }
                  return value;
                })) : null,
              h('div', { className: 'avs-field' },
                h('span', { className: 'avs-label' }, t('field.style')),
                chips(stylesOfCategory(category, family).map(function styleId(item) { return item.id; }), draft.style, function pickStyle(value) {
                  update({ style: value });
                }, function styleLabel(value) {
                  const entry = styleById(value);
                  return lang === 'en' ? entry.en : entry.zh;
                })),
              category === 'knowledge' ? h('p', { className: 'avs-hint' }, t('knowledge.hint')) : null,
              h('div', { className: 'avs-field' },
                h('span', { className: 'avs-label' }, t('field.ratio')),
                chips(RATIOS, draft.ratio, function pickRatio(value) { update({ ratio: value }); })),
              h('div', { className: 'avs-field' },
                h('span', { className: 'avs-label' }, t('field.duration')),
                chips(DURATIONS, draft.duration, function pickDuration(value) {
                  update({ duration: value });
                }, function durationLabel(value) { return value + 's'; })),
              h('div', { className: 'avs-field' },
                h('span', { className: 'avs-label' }, t('field.count')),
                chips(COUNTS, draft.count, function pickCount(value) { update({ count: value }); })),
              h('label', { className: 'avs-switch' },
                h('input', {
                  type: 'checkbox',
                  checked: draft.narration,
                  onChange: function toggleNarration(event) { update({ narration: event.target.checked }); },
                }),
                h('span', null, t(category === 'knowledge' ? 'field.captions' : 'field.narration'))),
              h('div', { className: 'avs-meta' },
                h('span', null, t('board.summary', { count: shots.length, seconds })),
                seconds >= 60 ? h('span', null, (Math.round((seconds / 60) * 10) / 10) + ' ' + t('unit.minute')) : null,
                h('span', null, draft.ratio),
                h('span', { className: 'avs-version' }, BUILD)),
              h('button', {
                type: 'button',
                className: 'avs-btn avs-btn-primary avs-send-inline',
                disabled: !ready,
                onClick: onSend,
              }, t('action.send'))),
            h('section', { className: 'avs-card avs-board' },
              h('div', { className: 'avs-board-head' },
                h('h2', { className: 'avs-board-title' },
                  t('board.title'),
                  h('span', { className: 'avs-count' }, String(shots.length))),
                h('button', {
                  type: 'button',
                  className: 'avs-btn',
                  disabled: !ready,
                  onClick: function regenerate() { update({ seed: (draft.seed || 0) + 1 }); },
                }, t('board.regenerate'))),
              shots.length === 0
                ? h('div', { className: 'avs-empty' },
                  h('p', { className: 'avs-empty-title' }, t('board.empty.title')),
                  h('p', { className: 'avs-empty-hint' }, t('board.empty.hint')))
                : h('div', { className: 'avs-shots' }, shots.map(shotCard))))));
    }

    function apply(ctx) {
      const read = typeof ctx.get === 'function'
        ? function getService(name) { return ctx.get(name); }
        : function readService(name) { return ctx[name]; };

      const slots = read('slots');
      if (!slots) return;

      const localeService = read('locale');
      if (localeService && typeof localeService.register === 'function') {
        ctx.effect(function registerChinese() { return localeService.register(NS, 'zh', ZH); }, 'ai-video-studio.locale.zh');
        ctx.effect(function registerEnglish() { return localeService.register(NS, 'en', EN); }, 'ai-video-studio.locale.en');
      }

      const host = {
        get locale() { return read('locale'); },
        get layout() { return read('layout'); },
        get uiWorkspace() { return read('uiWorkspace'); },
      };

      const sidebarLabel = function sidebarLabel() {
        try {
          const service = read('locale');
          if (service && typeof service.bind === 'function') {
            const translate = service.bind(NS);
            const value = translate('panel.title');
            if (value && value !== 'panel.title') return value;
          }
        } catch (error) {
          /* fall through to the bundled default */
        }
        return ZH['panel.title'];
      };

      ctx.effect(function mountStyles() { return installStyles(); }, 'ai-video-studio.styles');

      const stopMain = slots.inject('main', function declareMain() {
        return slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
          inject: function pageProps() { return { host }; },
        }, StudioPage);
      });

      const stopSidebar = slots.inject('sidebar.panellist', function declareSidebar() {
        return slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 12,
          label: sidebarLabel,
        }, SidebarIcon);
      });

      const stopDetail = slots.inject('plugins.detail.actions', function declareDetailAction() {
        return slots.register({
          name: 'plugins.detail.actions',
          id: 'ai-video-studio-open',
          order: 20,
          locale: NS,
          inject: function detailProps() {
            return {
              onOpen: function openStudio() {
                const layout = read('layout');
                if (layout && typeof layout.selectPanel === 'function') {
                  layout.selectPanel(PANEL_ID);
                }
              },
            };
          },
        }, OpenStudioAction);
      });

      ctx.effect(function disposeSlots() {
        return function release() {
          stopMain();
          stopSidebar();
          stopDetail();
        };
      }, 'ai-video-studio.slots');
    }

    return { inject: ['slots'], apply };
  },
});
