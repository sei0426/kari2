const express = require('express');
const router = express.Router();
const { spawnSync } = require('child_process'); // Rubyを実行するための標準機能
const { TOPICS, CARD_POOL } = require('../data/cards');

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

// 2. カード提出・Rubyスクリプトによる判定・スコア計算
router.post('/judge', (req, res) => {
  const { userName, selectedCardIds } = req.body;

  if (!selectedCardIds || selectedCardIds.length !== 3) {
    return res.status(400).json({ error: 'カードを3枚選択してください。' });
  }

  const allCards = Object.values(CARD_POOL).flat();
  const selectedCards = allCards.filter(c => selectedCardIds.includes(c.id));

  // ★ Rubyスクリプト（ruby/judge.rb）にカードデータを渡して実行
  const rubyProcess = spawnSync('ruby', ['ruby/judge.rb'], {
    input: JSON.stringify({ selectedCards }),
    encoding: 'utf-8'
  });

  if (rubyProcess.error || rubyProcess.status !== 0) {
    console.error('Ruby Error:', rubyProcess.stderr);
    return res.status(500).json({ error: 'Ruby判定処理でエラーが発生しました' });
  }

  // Rubyから返ってきたJSON結果をパース
  const result = JSON.parse(rubyProcess.stdout);

  // ランキングに記録を保存
  if (userName) {
    leaderboard.push({
      userName,
      score: result.score,
      verdict: result.verdict,
      createdAt: new Date().toISOString()
    });
    leaderboard.sort((a, b) => b.score - a.score);
  }

  res.json(result);
});

// 3. ランキング取得
router.get('/scores', (req, res) => {
  res.json(leaderboard.slice(0, 10));
});

module.exports = router;