const DIMENSIONS = ['social', 'rational', 'curiosity', 'drive', 'warmth', 'resilience']

function option(emoji, text, value, score, hint) {
  return { emoji, text, value, score: score || {}, hint: hint || '' }
}

const constellationOptions = [
  option('♈', '白羊座', 'aries', { drive: 5, social: 2 }, '3月21日—4月19日'),
  option('♉', '金牛座', 'taurus', { resilience: 5, rational: 2 }, '4月20日—5月20日'),
  option('♊', '双子座', 'gemini', { curiosity: 5, social: 3 }, '5月21日—6月21日'),
  option('♋', '巨蟹座', 'cancer', { warmth: 5, resilience: 1 }, '6月22日—7月22日'),
  option('♌', '狮子座', 'leo', { drive: 4, social: 4 }, '7月23日—8月22日'),
  option('♍', '处女座', 'virgo', { rational: 5, drive: 2 }, '8月23日—9月22日'),
  option('♎', '天秤座', 'libra', { warmth: 3, social: 3 }, '9月23日—10月23日'),
  option('♏', '天蝎座', 'scorpio', { resilience: 4, rational: 3 }, '10月24日—11月22日'),
  option('♐', '射手座', 'sagittarius', { curiosity: 5, drive: 3 }, '11月23日—12月21日'),
  option('♑', '摩羯座', 'capricorn', { drive: 5, resilience: 3 }, '12月22日—1月19日'),
  option('♒', '水瓶座', 'aquarius', { curiosity: 5, rational: 2 }, '1月20日—2月18日'),
  option('♓', '双鱼座', 'pisces', { warmth: 5, curiosity: 2 }, '2月19日—3月20日')
]

const zodiacOptions = [
  option('🐭', '鼠', 'rat', { curiosity: 3, rational: 2 }),
  option('🐮', '牛', 'ox', { resilience: 4, drive: 2 }),
  option('🐯', '虎', 'tiger', { drive: 4, social: 2 }),
  option('🐰', '兔', 'rabbit', { warmth: 4, resilience: 1 }),
  option('🐲', '龙', 'dragon', { drive: 4, curiosity: 2 }),
  option('🐍', '蛇', 'snake', { rational: 4, resilience: 2 }),
  option('🐴', '马', 'horse', { social: 3, drive: 3 }),
  option('🐑', '羊', 'goat', { warmth: 4, curiosity: 1 }),
  option('🐵', '猴', 'monkey', { curiosity: 4, social: 2 }),
  option('🐔', '鸡', 'rooster', { rational: 3, drive: 3 }),
  option('🐶', '狗', 'dog', { warmth: 4, resilience: 2 }),
  option('🐷', '猪', 'pig', { warmth: 3, social: 2 })
]

const introQuestions = [
  {
    id: 'constellation',
    kicker: '宇宙接头暗号',
    title: '先把你的星座交出来',
    subtitle: '放心，不会因为水逆扣你的分',
    layout: 'grid',
    options: constellationOptions
  },
  {
    id: 'gender',
    kicker: '人物设定',
    title: '这次故事里的你是？',
    subtitle: '只用于调整报告措辞，不给灵魂贴标签',
    layout: 'list',
    options: [
      option('🙋‍♀️', '女生', 'female', { warmth: 1 }),
      option('🙋‍♂️', '男生', 'male', { drive: 1 }),
      option('🪐', '不想被定义', 'other', { curiosity: 2 })
    ]
  },
  {
    id: 'zodiac',
    kicker: '东方隐藏属性',
    title: '你的生肖是哪位小伙伴？',
    subtitle: '不知道也没关系，问问家里最懂你的那位',
    layout: 'grid',
    options: zodiacOptions
  },
  {
    id: 'rewind',
    kicker: '命运修改器',
    title: '如果能回到过去，你最想改写什么？',
    subtitle: '第一反应，通常比深思熟虑更诚实',
    layout: 'list',
    options: [
      option('💰', '金钱：早点搞懂财富密码', 'money', { rational: 5, drive: 3 }),
      option('👑', '权力：把选择权握在手里', 'power', { drive: 6, social: 2 }),
      option('📚', '学业：让当年的脑子开个挂', 'study', { curiosity: 5, rational: 3 }),
      option('🚀', '事业：少绕路，早一点发光', 'career', { drive: 6, resilience: 2 }),
      option('💗', '爱情：抱紧或避开某个人', 'love', { warmth: 6, resilience: -1 }),
      option('🏠', '亲情：把没说的话都说完', 'family', { warmth: 6, resilience: 2 }),
      option('🍀', '健康：认真照顾自己和重要的人', 'health', { resilience: 5, rational: 2 })
    ]
  }
]

