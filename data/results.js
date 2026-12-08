const dimensionMeta = {
  social: { name: '社交引力', low: '独处充电', high: '人群发光', emoji: '🫧' },
  rational: { name: '清醒脑力', low: '直觉先行', high: '逻辑在线', emoji: '🧠' },
  curiosity: { name: '探索欲', low: '钟爱熟悉', high: '脑洞漫游', emoji: '🪐' },
  drive: { name: '行动野心', low: '随心而行', high: '目标猎手', emoji: '🚀' },
  warmth: { name: '共情温度', low: '边界清晰', high: '柔软共振', emoji: '☀️' },
  resilience: { name: '回血能力', low: '高敏感知', high: '稳定复原', emoji: '🌱' }
}

const archetypes = [
  {
    id: 'spark', emoji: '🌟', name: '人间限定发光体', subtitle: '走到哪里，哪里的剧情就开始加速',
    traits: ['自带开场音效', '对新鲜事零抵抗力', '关键时刻敢往前站'],
    quote: '你不是爱出风头，你只是刚好站在光来的方向。',
    insight: '你靠行动理解世界，越是充满变化的场景，越容易激活你的创造力。你看起来大大咧咧，内心其实很在意自己有没有活得足够尽兴。',
    shadow: '兴奋时容易同时开太多副本，把疲惫误认为“不够努力”。偶尔停下来，不会让你的光变暗。',
    relation: '你喜欢坦荡、有回应的关系。最怕猜来猜去，也最容易被真诚又有趣的人打动。',
    advice: '给热情配一个小日历：一次只拯救一个世界。'
  },
  {
    id: 'strategist', emoji: '🦉', name: '静默控场预言家', subtitle: '话不一定最多，但总能看见隐藏选项',
    traits: ['擅长预判三步以后', '遇事先稳住局面', '不轻易交出信任'],
    quote: '你的安静不是空白，是大脑正在加载完整地图。',
    insight: '你习惯先观察再下注，安全感来自“我知道自己在做什么”。别人以为你很淡定，其实你只是把复杂情绪整理成了可执行清单。',
    shadow: '过度分析会让你错过一些只能边走边懂的答案。不是每个选择都需要证明是最优解。',
    relation: '你慢热但长情。比起热闹表达，你更相信持续出现和具体行动。',
    advice: '每周允许自己做一件“不够聪明但很开心”的事。'
  },
  {
    id: 'healer', emoji: '🌙', name: '月光系情绪翻译官', subtitle: '能听见别人没说出口的那半句话',
    traits: ['共情雷达全天在线', '温柔里藏着原则', '很会记住细小的事'],
    quote: '你给出的理解，常常是别人某一天坚持下去的理由。',
    insight: '你对情绪和氛围有细腻的感知，擅长让人放下防备。你不是没有锋芒，只是更愿意把力量用来保护，而不是证明。',
    shadow: '你容易把别人的天气带回自己的房间。关心别人之前，也要确认自己的电量。',
    relation: '你需要深度、确定和被认真回应。敷衍比争吵更让你难过。',
    advice: '练习一句有魔法的话：“这件事不一定需要我负责。”'
  },
  {
    id: 'explorer', emoji: '🪐', name: '宇宙漫游脑洞家', subtitle: '普通日常在你脑中也能长出平行世界',
    traits: ['想法总比浏览器标签多', '讨厌无聊的标准答案', '擅长跨界连接灵感'],
    quote: '你不是走神，只是短暂访问了另一个宇宙。',
    insight: '你的大脑喜欢寻找新连接。真正驱动你的不是赢，而是发现“原来还可以这样”。一旦找到有趣的命题，你会爆发惊人的专注。',
    shadow: '灵感太多时，完成反而变难。你需要的不是更多可能，而是给一个可能足够长的时间。',
    relation: '精神同频比表面条件重要。能和你交换奇怪想法的人，很容易拿到长期通行证。',
    advice: '把最喜欢的一个脑洞做成哪怕 10 分钟的现实。'
  },
  {
    id: 'captain', emoji: '🦁', name: '温柔野心领航员', subtitle: '既想抵达远方，也不想把谁落下',
    traits: ['目标感藏不住', '关键时刻很可靠', '比想象中更心软'],
    quote: '你的野心不是赢过谁，而是有能力守住重要的一切。',
    insight: '你对自己有要求，也愿意为在乎的人承担。你真正想要的是掌握人生方向，同时让这段旅程对身边的人也有意义。',
    shadow: '习惯做主心骨，会让你忘记自己也可以求助。可靠不是必须永远坚强。',
    relation: '你欣赏独立又真诚的人。关系里最大的浪漫，是彼此支持对方成为更好的人。',
    advice: '下次说“我来”之前，先问一句“谁能和我一起？”'
  },
  {
    id: 'anchor', emoji: '🐋', name: '深海系定心锚', subtitle: '世界再吵，你也能慢慢找回自己的节奏',
    traits: ['情绪不轻易带走你', '越到大事越沉稳', '拥有自己的内在秩序'],
    quote: '你不争抢浪尖，因为你知道真正的力量来自深处。',
    insight: '你喜欢可持续的节奏，不会轻易被外界催促。你的稳定并非迟钝，而是理解很多事都有自己的季节。',
    shadow: '太能自我消化，有时会让别人误以为你不需要靠近。表达需要不是麻烦别人。',
    relation: '你重视舒服、可信和长久。轰轰烈烈不如一次次说到做到。',
    advice: '让一个信任的人知道：最近你真正需要的是什么。'
  },
  {
    id: 'fox', emoji: '🦊', name: '清醒浪漫双面狐', subtitle: '一半理性看地图，一半感性追晚风',
    traits: ['脑子清醒，心却很软', '能理解复杂的人性', '有分寸也有想象力'],
    quote: '你最迷人的地方，是看透以后仍愿意相信美好。',
    insight: '你能在理性和感受之间来回切换，既不会轻易被情绪淹没，也不愿把人生过成冷冰冰的公式。复杂是你的天赋。',
    shadow: '你偶尔会同时理解所有人的立场，却忘了自己也该有明确立场。',
    relation: '你喜欢有边界的亲密：彼此自由，但关键时刻绝不缺席。',
    advice: '不用每次都做最周全的人，真实比滴水不漏更可爱。'
  }
]

