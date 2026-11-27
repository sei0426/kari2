const express = require('express');
const cors = require('cors');
const gameRoutes = require('./routes/game');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// publicフォルダ内のindex.htmlや画像を公開する設定
app.use(express.static('public'));

app.use('/api/game', gameRoutes);

// ▼ この3行を削除（または先頭に // をつけて無効化）してください
// app.get('/', (req, res) => {
//   res.send('『ペロリスト（腹ペコさいばん）』API サーバー稼働中');
// });

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});