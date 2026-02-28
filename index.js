const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ===== Моковые данные (как во фронте) =====

const mockTraders = [
  {
    id: '0xA1B2...9F',
    nickname: 'OnchainOracle',
    pnl30d: 48230,
    roi: 124.3,
    winrate: 73,
    hotStreak: true
  },
  {
    id: '0xC3D4...8E',
    nickname: 'GammaNeutral',
    pnl30d: 32850,
    roi: 88.7,
    winrate: 69,
    hotStreak: true
  },
  {
    id: '0xE5F6...7D',
    nickname: 'MacroSignal',
    pnl30d: 21540,
    roi: 41.2,
    winrate: 64,
    hotStreak: false
  },
  {
    id: '0x1122...aa',
    nickname: 'ElectionWhale',
    pnl30d: 18210,
    roi: 36.9,
    winrate: 61,
    hotStreak: false
  },
  {
    id: '0x3344...bb',
    nickname: 'VolHedge',
    pnl30d: 15480,
    roi: 29.4,
    winrate: 58,
    hotStreak: false
  },
  {
    id: '0x5566...cc',
    nickname: 'CryptoTheta',
    pnl30d: 13200,
    roi: 25.1,
    winrate: 56,
    hotStreak: true
  },
  {
    id: '0x7788...dd',
    nickname: 'EventSniper',
    pnl30d: 9800,
    roi: 19.8,
    winrate: 53,
    hotStreak: false
  },
  {
    id: '0x99AA...ee',
    nickname: 'DeFiMacro',
    pnl30d: 6200,
    roi: 14.3,
    winrate: 52,
    hotStreak: false
  },
  {
    id: '0xBBCC...ff',
    nickname: 'RiskParity',
    pnl30d: 3100,
    roi: 7.2,
    winrate: 51,
    hotStreak: false
  },
  {
    id: '0xDDEE...00',
    nickname: 'TailRisk',
    pnl30d: -1500,
    roi: -3.5,
    winrate: 48,
    hotStreak: false
  }
];

const mockTraderDetails = {
  positions: [
    {
      marketTitle: 'Trump wins 2028 US Election?',
      marketUrl: 'https://polymarket.com/market/trump-wins-2028-us-election',
      side: 'YES',
      size: 8200,
      avgPrice: 0.56,
      pnl: 4200,
      pnlPct: 51.2
    },
    {
      marketTitle: 'BTC above $100k on 31 Dec 2026?',
      marketUrl: 'https://polymarket.com/market/btc-above-100k-2026',
      side: 'NO',
      size: 5100,
      avgPrice: 0.62,
      pnl: 1900,
      pnlPct: 37.3
    }
  ],
  trades: [
    {
      marketTitle: 'ETH above $5k by end of 2026?',
      marketUrl: 'https://polymarket.com/market/eth-5k-2026',
      side: 'BUY',
      size: 1500,
      price: 0.44,
      timestamp: '2 часа назад',
      result: '+260 USDC'
    },
    {
      marketTitle: 'Inflation above 3% in 2026?',
      marketUrl: 'https://polymarket.com/market/inflation-3-2026',
      side: 'SELL',
      size: 900,
      price: 0.58,
      timestamp: '5 часов назад',
      result: '+120 USDC'
    },
    {
      marketTitle: 'BTC above $100k on 31 Dec 2026?',
      marketUrl: 'https://polymarket.com/market/btc-above-100k-2026',
      side: 'BUY',
      size: 1200,
      price: 0.41,
      timestamp: 'вчера',
      result: '+0 (открыта)'
    }
  ]
};

// ===== Эндпоинты API =====

// Топ-10 трейдеров
app.get('/api/top-traders', (req, res) => {
  res.json({ traders: mockTraders });
});

// Детали трейдера по id
app.get('/api/traders/:id', (req, res) => {
  const { id } = req.params;
  const trader = mockTraders.find(t => t.id === id);
  if (!trader) {
    return res.status(404).json({ error: 'Trader not found' });
  }

  res.json({
    trader,
    positions: mockTraderDetails.positions,
    trades: mockTraderDetails.trades
  });
});

// Health-check
app.get('/', (req, res) => {
  res.send('PM Top Traders backend is running');
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