const rewindBranches = {
  money: [
    { id: 'money_1', kicker: '财富支线', title: '突然到账 100 万，你会先？', subtitle: '没有标准答案，只有真实消费人格', options: [
      option('📈', '做一份稳健配置，让钱生钱', 'invest', { rational: 6, resilience: 3 }),
      option('🏡', '改善生活，先把安全感焊死', 'secure', { warmth: 2, resilience: 5 }),
      option('✈️', '去看世界，体验才是硬通货', 'experience', { curiosity: 6, social: 2 }),
      option('🎁', '给在乎的人安排惊喜', 'share', { warmth: 6, social: 2 })
    ]},
    { id: 'money_2', kicker: '价值侦察', title: '你觉得真正的“有钱”更像？', options: [
      option('🛟', '遇事不慌，有退路', 'safety', { resilience: 6 }),
      option('🕊️', '随时能对不喜欢的事说不', 'freedom', { drive: 4, curiosity: 3 }),
      option('🥂', '能和喜欢的人分享好生活', 'together', { warmth: 5, social: 3 }),
      option('🏆', '证明自己的判断是对的', 'proof', { drive: 5, rational: 3 })
    ]}
  ],
  power: [
    { id: 'power_1', kicker: '王座支线', title: '当所有人都等你拍板，你会？', options: [
      option('⚡', '迅速定方向，边走边修', 'fast', { drive: 6, resilience: 2 }),
      option('🧠', '听完各方意见再做决策', 'listen', { rational: 5, warmth: 2 }),
      option('🧩', '把决定权交给最专业的人', 'delegate', { rational: 4, social: 3 }),
      option('🫣', '先想办法把锅变成蛋糕', 'defuse', { curiosity: 3, resilience: 2 })
    ]},
    { id: 'power_2', kicker: '影响力扫描', title: '你最想拥有哪种影响力？', options: [
      option('📣', '一句话让人愿意行动', 'inspire', { social: 5, drive: 4 }),
      option('🧭', '在混乱里指出正确方向', 'guide', { rational: 5, drive: 3 }),
      option('🫶', '让身边人安心做自己', 'support', { warmth: 6 }),
      option('💡', '提出没人想到的新玩法', 'invent', { curiosity: 6 })
    ]}
  ],
  study: [
    { id: 'study_1', kicker: '学霸支线', title: '学一个全新技能，你通常怎么开局？', options: [
      option('🗺️', '先搭知识地图，再逐个击破', 'map', { rational: 6, drive: 2 }),
      option('🎮', '直接上手，失败了再查攻略', 'play', { curiosity: 5, resilience: 3 }),
      option('👥', '找个厉害的人带我入门', 'mentor', { social: 4, curiosity: 2 }),
      option('🔥', '三分钟热度也要热得惊天动地', 'spark', { curiosity: 5, drive: 1 })
    ]},
    { id: 'study_2', kicker: '成长密码', title: '哪种夸奖最让你暗爽？', options: [
      option('🧠', '“你真的很聪明”', 'smart', { rational: 5 }),
      option('🧗', '“你居然坚持下来了”', 'persistent', { resilience: 6 }),
      option('✨', '“你想法太特别了”', 'original', { curiosity: 6 }),
      option('🌱', '“和你一起进步很舒服”', 'kind', { warmth: 5, social: 2 })
    ]}
  ],
  career: [
    { id: 'career_1', kicker: '事业支线', title: '理想工作突然向你招手，但风险不小？', options: [
      option('🚀', '先上车，座位以后再找', 'jump', { drive: 6, curiosity: 3 }),
      option('🧮', '算清最坏结果再决定', 'calculate', { rational: 6, resilience: 2 }),
      option('🤝', '找可信的人一起干', 'partner', { social: 4, warmth: 2 }),
      option('🌙', '保留主业，晚上偷偷试', 'side', { resilience: 4, rational: 3 })
    ]},
    { id: 'career_2', kicker: '成就感取样', title: '哪一刻最让你觉得“我可以”？', options: [
      option('🏁', '拿下别人觉得不可能的目标', 'win', { drive: 6 }),
      option('🛠️', '把复杂问题解决得很漂亮', 'solve', { rational: 6 }),
      option('🌟', '做出属于自己的独特作品', 'create', { curiosity: 6 }),
      option('🌻', '我的努力真的帮到了别人', 'help', { warmth: 6 })
    ]}
  ],
  love: [
    { id: 'love_1', kicker: '心动支线', title: '喜欢的人半天没回消息，你脑内更像？', options: [
      option('🧘', '在忙吧，我继续做自己的事', 'calm', { resilience: 6, rational: 2 }),
      option('🎬', '已经脑补到大结局了', 'imagine', { curiosity: 3, warmth: 3, resilience: -2 }),
      option('📱', '发个有趣的东西自然续上', 'ping', { social: 5, warmth: 2 }),
      option('🧊', '好，那我也冷静冷静', 'withdraw', { rational: 3, resilience: 1 })
    ]},
    { id: 'love_2', kicker: '亲密关系雷达', title: '最戳你的浪漫是哪一种？', options: [
      option('📝', '记得我随口说过的小事', 'remember', { warmth: 6 }),
      option('🌍', '陪我一起去冒险', 'adventure', { curiosity: 5, social: 2 }),
      option('🛡️', '关键时刻坚定站在我这边', 'stand', { resilience: 4, warmth: 4 }),
      option('🪄', '懂我的奇怪，还觉得可爱', 'understand', { warmth: 5, curiosity: 2 })
    ]}
  ],
  family: [
    { id: 'family_1', kicker: '家人支线', title: '家里人嘴硬但明显需要你，你会？', options: [
      option('🍲', '不多问，默默把事做好', 'do', { warmth: 5, resilience: 3 }),
      option('🗣️', '拉着聊透，别让情绪过夜', 'talk', { warmth: 5, social: 3 }),
      option('😂', '先用玩笑把气氛救回来', 'joke', { social: 5, resilience: 2 }),
      option('📋', '分析问题，给出解决清单', 'plan', { rational: 6, warmth: 1 })
    ]},
    { id: 'family_2', kicker: '归属感坐标', title: '“家”的核心对你来说是？', options: [
      option('🛋️', '不用表演，能彻底放松', 'rest', { resilience: 5 }),
      option('🤲', '无论怎样都有人接住你', 'support', { warmth: 6 }),
      option('📸', '一起创造的共同记忆', 'memory', { warmth: 4, social: 3 }),
      option('🌳', '让我有底气去更远的地方', 'root', { drive: 3, resilience: 4 })
    ]}
  ],
  health: [
    { id: 'health_1', kicker: '生命值支线', title: '身体发来“该休息了”的通知，你通常？', options: [
      option('🛌', '收到，立刻切换省电模式', 'rest', { resilience: 6, rational: 2 }),
      option('☕', '再撑一下，忙完这一波', 'push', { drive: 5, resilience: -2 }),
      option('🏃', '用运动把状态拉回来', 'move', { drive: 3, resilience: 4 }),
      option('📞', '找个人聊聊，情绪先排毒', 'talk', { social: 4, warmth: 3 })
    ]},
    { id: 'health_2', kicker: '能量补给站', title: '哪种治愈方式对你最有效？', options: [
      option('🌲', '去自然里重启', 'nature', { resilience: 6, curiosity: 2 }),
      option('🍜', '认真吃一顿喜欢的', 'food', { warmth: 3, resilience: 3 }),
      option('🎧', '关掉世界，一个人沉浸', 'alone', { curiosity: 3, resilience: 4, social: -2 }),
      option('🫂', '和喜欢的人见面', 'people', { social: 5, warmth: 4 })
    ]}
  ]
}