const fortunes = [
  { emoji: '🌈', title: '好运正在换乘', text: '接下来 30 天，你会遇到一件“本来没抱希望，却意外顺利”的小事。别急着说只是运气——那也是过去的你悄悄攒下的回声。', lucky: '幸运提示：多穿一点明亮的颜色' },
  { emoji: '🍑', title: '人缘值偷偷上涨', text: '近期会有人因为你的一个小细节，对你好感大增。你不需要刻意营业，真诚就是你最强的社交滤镜。', lucky: '幸运提示：主动回复那条搁置的消息' },
  { emoji: '💫', title: '灵感流星雨预警', text: '一个困扰你许久的问题，会在洗澡、散步或发呆时突然有答案。记得马上记下来，宇宙的草稿纸保质期很短。', lucky: '幸运提示：睡前把手机备忘录打开' },
  { emoji: '💌', title: '心动剧情加载中', text: '你会收到一次真诚的肯定，可能来自熟人，也可能来自意外的新朋友。请大方收下，不要再用“哪有”把好运退回去。', lucky: '幸运提示：周五傍晚留一点空白' },
  { emoji: '🪙', title: '财富磁场微微发热', text: '最近适合整理旧物和旧计划。某个被你忽略的东西，可能藏着省钱、赚钱或重新出发的小机会。', lucky: '幸运提示：先整理最乱的那个抽屉' },
  { emoji: '🌱', title: '人生正在长新叶', text: '你以为自己没有变化，其实内心已经完成一次安静升级。下一次面对相似的难题，你会发现自己比想象中更从容。', lucky: '幸运提示：相信那个越来越笃定的直觉' },
  { emoji: '🧲', title: '愿望吸引力增强', text: '一件你反复想象的事开始靠近现实。它未必用你预想的方式出现，所以别只盯着正门，好消息偶尔也会翻窗。', lucky: '幸运提示：数字 7 会带来好心情' },
  { emoji: '☀️', title: '低电量模式即将结束', text: '接下来会有一段轻盈的日子，睡眠、心情或效率中至少有一项明显回升。你不必立刻做大事，先享受能量回来的感觉。', lucky: '幸运提示：去晒十分钟太阳' }
]

function clamp(value) {
  return Math.max(18, Math.min(96, Math.round(value)))
}

function calculate(answers) {
  const raw = { social: 50, rational: 50, curiosity: 50, drive: 50, warmth: 50, resilience: 50 }
  Object.keys(answers).forEach(key => {
    const score = answers[key].score || {}
    Object.keys(score).forEach(dimension => {
      if (raw[dimension] !== undefined) raw[dimension] += score[dimension]
    })
  })
  Object.keys(raw).forEach(key => { raw[key] = clamp(raw[key]) })

  // 题目对不同维度的天然加分密度不同，先用题库基线做中心化，
  // 再比较人格信号，避免“共情题较多”让某一种结果垄断。
  const baseline = { social: 64, rational: 74, curiosity: 70, drive: 72, warmth: 84, resilience: 70 }
  const z = {}
  Object.keys(raw).forEach(key => { z[key] = raw[key] - baseline[key] })
  const archetypeScores = {
    spark: z.social * 1.2 + z.drive * 0.65 + z.curiosity * 0.35,
    strategist: z.rational * 1.15 + z.resilience * 0.5 - z.social * 0.2,
    healer: z.warmth * 1.3 - z.drive * 0.15,
    explorer: z.curiosity * 1.35 + z.social * 0.15,
    captain: z.drive * 1.15 + z.warmth * 0.4 + z.resilience * 0.2,
    anchor: z.resilience * 1.3 + z.rational * 0.25 - z.social * 0.2,
    fox: z.rational * 0.8 + z.warmth * 0.8 + z.curiosity * 0.3 + 3
  }

  let winner = archetypes[0]
  let winnerScore = -Infinity
  archetypes.forEach(item => {
    const value = archetypeScores[item.id]
    if (value > winnerScore) {
      winner = item
      winnerScore = value
    }
  })

  const dimensions = Object.keys(dimensionMeta).map(key => {
    const meta = dimensionMeta[key]
    const value = raw[key]
    return {
      key,
      name: meta.name,
      emoji: meta.emoji,
      value,
      label: value >= 60 ? meta.high : value <= 43 ? meta.low : '奇妙平衡'
    }
  })

  return Object.assign({}, winner, {
    scores: raw,
    dimensions,
    rarity: 7 + Math.floor(Math.random() * 12),
    reportNo: String(Date.now()).slice(-8)
  })
}

function randomFortune(seed) {
  const index = Math.abs(Number(seed) || Date.now()) % fortunes.length
  return fortunes[index]
}

module.exports = { calculate, randomFortune }
