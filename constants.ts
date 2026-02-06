import { AnimalType, AnimalProfile, Question, Option } from './types';

export const ANIMALS: Record<AnimalType, AnimalProfile> = {
  [AnimalType.Rabbit]: {
    id: AnimalType.Rabbit,
    name: "月兔",
    subtitle: "敏锐的逃逸者",
    description: "你拥有极高的敏感度，善于觉察环境中的微小波动。你的温柔是保护色，实际上你总是在寻找安全的精神庇护所。",
    poem: "捣药无声月色寒，惊鸿一瞥入云端。",
    colors: ["#fbcfe8", "#be185d"], // Pink to Rose
    traits: ["敏感", "机警", "纯净"]
  },
  [AnimalType.Maggot]: {
    id: AnimalType.Maggot,
    name: "虚空孑孑",
    subtitle: "腐朽中的炼金术士",
    description: "世人误解你的形态，你却在最黑暗处孕育新生。你拥有极强的适应力与转化力，能在精神的废墟中重建秩序。",
    poem: "化腐为奇生万象，潜身泥沼待飞扬。",
    colors: ["#ecfccb", "#3f6212"], // Lime to Olive
    traits: ["重塑", "潜伏", "转化"]
  },
  [AnimalType.Wolf]: {
    id: AnimalType.Wolf,
    name: "荒原狼",
    subtitle: "孤独的守望者",
    description: "你既渴望群体的温暖，又坚守灵魂的孤傲。你的忠诚仅献给那些能读懂你沉默的人。",
    poem: "长啸一声天地白，独行荒野任风裁。",
    colors: ["#94a3b8", "#1e293b"], // Slate
    traits: ["坚韧", "孤傲", "忠诚"]
  },
  [AnimalType.Cat]: {
    id: AnimalType.Cat,
    name: "灵猫",
    subtitle: "维度的穿梭者",
    description: "你游离于入世与出世之间，拥有看透谎言的直觉。你的慵懒是看破红尘后的从容。",
    poem: "瞳孔微缩观世态，步履轻盈越尘埃。",
    colors: ["#ddd6fe", "#5b21b6"], // Violet
    traits: ["独立", "神秘", "优雅"]
  },
  [AnimalType.Eagle]: {
    id: AnimalType.Eagle,
    name: "金雕",
    subtitle: "天空的审判者",
    description: "你的视野宏大，不屑于纠缠琐碎。你追求绝对的自由与真理，即使这意味着要独自面对高空的寒冷。",
    poem: "振翅扶摇九万里，俯瞰苍生如蝼蚁。",
    colors: ["#fef3c7", "#92400e"], // Amber
    traits: ["远见", "威严", "自由"]
  },
  [AnimalType.Whale]: {
    id: AnimalType.Whale,
    name: "深蓝鲸",
    subtitle: "深海的低吟者",
    description: "你拥有深邃的情感海洋，承载着古老的悲悯。你的沉默震耳欲聋，能够包容万物的沉浮。",
    poem: "巨尾一摆沧浪起，长歌深海诉传奇。",
    colors: ["#bae6fd", "#0c4a6e"], // Sky Blue
    traits: ["包容", "深沉", "悲悯"]
  },
  [AnimalType.Deer]: {
    id: AnimalType.Deer,
    name: "迷鹿",
    subtitle: "林间的引路人",
    description: "你拥有治愈系的灵气，也是直觉敏锐的和平主义者。你并不软弱，你的角是你守护内心净土的武器。",
    poem: "踏雪无痕林深处，回眸一眼万山殊。",
    colors: ["#d1fae5", "#065f46"], // Emerald
    traits: ["灵动", "温和", "机敏"]
  },
  [AnimalType.Snake]: {
    id: AnimalType.Snake,
    name: "玄蛇",
    subtitle: "蜕变的智者",
    description: "你冷若冰霜的外表下藏着炽热的欲望。你懂得蛰伏的艺术，每一次痛苦的蜕皮都让你更接近真理。",
    poem: "盘踞幽深守禁果，一次蜕变一成魔。",
    colors: ["#14b8a6", "#134e4a"], // Teal
    traits: ["冷静", "蜕变", "魅惑"]
  },
  [AnimalType.Owl]: {
    id: AnimalType.Owl,
    name: "夜枭",
    subtitle: "暗夜的哲学家",
    description: "当众人沉睡时，你最为清醒。你能在混乱中理清逻辑，洞察那些被阳光掩盖的秘密。",
    poem: "在此静夜思真理，慧眼如炬破迷离。",
    colors: ["#e2e8f0", "#0f172a"], // Slate/Dark
    traits: ["智慧", "洞察", "冷静"]
  },
  [AnimalType.Lion]: {
    id: AnimalType.Lion,
    name: "赤狮",
    subtitle: "光耀的领主",
    description: "你天生自带光环，拥有极强的感染力。你的自信并非傲慢，而是源于对生命力的绝对肯定。",
    poem: "鬃毛如火燃原野，一声怒吼震八荒。",
    colors: ["#fed7aa", "#9a3412"], // Orange
    traits: ["领袖", "热情", "荣耀"]
  },
  [AnimalType.Butterfly]: {
    id: AnimalType.Butterfly,
    name: "幻蝶",
    subtitle: "梦境的编织者",
    description: "你追求极致的美与变化，拒绝被单一的定义束缚。你的生命是一场华丽的流浪。",
    poem: "庄周梦里身是客，翩翩起舞不知何。",
    colors: ["#e9d5ff", "#6b21a8"], // Purple
    traits: ["浪漫", "易变", "唯美"]
  },
  [AnimalType.Fox]: {
    id: AnimalType.Fox,
    name: "九尾",
    subtitle: "机智的策略家",
    description: "你善于在复杂的局面中游刃有余。你的多面性让人捉摸不透，这正是你保护自我的方式。",
    poem: "玲珑剔透心多窍，笑看人间戏一场。",
    colors: ["#fdba74", "#c2410c"], // Red/Orange
    traits: ["狡黠", "聪慧", "多变"]
  },
  [AnimalType.Turtle]: {
    id: AnimalType.Turtle,
    name: "灵龟",
    subtitle: "时间的观测者",
    description: "你拥有超越年龄的稳重，不在乎一时的得失。你的坚壳之下，是一颗安守本分、知足常乐的心。",
    poem: "背负河图行缓缓，千秋岁月入烟波。",
    colors: ["#a7f3d0", "#064e3b"], // Green
    traits: ["稳重", "长久", "坚韧"]
  },
  [AnimalType.Swan]: {
    id: AnimalType.Swan,
    name: "白鹄",
    subtitle: "纯粹的理想家",
    description: "你对完美有着近乎偏执的追求。你在浑浊的世界中努力保持羽翼的洁白，内心高洁而孤僻。",
    poem: "曲项向天歌一曲，清波荡漾影双孤。",
    colors: ["#f1f5f9", "#475569"], // White/Blueish Gray
    traits: ["高洁", "完美", "执着"]
  },
  [AnimalType.Jellyfish]: {
    id: AnimalType.Jellyfish,
    name: "幽冥水母",
    subtitle: "随流的治愈师",
    description: "你柔软透明，看似脆弱却带有微毒的防线。你顺应命运的洋流，在漂浮中寻找生存的意义。",
    poem: "透明身躯舞深海，若即若离似尘埃。",
    colors: ["#c4b5fd", "#4c1d95"], // Violet/Blue
    traits: ["流动", "空灵", "随性"]
  },
  [AnimalType.Spider]: {
    id: AnimalType.Spider,
    name: "络新妇",
    subtitle: "因果的编织者",
    description: "你极具耐心，善于布局。你明白世间万物皆有联系，你静坐在网中央，等待命运的震动。",
    poem: "千丝万缕结心网，静候飞虫入彀中。",
    colors: ["#cbd5e1", "#020617"], // Gray/Black
    traits: ["缜密", "耐心", "控制"]
  }
};