const elementQuestion = {
  fire: { id: 'element_fire', kicker: '火象能量测试', title: '计划突然被打乱，你的第一反应？', options: [
    option('🔥', '那就临场发挥，反而更刺激', 'improvise', { drive: 5, resilience: 4 }),
    option('🧯', '先控制局面，再找新路线', 'control', { rational: 4, drive: 3 }),
    option('😤', '可以改，但让我先气三分钟', 'vent', { warmth: 1, resilience: 1 }),
    option('🎢', '跟着变化走，也许是彩蛋', 'flow', { curiosity: 5, resilience: 3 })
  ]},
  earth: { id: 'element_earth', kicker: '土象稳定性测试', title: '一件事做到 80 分时，你会？', options: [
    option('🔍', '继续抠细节，直到满意', 'polish', { rational: 5, drive: 4 }),
    option('✅', '先交付，迭代比憋大招重要', 'ship', { drive: 5, resilience: 3 }),
    option('👀', '找人试用，看真实反馈', 'feedback', { social: 3, rational: 3 }),
    option('🫠', '开始怀疑前面是不是都错了', 'doubt', { curiosity: 2, resilience: -2 })
  ]},
  air: { id: 'element_air', kicker: '风象脑洞测试', title: '朋友讲到一半跑题了，你会？', options: [
    option('🪁', '一起跑，新的话题更有意思', 'follow', { curiosity: 6, social: 3 }),
    option('🧵', '把线索拉回来：所以后来呢？', 'return', { rational: 4, warmth: 2 }),
    option('💡', '已经从这件事想到一个新点子', 'idea', { curiosity: 6 }),
    option('👂', '他想说什么不重要，想被听见更重要', 'listen', { warmth: 6 })
  ]},
  water: { id: 'element_water', kicker: '水象感应测试', title: '进入一个气氛微妙的房间，你会？', options: [
    option('📡', '立刻感到不对，但先不说', 'sense', { warmth: 5, rational: 2 }),
    option('🌤️', '主动活跃气氛', 'brighten', { social: 5, warmth: 2 }),
    option('🕵️', '观察每个人，拼出发生了什么', 'observe', { rational: 4, curiosity: 3 }),
    option('🚪', '与我无关，保持自己的节奏', 'boundary', { resilience: 5 })
  ]}
}

