const express = require('express');
const router = express.Router();
const { TOPICS, CARD_POOL } = require('../data/cards');

// メモリ内のスコア保持用
const leaderboard = [];

// 1. ゲーム開始（お題と手札6枚を返す）
router.get('/start', (req, res) => {
  const topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
  
  const cards = Object.keys(CARD_POOL).map(category => {
    const list = CARD_POOL[category];
    return list[Math.floor(Math.random() * list.length)];
  });

  res.json({ topic, cards });
});

// 2. カード提出・AI判決・スコア計算
router.post('/judge', (req, res) => {
  const { userName, topicId, selectedCardIds } = req.body;

  if (!selectedCardIds || selectedCardIds.length !== 3) {
    return res.status(400).json({ error: 'カードを3枚選択してください。' });
  }

  const allCards = Object.values(CARD_POOL).flat();
  const selectedCards = allCards.filter(c => selectedCardIds.includes(c.id));

  let guiltScore = 0;
  let starCount = 0;

  selectedCards.forEach(card => {
    guiltScore += card.guilt;
    if (card.star) starCount++;
  });

  // 判定ロジック（罪悪感30以下 または スター2個以上で無罪）
  const isInnocent = guiltScore <= 30 || starCount >= 2;
  const verdict = isInnocent ? '無罪' : '有罪';

  let finalScore = 0;
  if (isInnocent) {
    finalScore = 100 - guiltScore + (starCount * 20);
  } else {
    finalScore = Math.max(10, 50 - guiltScore);
  }

  const resultInfo = isInnocent ? {
    verdict: '無罪',
    foodText: 'ヘルシーごはん',
    detail: 'サラダ・豆腐・黒ウーロン茶',
    comment: '免罪符の力でヘルシーと認められました！'
  } : {
    verdict: '有罪',
    foodText: '太りそうなごはん',
    detail: 'マシマシラーメン・ハイカロリー飯',
    comment: '言い訳無用！これは完全にアウトです！'
  };

  if (userName) {
    leaderboard.push({
      userName,
      score: finalScore,
      verdict,
      createdAt: new Date().toISOString()
    });
    leaderboard.sort((a, b) => b.score - a.score);
  }

  res.json({
    verdict,
    score: finalScore,
    starCount,
    guiltScore,
    resultInfo
  });
});

// 3. ランキング取得
router.get('/scores', (req, res) => {
  res.json(leaderboard.slice(0, 10));
});

module.exports = router;