// Helper to create a question with 4 unique scenario-based options
// options: { a: +2, b: +1, c: 0, d: 0 }
const createQ = (id: number, type: AnimalType, text: string, options: {a: string, b: string, c: string, d: string}): Question => {
  const opts: Option[] = [
    { label: 'A', text: options.a, score: 2 },
    { label: 'B', text: options.b, score: 1 },
    { label: 'C', text: options.c, score: 0 },
    { label: 'D', text: options.d, score: 0 }
  ];

  // Randomize the order of options so A is not always the best answer
  const shuffledOpts = opts.sort(() => 0.5 - Math.random());
  
  // Re-assign labels A-D for UI display purposes
  const labeledOpts = shuffledOpts.map((o, idx) => ({
    ...o,
    label: String.fromCharCode(65 + idx) // A, B, C, D
  }));

  return {
    id,
    targetAnimal: type,
    text,
    options: labeledOpts
  };
};

const generateQuestions = (): Question[] => {
  const questions: Question[] = [];
  let id = 1;

  // 1. RABBIT
  questions.push(createQ(id++, AnimalType.Rabbit, "当外界的喧嚣突然闯入你的领地...", {
    a: "如惊弓之鸟，瞬间寻找最隐蔽的角落。",
    b: "竖起耳朵，警惕地分析每一个音频的震动。",
    c: "感到厌烦，大声呵斥让对方安静下来。",
    d: "兴奋地加入其中，享受热闹的氛围。"
  }));
  questions.push(createQ(id++, AnimalType.Rabbit, "面对无法解决的冲突，你的本能反应是...", {
    a: "迅速撤离，保护内心的平静不受侵犯。",
    b: "保持沉默，用柔软的姿态化解锋芒。",
    c: "据理力争，直到分出胜负。",
    d: "置身事外，仿佛一切与我无关。"
  }));
  questions.push(createQ(id++, AnimalType.Rabbit, "你理想中的避风港是怎样的？", {
    a: "一个无人知晓的洞穴，温暖且只有我一人。",
    b: "远离人群的边缘地带，随时可以全身而退。",
    c: "市中心的豪华公寓，俯瞰车水马龙。",
    d: "广阔的广场，能和所有人在一起。"
  }));
  questions.push(createQ(id++, AnimalType.Rabbit, "对于'打扰'这件事，你总是...", {
    a: "小心翼翼，生怕呼吸声惊扰了尘埃。",
    b: "在进入他人世界前，反复确认边界。",
    c: "不在意，朋友之间不需要这么多规矩。",
    d: "认为这也是一种互动的乐趣。"
  }));

  // 2. MAGGOT
  questions.push(createQ(id++, AnimalType.Maggot, "你如何看待生命中的'腐朽'与'结束'？", {
    a: "是泥土深处的进食，将腐朽咀嚼成重生的养料。",
    b: "那是必经的溃烂，唯有彻底瓦解才能重组。",
    c: "感到恐惧，试图避开所有衰败的迹象。",
    d: "那是终点，意味着一切意义的消散。"
  }));
  questions.push(createQ(id++, AnimalType.Maggot, "身处极端恶劣的环境，你会...", {
    a: "降低消耗，在黑暗中耐心地蛰伏。",
    b: "改变自身的形态，以此适应环境的法则。",
    c: "愤怒地抱怨环境的不公。",
    d: "等待英雄出现来拯救自己。"
  }));
  questions.push(createQ(id++, AnimalType.Maggot, "当被人误解或轻视时，你内心...", {
    a: "暗自窃喜，被忽视反而给了我生长的自由。",
    b: "并不辩解，因为我的价值在于未来的蜕变。",
    c: "急于澄清，希望得到大家的认可。",
    d: "感到深深的受伤，甚至自我怀疑。"
  }));
  questions.push(createQ(id++, AnimalType.Maggot, "你眼中的秩序建立在...", {
    a: "混乱与废墟之上，那是生命最原始的温床。",
    b: "循环往复的消亡与新生之中。",
    c: "严格的法律条文和规章制度。",
    d: "绝对的洁净与一尘不染。"
  }));

  // 3. WOLF
  questions.push(createQ(id++, AnimalType.Wolf, "在茫茫人海中，你常常感到...", {
    a: "一种本质的疏离，仿佛来自另一个荒原。",
    b: "渴望同类，却又警惕着靠近的陌生气息。",
    c: "如鱼得水，喜欢结交各种新朋友。",
    d: "并没有什么特别的感觉，只是路过。"
  }));
  questions.push(createQ(id++, AnimalType.Wolf, "关于'信任'，你的准则是...", {
    a: "极其昂贵，一旦交付便是生死的契约。",
    b: "需要漫长的试探，我是守护领地的卫士。",
    c: "我很容易相信别人，因为人性本善。",
    d: "信任是交易的筹码，可以随时更换。"
  }));
  questions.push(createQ(id++, AnimalType.Wolf, "面对严酷的挑战，你更倾向于...", {
    a: "咬紧牙关，独自在风雪中寻找出路。",
    b: "长啸示警，即使无人回应也要发出声音。",
    c: "寻找团队的帮助，分摊风险。",
    d: "如果太难，我会选择放弃或绕道。"
  }));
  questions.push(createQ(id++, AnimalType.Wolf, "夜晚对你来说意味着...", {
    a: "是卸下伪装，回归野性自我的时刻。",
    b: "在孤独的守望中，咀嚼内心的坚硬。",
    c: "是休息的时间，没有什么特别。",
    d: "是聚会和狂欢的最佳时机。"
  }));

  // 4. CAT
  questions.push(createQ(id++, AnimalType.Cat, "如果要你离开一段关系，你会选择...", {
    a: "一场不告而别的散步，留下无法追踪的足迹。",
    b: "优雅地转身，不带走一片云彩也不解释。",
    c: "郑重地道别，列举分手的原因。",
    d: "哭闹纠缠，希望对方能挽留。"
  }));
  questions.push(createQ(id++, AnimalType.Cat, "对于世界的规则，你的态度是...", {
    a: "若即若离，我只遵循自己内心的节律。",
    b: "冷眼旁观，看着他们在忙碌中迷失。",
    c: "努力适应，做一个守规矩的好公民。",
    d: "积极参与，试图成为规则的制定者。"
  }));
  questions.push(createQ(id++, AnimalType.Cat, "你最享受的状态是...", {
    a: "在阳光下慵懒地舒展，对一切都不负责。",
    b: "在高处俯瞰，保持一种微妙的距离感。",
    c: "忙碌充实，行程表排得满满当当。",
    d: "被一群人簇拥着，成为关注的焦点。"
  }));
  questions.push(createQ(id++, AnimalType.Cat, "当别人试图控制你时...", {
    a: "身体虽然还在，灵魂早已穿墙而去。",
    b: "用柔软的爪垫掩藏锋利的拒绝。",
    c: "顺从听话，因为这样比较省力。",
    d: "直接爆发冲突，誓死捍卫主权。"
  }));

  // 5. EAGLE
  questions.push(createQ(id++, AnimalType.Eagle, "当你俯瞰这个世界，你看到的是...", {
    a: "宏大的版图，琐碎的细节不值得停留。",
    b: "清晰的猎物与目标，一切无所遁形。",
    c: "充满了温情脉脉的小确幸。",
    d: "一片混乱模糊，看不清方向。"
  }));
  questions.push(createQ(id++, AnimalType.Eagle, "为了追求极致的自由，你愿意...", {
    a: "忍受高空的极寒，切断与大地的牵绊。",
    b: "独自面对风暴，因为那是上升的气流。",
    c: "不愿冒险，安全比自由更重要。",
    d: "放弃自由，换取稳定的生活保障。"
  }));
  questions.push(createQ(id++, AnimalType.Eagle, "你对'平庸'的忍受度...", {
    a: "极低，我不愿在泥沼中与蝼蚁争食。",
    b: "我会振翅高飞，去往无人能及的巅峰。",
    c: "平平淡淡才是真，不需要太折腾。",
    d: "我很享受随大流的感觉，这很轻松。"
  }));
  questions.push(createQ(id++, AnimalType.Eagle, "面对目标，你的行动方式是...", {
    a: "盘旋审视，然后一击必中。",
    b: "直视太阳，不畏惧刺眼的光芒。",
    c: "走一步看一步，慢慢摸索。",
    d: "等待机会自己送上门来。"
  }));

  // 6. WHALE
  questions.push(createQ(id++, AnimalType.Whale, "你渴望如何与这个世界融合？", {
    a: "如一滴雨融入海洋，在宏大中消解自我。",
    b: "沉入深蓝，用身体丈量深渊的孤独。",
    c: "像一棵树，在陆地上扎根生长。",
    d: "像一块石头，坚硬且界限分明。"
  }));
  questions.push(createQ(id++, AnimalType.Whale, "你的悲伤通常是...", {
    a: "庞大而缓慢的，像洋流一样席卷全身。",
    b: "一种古老的共鸣，替万物发出叹息。",
    c: "转瞬即逝，我不喜欢沉溺于情绪。",
    d: "一种尖锐的刺痛，让我立刻想要反击。"
  }));
  questions.push(createQ(id++, AnimalType.Whale, "对于他人的痛苦，你总是...", {
    a: "无条件地包容，愿做他们情绪的容器。",
    b: "静静地陪伴，用沉默的频率治愈裂痕。",
    c: "理性分析，给出解决问题的建议。",
    d: "感到不耐烦，觉得那是软弱的表现。"
  }));
  questions.push(createQ(id++, AnimalType.Whale, "你更倾向于哪种表达方式？", {
    a: "发出一声长吟，穿越千里的深海。",
    b: "在巨大的静默中，传递厚重的力量。",
    c: "滔滔不绝，用语言填满空白。",
    d: "用精准的数据和图表来说明。"
  }));

  // 7. DEER
  questions.push(createQ(id++, AnimalType.Deer, "你在这个世界上追寻的是什么？", {
    a: "在长久的奔跑后，终于等来了一次永恒的抚摸。",
    b: "一片没有猎枪的森林，只有光斑和露水。",
    c: "一座坚固的城堡，堆满了财富。",
    d: "一个角斗场，证明我是最强的。"
  }));
  questions.push(createQ(id++, AnimalType.Deer, "当危险尚未降临，你...", {
    a: "凭借直觉猛然回头，凝视虚空中的波动。",
    b: "不安地踱步，这种预感往往比现实更从容。",
    c: "毫无察觉，直到危险发生。",
    d: "并不在意，兵来将挡水来土掩。"
  }));
  questions.push(createQ(id++, AnimalType.Deer, "你的温柔源自...", {
    a: "对万物灵性的敬畏，不愿惊扰一草一木。",
    b: "天生的治愈力，用清澈的眼眸安抚暴躁。",
    c: "礼貌的教养，这是一种社交手段。",
    d: "软弱可欺，不得不低头。"
  }));
  questions.push(createQ(id++, AnimalType.Deer, "面对复杂的丛林法则，你...", {
    a: "保持灵动，不与猛兽正面争锋。",
    b: "守护内心的角，那是最后的尊严与防线。",
    c: "努力成为猛兽，去支配别人。",
    d: "依附于强者，寻求庇护。"
  }));

  // 8. SNAKE
  questions.push(createQ(id++, AnimalType.Snake, "关于'欲望'，你的看法是...", {
    a: "那是推动生命进化的原动力，如同吞噬。",
    b: "冰冷的血液需要热烈的果实来温暖。",
    c: "应该克制，欲望是痛苦的根源。",
    d: "一种低级的需求，不值得一提。"
  }));
  questions.push(createQ(id++, AnimalType.Snake, "成长的过程对你而言像...", {
    a: "一次次痛苦的蜕皮，为了更完美的新生。",
    b: "在阴暗中盘踞，积蓄足以致命的力量。",
    c: "像堆积木一样，慢慢累积经验。",
    d: "像流水一样，顺其自然。"
  }));
  questions.push(createQ(id++, AnimalType.Snake, "你如何处理自己的秘密？", {
    a: "深深地藏在腹中，只展示光滑的鳞片。",
    b: "用迷人的花纹掩饰，让人靠近却看不透。",
    c: "坦诚相告，我不喜欢藏着掖着。",
    d: "写在日记里，或者告诉陌生人。"
  }));
  questions.push(createQ(id++, AnimalType.Snake, "对于'禁忌'，你感到...", {
    a: "一种无法抗拒的诱惑，想要尝一口禁果。",
    b: "那是凡人的界限，而我游走于边缘。",
    c: "必须遵守，规则就是规则。",
    d: "完全不感兴趣，那很危险。"
  }));

  // 9. OWL
  questions.push(createQ(id++, AnimalType.Owl, "当世界陷入沉睡，你...", {
    a: "睁开双眼，在黑暗中看清了白日的谎言。",
    b: "享受这份寂静，思维从未如此清晰锐利。",
    c: "也跟着睡去，作息要规律。",
    d: "感到害怕，黑暗中充满了未知的恐惧。"
  }));
  questions.push(createQ(id++, AnimalType.Owl, "你探寻真理的方式是...", {
    a: "站在枯枝的高处，理性地解剖每一个细节。",
    b: "不被表象迷惑，直击阴影中的本质。",
    c: "询问权威专家，相信书本知识。",
    d: "凭感觉猜测，差不多就行。"
  }));
  questions.push(createQ(id++, AnimalType.Owl, "对于'孤独'，你认为...", {
    a: "是智慧的必要代价，智者总是独行。",
    b: "是一种优越的状态，让我免于愚蠢的干扰。",
    c: "很可怜，人是群居动物。",
    d: "需要被治愈，我会主动寻找陪伴。"
  }));
  questions.push(createQ(id++, AnimalType.Owl, "面对嘈杂的争论，你会...", {
    a: "闭目养神，内心早已有了定论。",
    b: "发出一声短促的低鸣，指出逻辑的漏洞。",
    c: "大声加入争吵，试图说服对方。",
    d: "感到头疼，转身离开现场。"
  }));

  // 10. LION
  questions.push(createQ(id++, AnimalType.Lion, "站在人群中央，你感到...", {
    a: "一种天然的使命感，我应当照亮他们。",
    b: "热血沸腾，这是属于我的舞台与荣耀。",
    c: "浑身不自在，想找个角落躲起来。",
    d: "很累，被迫营业的感觉。"
  }));
  questions.push(createQ(id++, AnimalType.Lion, "你如何定义'勇气'？", {
    a: "在恐惧面前，依然发出震慑八荒的怒吼。",
    b: "毫不犹豫地保护身后的人，哪怕遍体鳞伤。",
    c: "明哲保身，不立危墙之下。",
    d: "鲁莽行事，不计后果。"
  }));
  questions.push(createQ(id++, AnimalType.Lion, "对于失败，你最无法忍受的是...", {
    a: "尊严的扫地，那比死亡更让我难受。",
    b: "示弱的姿态，皇冠绝不能掉落。",
    c: "经济的损失，钱没了很心疼。",
    d: "浪费了时间，效率太低。"
  }));
  questions.push(createQ(id++, AnimalType.Lion, "你的生命力来自于...", {
    a: "如太阳般炽热的自信，燃烧每一寸空气。",
    b: "对胜利的绝对渴望，和对领地的掌控。",
    c: "平稳的日常，细水长流。",
    d: "他人的赞美和认可。"
  }));

  // 11. BUTTERFLY
  questions.push(createQ(id++, AnimalType.Butterfly, "你恐惧的生活方式是...", {
    a: "被钉在标本框里，虽然永恒却失去了飞翔。",
    b: "日复一日的重复，没有色彩和惊喜。",
    c: "充满变动，居无定所。",
    d: "需要承担重大的责任和压力。"
  }));
  questions.push(createQ(id++, AnimalType.Butterfly, "你对于'美'的追求...", {
    a: "近乎信仰，哪怕生命短暂也要绚烂一场。",
    b: "是不断的变化，在每一个梦境中流连。",
    c: "实用为主，好看不能当饭吃。",
    d: "并不在意，外表只是皮囊。"
  }));
  questions.push(createQ(id++, AnimalType.Butterfly, "你的灵魂状态更接近...", {
    a: "一场华丽的流浪，在花丛中寻找归宿。",
    b: "脆弱而迷人，在风中编织彩色的幻觉。",
    c: "坚固的堡垒，抵御外界侵袭。",
    d: "精密的时钟，按部就班。"
  }));
  questions.push(createQ(id++, AnimalType.Butterfly, "面对现实的沉重，你...", {
    a: "选择羽化，进入一个更轻盈的精神维度。",
    b: "轻轻扇动翅膀，以此引发一场风暴。",
    c: "默默忍受，承担起这份重量。",
    d: "怨天尤人，觉得命运不公。"
  }));

  // 12. FOX
  questions.push(createQ(id++, AnimalType.Fox, "在复杂的人际局势中，你...", {
    a: "游刃有余，总能找到对自己最有利的位置。",
    b: "戴上迷人的面具，让每个人都以为我是朋友。",
    c: "不知所措，容易得罪人。",
    d: "正直坦率，有什么说什么。"
  }));
  questions.push(createQ(id++, AnimalType.Fox, "你解决难题的手段通常是...", {
    a: "另辟蹊径，寻找规则之外的漏洞。",
    b: "利用智慧而非蛮力，四两拨千斤。",
    c: "死磕到底，相信勤能补拙。",
    d: "寻求权威的帮助，照章办事。"
  }));
  questions.push(createQ(id++, AnimalType.Fox, "对于'真诚'，你的理解是...", {
    a: "一种策略，在关键时刻展露真心才有效。",
    b: "我有九条尾巴，就有九种不同的真诚。",
    c: "必须对所有人毫无保留。",
    d: "是一种愚蠢，容易被人利用。"
  }));
  questions.push(createQ(id++, AnimalType.Fox, "当被困入绝境时...", {
    a: "断尾求生，我不介意失去一部分来换取未来。",
    b: "编织一个精彩的谎言，让猎人变成猎物。",
    c: "坐以待毙，放弃抵抗。",
    d: "拼死一搏，玉石俱焚。"
  }));

  // 13. TURTLE
  questions.push(createQ(id++, AnimalType.Turtle, "在这个快节奏的时代，你...", {
    a: "背负着古老的河图，依然保持自己的缓慢。",
    b: "缩回坚硬的壳里，任凭外界风吹雨打。",
    c: "努力奔跑，生怕被时代抛下。",
    d: "感到焦虑，不知道该往哪里走。"
  }));
  questions.push(createQ(id++, AnimalType.Turtle, "你追求的幸福是...", {
    a: "长久的安稳，经得起岁月的漫长冲刷。",
    b: "脚踏实地，每一步都留下深沉的印记。",
    c: "刹那的激情，哪怕转瞬即逝。",
    d: "巨大的成功，名垂青史。"
  }));
  questions.push(createQ(id++, AnimalType.Turtle, "面对焦虑和催促，你会...", {
    a: "深吸一口气，坚信'慢'才是抵达的智慧。",
    b: "不为所动，我的时间维度与他们不同。",
    c: "变得慌乱，频繁出错。",
    d: "为了赶进度而牺牲质量。"
  }));
  questions.push(createQ(id++, AnimalType.Turtle, "你的智慧体现在...", {
    a: "懂得蛰伏与忍耐，活得久比跑得快重要。",
    b: "承载着历史的重量，在沉默中洞察兴衰。",
    c: "反应敏捷，能快速处理突发状况。",
    d: "拥有广博的知识面，无所不知。"
  }));

  // 14. SWAN
  questions.push(createQ(id++, AnimalType.Swan, "你对自己的要求往往是...", {
    a: "近乎洁癖的完美，容不下一丝羽毛的凌乱。",
    b: "保持姿态的优雅，即使在泥沼中也不妥协。",
    c: "差不多就行，不必太较真。",
    d: "只要结果好，过程狼狈点没关系。"
  }));
  questions.push(createQ(id++, AnimalType.Swan, "面对不完美的现实，你感到...", {
    a: "一种深刻的痛苦，仿佛白璧上的微瑕。",
    b: "想要飞离，去寻找那片纯净的理想水域。",
    c: "欣然接受，这就是生活。",
    d: "试图去破坏它，破罐子破摔。"
  }));
  questions.push(createQ(id++, AnimalType.Swan, "在群体中，你给人的印象是...", {
    a: "高洁而孤僻，仿佛总是与周围格格不入。",
    b: "昂首挺胸，维护着内心高贵的秩序。",
    c: "平易近人，和谁都能打成一片。",
    d: "不起眼，总是躲在角落里。"
  }));
  questions.push(createQ(id++, AnimalType.Swan, "为了心中的理想，你愿意...", {
    a: "曲项向天，唱出最后也是最美的一首歌。",
    b: "独自在此守候，直到湖水结冰也不离去。",
    c: "根据现实情况调整目标，灵活变通。",
    d: "如果太难，我会选择放弃。"
  }));

  // 15. JELLYFISH
  questions.push(createQ(id++, AnimalType.Jellyfish, "你觉得自己的人格形状是...", {
    a: "透明且流动的，没有固定的形态。",
    b: "随波逐流，这正是我适应海洋的方式。",
    c: "棱角分明，像一块坚硬的冰。",
    d: "规规矩矩，像一个正方形。"
  }));
  questions.push(createQ(id++, AnimalType.Jellyfish, "面对巨大的冲击，你会...", {
    a: "变得柔软无骨，让力量穿过身体而非对抗。",
    b: "释放微弱的毒素，那是脆弱者最后的防御。",
    c: "正面硬刚，绝不退缩。",
    d: "筑起高墙，将自己封闭起来。"
  }));
  questions.push(createQ(id++, AnimalType.Jellyfish, "你常常感到...", {
    a: "一种空灵的解离感，仿佛不属于这个实体世界。",
    b: "在发光与隐形之间切换，如梦似幻。",
    c: "非常沉重，被现实压得喘不过气。",
    d: "非常清醒，时刻关注着周围的动态。"
  }));
  questions.push(createQ(id++, AnimalType.Jellyfish, "对于'方向'，你的态度是...", {
    a: "不需要方向，洋流带我去哪里，哪里就是家。",
    b: "在这个深蓝的梦境中，漂浮即是意义。",
    c: "制定详细的计划，按部就班地执行。",
    d: "必须掌控方向盘，不能偏离轨道。"
  }));

  // 16. SPIDER
  questions.push(createQ(id++, AnimalType.Spider, "你喜欢如何掌控局面？", {
    a: "坐在网的中央，静候猎物触动我的丝线。",
    b: "在暗处编织，让因果的脉络尽在掌握。",
    c: "主动出击，追逐猎物。",
    d: "大声发号施令，让别人服从。"
  }));
  questions.push(createQ(id++, AnimalType.Spider, "你相信...", {
    a: "世间万物皆有联系，没有偶然只有必然。",
    b: "耐心是猎手最高的美德，我不急于一时。",
    c: "运气决定一切，努力也没用。",
    d: "力量至上，弱肉强食。"
  }));
  questions.push(createQ(id++, AnimalType.Spider, "面对复杂的问题，你会...", {
    a: "抽丝剥茧，建立一个缜密的逻辑网络。",
    b: "布下天罗地网，从多个维度封锁变数。",
    c: "快刀斩乱麻，直接解决核心问题。",
    d: "感到头晕，不想思考。"
  }));
  questions.push(createQ(id++, AnimalType.Spider, "你的创造力体现在...", {
    a: "在虚空中构建结构，连接看似无关的节点。",
    b: "用极细的丝线，承受巨大的命运重量。",
    c: "模仿别人的成功案例。",
    d: "推翻一切，从零开始。"
  }));

  // Shuffle all questions so animals are mixed
  return questions.sort(() => Math.random() - 0.5);
};

export const QUESTIONS = generateQuestions();