const zodiacQuestion = {
  action: { id: 'zodiac_action', kicker: '生肖行动力彩蛋', title: '机会只开十分钟的门，你会？', options: [
    option('🏃', '先冲进去再研究地图', 'rush', { drive: 6, curiosity: 3 }),
    option('🔦', '快速确认风险再进', 'check', { rational: 5, drive: 2 }),
    option('📣', '叫上靠谱的人一起', 'team', { social: 5, warmth: 2 }),
    option('🪟', '也许旁边还有一扇更好的门', 'other', { curiosity: 5, resilience: 2 })
  ]},
  strategy: { id: 'zodiac_strategy', kicker: '生肖谋略值彩蛋', title: '一场重要游戏，你更喜欢？', options: [
    option('♟️', '提前算好三步以后', 'plan', { rational: 6 }),
    option('🃏', '藏一张底牌，关键时刻翻盘', 'card', { resilience: 4, rational: 3 }),
    option('🤝', '建立联盟，让大家都能赢', 'ally', { social: 4, warmth: 3 }),
    option('🎲', '制造变量，打破别人预判', 'chaos', { curiosity: 6, drive: 2 })
  ]},
  heart: { id: 'zodiac_heart', kicker: '生肖亲和力彩蛋', title: '陌生人向你释放善意，你会？', options: [
    option('🌷', '加倍回应，今天真美好', 'return', { warmth: 6, social: 3 }),
    option('🔎', '礼貌接住，但会观察动机', 'observe', { rational: 5, resilience: 2 }),
    option('💬', '顺势聊起来，也许会交到朋友', 'chat', { social: 6, curiosity: 2 }),
    option('🫧', '有点不知所措，但会偷偷开心', 'shy', { warmth: 4, social: -1 })
  ]}
}

