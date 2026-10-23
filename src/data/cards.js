// お題リスト
const TOPICS = [
  { id: 'ramen', name: 'ラーメン', image: 'ramen.jpg' },
  { id: 'parfait', name: 'イチゴパフェ', image: 'parfait.jpg' },
  { id: 'yakiniku', name: '焼肉定食', image: 'yakiniku.jpg' }
];

// 手札カード（6カテゴリ）
const CARD_POOL = {
  time: [
    { id: 't1', type: '時間', text: '12:00にたべた', guilt: 5 },
    { id: 't2', type: '時間', text: '23:00にたべた', guilt: 25 },
    { id: 't3', type: '時間', text: '朝6:00にたべた', guilt: 0 }
  ],
  amount: [
    { id: 'a1', type: '量', text: '3はい目', guilt: 30 },
    { id: 'a2', type: '量', text: '腹八分目', guilt: 5 },
    { id: 'a3', type: '量', text: '一口だけ', guilt: 0 }
  ],
  status: [
    { id: 's1', type: '状態', text: '3日間絶食', guilt: -20, star: true },
    { id: 's2', type: '状態', text: '運動直後', guilt: -10, star: true },
    { id: 's3', type: '状態', text: 'ゴロゴロ中', guilt: 15 }
  ],
  detail: [
    { id: 'd1', type: 'どんなやつか', text: 'やさいたっぷり', guilt: -15, star: true },
    { id: 'd2', type: 'どんなやつか', text: '脂マシマシ', guilt: 30 },
    { id: 'd3', type: 'どんなやつか', text: '糖質オフ', guilt: -5, star: true }
  ],
  calorie: [
    { id: 'c1', type: 'カロリー', text: '30kcal', guilt: 0 },
    { id: 'c2', type: 'カロリー', text: '800kcal', guilt: 20 },
    { id: 'c3', type: 'カロリー', text: '1500kcal', guilt: 40 }
  ],
  extra: [
    { id: 'e1', type: '+α', text: 'プリンついかした', guilt: 20, isExtra: true },
    { id: 'e2', type: '+α', text: '黒ウーロン茶のんだ', guilt: -10, star: true },
    { id: 'e3', type: '+α', text: '半ライス追加', guilt: 15 }
  ]
};

module.exports = { TOPICS, CARD_POOL };