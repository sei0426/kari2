const express = require('express');
const cors = require('cors');
const gameRoutes = require('./routes/game');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/game', gameRoutes);

app.get('/', (req, res) => {
  res.send('『ペロリスト（腹ペコさいばん）』API サーバー稼働中');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});