const coreQuestions = [
  { id: 'party', kicker: '社交电量', title: '一个谁都不认识的聚会，你会站在哪？', options: [
    option('🎤', '人群中心：来都来了，认识一下', 'center', { social: 7, drive: 2 }),
    option('🛋️', '沙发角落：等有趣的人出现', 'corner', { curiosity: 3, social: -2 }),
    option('🍰', '食物旁边：先和蛋糕建立关系', 'food', { resilience: 3, warmth: 2 }),
    option('🚪', '门口附近：保留随时撤退的体面', 'exit', { rational: 3, social: -3 })
  ]},
  { id: 'message', kicker: '聊天人格', title: '朋友发来一句“在吗？”，你会？', options: [
    option('⚡', '秒回：在，怎么了？', 'instant', { warmth: 5, social: 3 }),
    option('🧠', '先猜发生了什么再回', 'guess', { rational: 4, curiosity: 2 }),
    option('🐢', '看到了，但组织语言需要时间', 'later', { rational: 2, social: -2 }),
    option('🎭', '回一个离谱表情包试探气氛', 'meme', { curiosity: 3, social: 4 })
  ]},
  { id: 'conflict', kicker: '冲突模式', title: '意见不合时，你更像哪种玩家？', options: [
    option('⚔️', '观点可以输，逻辑不能塌', 'debate', { rational: 6, drive: 3 }),
    option('🌉', '先找共同点，再谈分歧', 'bridge', { warmth: 5, social: 3 }),
    option('⏸️', '情绪上头时先暂停', 'pause', { resilience: 5, rational: 2 }),
    option('🌫️', '算了，不值得消耗', 'avoid', { resilience: 1, drive: -2 })
  ]},
  { id: 'weekend', kicker: '周末真相', title: '突然多出一个完整周末，你想？', options: [
    option('🗺️', '说走就走，去没去过的地方', 'travel', { curiosity: 6, drive: 2 }),
    option('🛌', '和床进行深度合作', 'sleep', { resilience: 5, social: -2 }),
    option('🥳', '把喜欢的人都约出来', 'friends', { social: 6, warmth: 3 }),
    option('🧱', '做完那件拖了很久的事', 'project', { drive: 5, rational: 3 })
  ]},
  { id: 'mistake', kicker: '翻车现场', title: '发现自己犯了一个不小的错，你会？', options: [
    option('🧰', '立刻补救，先解决再复盘', 'fix', { drive: 5, resilience: 5 }),
    option('📝', '完整复盘，避免再犯', 'review', { rational: 6, resilience: 2 }),
    option('😵', '表面冷静，内心循环播放三天', 'loop', { warmth: 2, resilience: -3 }),
    option('🙋', '坦白并求助，团队一起扛', 'ask', { social: 4, warmth: 3 })
  ]},
  { id: 'secret', kicker: '信任测试', title: '朋友把一个秘密交给你，你会？', options: [
    option('🔐', '自动加密，谁问都不知道', 'lock', { warmth: 5, resilience: 4 }),
    option('🧩', '不外传，但会默默分析前因后果', 'analyze', { rational: 5, curiosity: 2 }),
    option('🫂', '重点不是秘密，是他当时难不难受', 'care', { warmth: 7 }),
    option('😰', '压力好大，希望没听见', 'pressure', { warmth: 3, resilience: -2 })
  ]},
  { id: 'future', kicker: '未来镜头', title: '想到五年后的自己，画面最清晰的是？', options: [
    option('🏆', '完成一件很厉害的事', 'achieve', { drive: 7 }),
    option('🏡', '有稳定舒服的小世界', 'stable', { resilience: 6, warmth: 2 }),
    option('🌍', '体验过许多不同的人生', 'explore', { curiosity: 7 }),
    option('🤍', '身边还是那些重要的人', 'people', { warmth: 7 })
  ]},
  { id: 'compliment', kicker: '隐藏需求', title: '听到哪句话，你会突然鼻子一酸？', options: [
    option('🌙', '“你不用一直那么懂事。”', 'rest', { warmth: 5, resilience: -1 }),
    option('🪄', '“我一直都相信你。”', 'believe', { drive: 4, warmth: 4 }),
    option('🧸', '“在我这里，你可以做自己。”', 'self', { warmth: 6, curiosity: 2 }),
    option('🫡', '“辛苦了，我都看见了。”', 'seen', { resilience: 3, drive: 3 })
  ]},
  { id: 'choice', kicker: '选择困难症检查', title: '两个选项都不错时，你通常？', options: [
    option('📊', '列优缺点，算出最优解', 'list', { rational: 7 }),
    option('🪙', '抛硬币，落下前就知道想要哪个', 'coin', { curiosity: 4, resilience: 2 }),
    option('📞', '问几个信任的人', 'ask', { social: 4, warmth: 2 }),
    option('⏳', '拖到最后，让截止时间替我选', 'delay', { resilience: -2, drive: -2 })
  ]},
  { id: 'spotlight', kicker: '高光时刻', title: '突然被全场夸奖，你的真实反应？', options: [
    option('😎', '谢谢，确实有点东西', 'own', { drive: 5, social: 4 }),
    option('🙈', '嘴上客气，心里放烟花', 'shy', { warmth: 3, social: -1 }),
    option('🤝', '把功劳分给帮助过我的人', 'share', { warmth: 6, social: 2 }),
    option('🔬', '开始想哪里还能更好', 'improve', { rational: 5, drive: 3 })
  ]},
  { id: 'change', kicker: '人生更新包', title: '生活稳定太久，你会？', options: [
    option('🎨', '主动整点新鲜的，哪怕换个发色', 'fresh', { curiosity: 6, drive: 2 }),
    option('🧘', '稳定很好，我享受掌控感', 'stable', { resilience: 6, rational: 2 }),
    option('📚', '表面没变，脑内已经升级几版', 'inner', { curiosity: 5, rational: 3 }),
    option('👯', '看身边的人有没有新计划', 'follow', { social: 4, warmth: 2 })
  ]},
  { id: 'boundary', kicker: '边界感扫描', title: '不想答应的请求摆在面前，你会？', options: [
    option('🚫', '直接拒绝，真诚就是最高效率', 'direct', { drive: 5, resilience: 4 }),
    option('🪶', '温柔解释，尽量不让对方难堪', 'soft', { warmth: 6, rational: 2 }),
    option('🫠', '先答应，然后独自后悔', 'accept', { warmth: 4, resilience: -4 }),
    option('🔁', '给一个双方都能接受的替代方案', 'trade', { rational: 5, warmth: 3 })
  ]},
  { id: 'pressure', kicker: '压力锅测试', title: '事情一起涌来时，你靠什么扛住？', options: [
    option('📋', '拆成清单，一个个消灭', 'list', { rational: 5, resilience: 5 }),
    option('🔥', '截止时间越近，战斗力越强', 'deadline', { drive: 5, resilience: 2 }),
    option('🫂', '和信任的人说一说', 'talk', { warmth: 4, social: 4 }),
    option('🌌', '短暂消失，等能量恢复', 'hide', { resilience: 2, social: -3 })
  ]},
  { id: 'meaning', kicker: '灵魂终极题', title: '你更希望别人怎样记住你？', options: [
    option('🌟', '勇敢做过别人不敢做的事', 'brave', { drive: 7 }),
    option('💡', '留下过独特又有用的想法', 'idea', { curiosity: 6, rational: 3 }),
    option('☀️', '让一些人的世界变暖了', 'warm', { warmth: 7 }),
    option('🌊', '经历很多，依然活得从容', 'calm', { resilience: 7 })
  ]}
]

function answerValue(answers, id) {
  return answers[id] && answers[id].value
}

function constellationElement(value) {
  const map = {
    aries: 'fire', leo: 'fire', sagittarius: 'fire',
    taurus: 'earth', virgo: 'earth', capricorn: 'earth',
    gemini: 'air', libra: 'air', aquarius: 'air',
    cancer: 'water', scorpio: 'water', pisces: 'water'
  }
  return map[value] || 'air'
}

function zodiacGroup(value) {
  if (['tiger', 'dragon', 'horse', 'rooster'].includes(value)) return 'action'
  if (['rat', 'ox', 'snake', 'monkey'].includes(value)) return 'strategy'
  return 'heart'
}

function buildPlan(answers) {
  const rewind = answerValue(answers, 'rewind') || 'career'
  const element = constellationElement(answerValue(answers, 'constellation'))
  const group = zodiacGroup(answerValue(answers, 'zodiac'))
  const branch = rewindBranches[rewind] || rewindBranches.career
  return introQuestions.concat(branch, [elementQuestion[element], zodiacQuestion[group]], coreQuestions)
}

module.exports = {
  DIMENSIONS,
  introQuestions,
  buildPlan
}
