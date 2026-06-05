import type { Question } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    layer: 'attachment',
    text: '你给恋人发了一条消息，过了两个小时还没回复。你的第一反应是？',
    options: [
      {
        id: 'A',
        text: '"应该在忙吧"，然后该干嘛干嘛',
        scores: [
          { type: 'charger', points: 1 },
          { type: 'caretaker', points: 1 },
          { type: 'ritualist', points: 1 },
          { type: 'cuddler', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '反复看TA是否在线，脑子里开始编剧本',
        scores: [
          { type: 'cheerleader', points: 1 },
          { type: 'detective', points: 1 },
          { type: 'moth', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '没太在意，自己本来也不是随时回消息的人',
        scores: [
          { type: 'cat', points: 2 },
          { type: 'ice', points: 1 },
          { type: 'hedgehog', points: 1 },
        ],
      },
      {
        id: 'D',
        text: '一会儿觉得没事，一会儿又忍不住想"是不是我说错什么了"',
        scores: [
          { type: 'pushpull', points: 2 },
          { type: 'tide', points: 1 },
        ],
      },
    ],
  },
  {
    id: 2,
    layer: 'attachment',
    text: '你和恋人因为一件小事产生了分歧，你的第一反应是？',
    options: [
      {
        id: 'A',
        text: '当面说清楚，吵完了就翻篇，不过夜',
        scores: [
          { type: 'charger', points: 1 },
          { type: 'caretaker', points: 1 },
          { type: 'ritualist', points: 1 },
          { type: 'cuddler', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '虽然嘴上说没事，但会反复想"TA为什么那样说"',
        scores: [
          { type: 'cheerleader', points: 1 },
          { type: 'detective', points: 1 },
          { type: 'moth', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '先冷一冷，自己消化，过两天自然就好了',
        scores: [
          { type: 'cat', points: 1 },
          { type: 'hedgehog', points: 1 },
          { type: 'ice', points: 2 },
        ],
      },
      {
        id: 'D',
        text: '当时想开了，但半夜又翻出来难受；或者刚要沟通又觉得算了',
        scores: [
          { type: 'pushpull', points: 2 },
          { type: 'tide', points: 1 },
        ],
      },
    ],
  },
  {
    id: 3,
    layer: 'attachment',
    text: '假设你和恋人进入了一段稳定的关系，你最真实的感受是？',
    options: [
      {
        id: 'A',
        text: '踏实、安心，觉得生活有了着落',
        scores: [
          { type: 'charger', points: 1 },
          { type: 'caretaker', points: 1 },
          { type: 'ritualist', points: 1 },
          { type: 'cuddler', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '开心但总有一丝不安——"这么好的状态能持续多久？"',
        scores: [
          { type: 'cheerleader', points: 1 },
          { type: 'detective', points: 1 },
          { type: 'moth', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '有点不自在，觉得是不是应该保留一些自己的空间',
        scores: [
          { type: 'cat', points: 1 },
          { type: 'hedgehog', points: 1 },
          { type: 'ice', points: 2 },
        ],
      },
      {
        id: 'D',
        text: '状态不稳定——有时候特别幸福，有时候突然觉得"这一切是不是假的"',
        scores: [
          { type: 'pushpull', points: 1 },
          { type: 'tide', points: 2 },
        ],
      },
    ],
  },
  {
    id: 4,
    layer: 'attachment',
    text: '恋人突然说"我们需要谈谈"，你的第一反应是？',
    options: [
      {
        id: 'A',
        text: '"好啊，怎么了？"然后准备好好聊',
        scores: [
          { type: 'charger', points: 2 },
          { type: 'caretaker', points: 1 },
          { type: 'ritualist', points: 1 },
          { type: 'cuddler', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '心跳加速，立刻开始回忆最近自己有没有做错什么',
        scores: [
          { type: 'cheerleader', points: 1 },
          { type: 'detective', points: 2 },
          { type: 'moth', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '内心一紧，但表面很平静地说"说吧"',
        scores: [
          { type: 'cat', points: 1 },
          { type: 'hedgehog', points: 1 },
          { type: 'ice', points: 2 },
        ],
      },
      {
        id: 'D',
        text: '一瞬间想了十种可能性，从"可能是好事"到"完了要分手"来回跳',
        scores: [
          { type: 'pushpull', points: 2 },
          { type: 'tide', points: 1 },
        ],
      },
    ],
  },
  {
    id: 5,
    layer: 'attachment',
    text: '你更怕恋爱中的哪种状态？',
    options: [
      {
        id: 'A',
        text: '说实话，都不太怕——遇到问题解决就好',
        scores: [
          { type: 'charger', points: 2 },
          { type: 'caretaker', points: 1 },
          { type: 'ritualist', points: 1 },
          { type: 'cuddler', points: 1 },
        ],
      },
      {
        id: 'B',
        text: 'TA对我越来越冷淡，我不知道TA在想什么',
        scores: [
          { type: 'cheerleader', points: 1 },
          { type: 'detective', points: 1 },
          { type: 'moth', points: 1 },
        ],
      },
      {
        id: 'C',
        text: 'TA什么事都要跟我绑在一起，我完全没有自己的空间',
        scores: [
          { type: 'cat', points: 2 },
          { type: 'hedgehog', points: 1 },
          { type: 'ice', points: 1 },
        ],
      },
      {
        id: 'D',
        text: '我自己的状态不可控——明明没发生什么，但就是突然很不安',
        scores: [
          { type: 'pushpull', points: 1 },
          { type: 'tide', points: 2 },
        ],
      },
    ],
  },
  {
    id: 6,
    layer: 'loveLanguage',
    text: '恋人过生日，你最想给TA的是？',
    options: [
      {
        id: 'A',
        text: '一封认真写的信，把平时说不出口的话全写进去',
        scores: [
          { type: 'charger', points: 2 },
          { type: 'cheerleader', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '从三个月前就开始留意TA随口提过的东西，在这天拿出来',
        scores: [
          { type: 'ritualist', points: 2 },
          { type: 'detective', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '帮TA把当天的所有事情都安排好，让TA什么都不用操心',
        scores: [
          { type: 'caretaker', points: 2 },
          { type: 'moth', points: 1 },
        ],
      },
      {
        id: 'D',
        text: '不需要做什么特别的，两个人窝在一起待一整天就是最好的礼物',
        scores: [
          { type: 'cuddler', points: 2 },
          { type: 'cat', points: 1 },
        ],
      },
    ],
  },
  {
    id: 7,
    layer: 'loveLanguage',
    text: '你觉得恋人做了什么事会让你最有"被爱"的感觉？',
    options: [
      {
        id: 'A',
        text: '认真看着我的眼睛说"你真的很好"',
        scores: [
          { type: 'cheerleader', points: 2 },
          { type: 'charger', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '不用我说就把我需要的东西准备好了',
        scores: [
          { type: 'moth', points: 1 },
          { type: 'caretaker', points: 2 },
        ],
      },
      {
        id: 'C',
        text: '记住我很久以前随口说过的一件小事',
        scores: [
          { type: 'ritualist', points: 2 },
          { type: 'detective', points: 1 },
        ],
      },
      {
        id: 'D',
        text: '什么都不说，就是抱着我',
        scores: [
          { type: 'cuddler', points: 2 },
          { type: 'tide', points: 1 },
        ],
      },
    ],
  },
  {
    id: 8,
    layer: 'loveLanguage',
    text: '你和恋人吵架之后，你最可能的做法是？',
    options: [
      {
        id: 'A',
        text: '先给TA发条消息，哪怕只是一个表情包——你受不了"断联"的感觉',
        scores: [
          { type: 'cheerleader', points: 2 },
          { type: 'pushpull', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '虽然心里难受，但嘴上不会说，而是默默做点什么——比如给TA煮碗面',
        scores: [
          { type: 'hedgehog', points: 2 },
          { type: 'moth', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '需要一个人待一会儿，等情绪平了再说',
        scores: [
          { type: 'cat', points: 1 },
          { type: 'ice', points: 2 },
        ],
      },
      {
        id: 'D',
        text: '一会儿想去找TA和好，一会儿又觉得"凭什么是我先低头"，反复拉扯',
        scores: [
          { type: 'pushpull', points: 2 },
          { type: 'tide', points: 1 },
        ],
      },
    ],
  },
  {
    id: 9,
    layer: 'loveLanguage',
    text: '恋人出差一周，你最真实的状态是？',
    options: [
      {
        id: 'A',
        text: '每天定时联系，分享各自的日常，距离感不强',
        scores: [
          { type: 'charger', points: 1 },
          { type: 'ritualist', points: 1 },
          { type: 'caretaker', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '忍不住反复看TA的朋友圈和在线状态，想知道TA在做什么',
        scores: [
          { type: 'detective', points: 2 },
          { type: 'cheerleader', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '其实有点享受这段独处时间，虽然也会想TA',
        scores: [
          { type: 'cat', points: 2 },
          { type: 'ice', points: 1 },
        ],
      },
      {
        id: 'D',
        text: '状态很不稳定——有时候觉得自己一个人也很好，有时候突然特别空',
        scores: [
          { type: 'pushpull', points: 1 },
          { type: 'tide', points: 2 },
        ],
      },
    ],
  },
  {
    id: 10,
    layer: 'loveLanguage',
    text: '你最受不了恋人的哪种表现？',
    options: [
      {
        id: 'A',
        text: '不表达——我做了那么多，TA一句话都没有',
        scores: [
          { type: 'cheerleader', points: 2 },
          { type: 'charger', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '不走心——纪念日随便发个红包就打发了',
        scores: [
          { type: 'ritualist', points: 2 },
          { type: 'hedgehog', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '不动手——光说"我爱你"但什么都不做',
        scores: [
          { type: 'caretaker', points: 2 },
          { type: 'moth', points: 1 },
        ],
      },
      {
        id: 'D',
        text: '不贴近——聊天可以，但身体上总保持距离',
        scores: [
          { type: 'cuddler', points: 2 },
          { type: 'tide', points: 1 },
        ],
      },
    ],
  },
  {
    id: 11,
    layer: 'personality',
    text: '你在这段感情里更像哪种角色？',
    options: [
      {
        id: 'A',
        text: '嘴——我擅长用语言让TA安心、开心',
        scores: [
          { type: 'charger', points: 2 },
          { type: 'cheerleader', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '手——我擅长用行动照顾TA的生活',
        scores: [
          { type: 'caretaker', points: 2 },
          { type: 'hedgehog', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '眼——我擅长观察和感知TA的变化',
        scores: [
          { type: 'detective', points: 2 },
          { type: 'ritualist', points: 1 },
        ],
      },
      {
        id: 'D',
        text: '壳——我不太擅长表达，但我在就是最大的保护',
        scores: [
          { type: 'ice', points: 2 },
          { type: 'cat', points: 1 },
        ],
      },
    ],
  },
  {
    id: 12,
    layer: 'personality',
    text: '恋人的朋友圈突然出现了一个你不认识的异性点赞/评论，你的反应是？',
    options: [
      {
        id: 'A',
        text: '直接问TA"这谁呀？"——想什么就说什么',
        scores: [
          { type: 'cheerleader', points: 2 },
        ],
      },
      {
        id: 'B',
        text: '不问，但会自己悄悄去看那个人的主页和互动记录',
        scores: [
          { type: 'detective', points: 2 },
        ],
      },
      {
        id: 'C',
        text: '会在意，但选择更努力对TA好——"我对TA这么好，TA不会走的"',
        scores: [
          { type: 'moth', points: 2 },
        ],
      },
      {
        id: 'D',
        text: '注意到了但没太在意，或者根本没注意到',
        scores: [
          { type: 'charger', points: 1 },
          { type: 'cat', points: 1 },
          { type: 'ice', points: 1 },
        ],
      },
    ],
  },
  {
    id: 13,
    layer: 'personality',
    text: '恋人跟你说"你不用对我这么好"，你心里真实的想法是？',
    options: [
      {
        id: 'A',
        text: '"我愿意啊，照顾你是让我开心的事"——然后继续做',
        scores: [
          { type: 'caretaker', points: 2 },
        ],
      },
      {
        id: 'B',
        text: '"没事"——嘴上这么说，心里有点慌："TA是不是嫌我多余了？"',
        scores: [
          { type: 'moth', points: 2 },
        ],
      },
      {
        id: 'C',
        text: '"嗯，也没做什么"——其实心里挺开心TA注意到了',
        scores: [
          { type: 'hedgehog', points: 2 },
        ],
      },
      {
        id: 'D',
        text: '"好"——然后真的收回了一些，觉得TA说得对',
        scores: [
          { type: 'ice', points: 2 },
          { type: 'cat', points: 1 },
        ],
      },
    ],
  },
  {
    id: 14,
    layer: 'personality',
    text: '你的情绪在恋爱中的波动幅度更接近哪个？',
    options: [
      {
        id: 'A',
        text: '比较平稳，偶尔有小波动但很快能自己调整',
        scores: [
          { type: 'charger', points: 1 },
          { type: 'caretaker', points: 1 },
          { type: 'ritualist', points: 1 },
          { type: 'cuddler', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '有明显波动，但方向很清楚——就是怕TA不爱我/怕TA走',
        scores: [
          { type: 'cheerleader', points: 1 },
          { type: 'detective', points: 1 },
          { type: 'moth', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '波动不大，不太容易被感情的事影响情绪',
        scores: [
          { type: 'cat', points: 1 },
          { type: 'hedgehog', points: 1 },
          { type: 'ice', points: 1 },
        ],
      },
      {
        id: 'D',
        text: '波动很大，而且经常连自己都搞不清楚为什么突然情绪就变了',
        scores: [
          { type: 'tide', points: 2 },
          { type: 'pushpull', points: 1 },
        ],
      },
    ],
  },
  {
    id: 15,
    layer: 'personality',
    text: '如果只能选一个词形容你在爱情里最深的渴望，你选？',
    options: [
      {
        id: 'A',
        text: '被看见——"你懂我，你知道我在想什么"',
        scores: [
          { type: 'charger', points: 1 },
          { type: 'ritualist', points: 1 },
          { type: 'cheerleader', points: 1 },
        ],
      },
      {
        id: 'B',
        text: '被需要——"你离不开我，我对你很重要"',
        scores: [
          { type: 'caretaker', points: 1 },
          { type: 'moth', points: 1 },
          { type: 'detective', points: 1 },
        ],
      },
      {
        id: 'C',
        text: '被尊重——"你给我空间，也信任我的方式"',
        scores: [
          { type: 'cat', points: 1 },
          { type: 'hedgehog', points: 1 },
          { type: 'ice', points: 1 },
        ],
      },
      {
        id: 'D',
        text: '被接住——"不管我变成什么样，你都不松手"',
        scores: [
          { type: 'pushpull', points: 1 },
          { type: 'tide', points: 1 },
          { type: 'cuddler', points: 1 },
        ],
      },
    ],
  },
];
