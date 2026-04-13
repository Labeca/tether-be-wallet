const mongoose = require('mongoose');
const{ MarketCap } = require('../schemas/market_cap.schema'); 

const BASE = "https://api.coingecko.com/api/v3";

function getApiKey() {
  const key = 'CG-HA7sr8dESuRV7r9s5HverWUb';
  if (!key) {
    throw new Error(
      "Missing COINGECKO_API_KEY. Set it in the environment before running."
    );
  }
  return key;
}

async function coingeckoGet(pathWithQuery) {
  const res = await fetch(`${BASE}${pathWithQuery}`, {
    headers: { "x-cg-demo-api-key": getApiKey() },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`CoinGecko ${res.status}: ${body.slice(0, 500)}`);
  }
  return res.json();
}


async function topUsdtPricesByExchange(coinId, count = 3) {
  const picks = [];

  const data = await coingeckoGet(
      `/coins/${encodeURIComponent(coinId)}/tickers?&order=volume`
  );
  const tickers = data.tickers ?? [];

  for (const t of tickers) {
    if (picks.length >= count) break;
    if (t.is_anomaly || t.is_stale) continue;

    picks.push({
      "exchange_id": t.market.identifier,
      "exchange_name": t.market.name,
      "last": t.last,
    });
  }

  return picks;
}

function average(nums) {
  if (nums.length === 0) return null;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

async function fetch_top_crypto() {
  await mongoose.connect('mongodb://localhost:27017', { user: 'root', pass: 'root' });
  const markets = await coingeckoGet(
    "/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=6&page=1&precision=full"
  );

  const results = [];

  for await (const m of markets) {
    const byExchange = await topUsdtPricesByExchange(m.id, 3);
    const avg = average(byExchange.map((x) => x.last));
    await MarketCap.create({
      id: m.id,
      symbol: m.symbol,
      name: m.name,
      market_cap_rank: m.market_cap_rank,
      market_cap: m.market_cap,
      current_price: m.current_price,
      top_exchanges: byExchange,
      average_last: avg,
    });
  }

  return results;
}

module.exports = { fetch_top_crypto };

if (require.main === module) {
  fetch_top_crypto()
    .then((data) => {
      console.log(JSON.stringify(data, null, 2));
      process.exit()
    })
    .catch((err) => {
      console.error(err);
      process.exitCode = 1;
      process.exit()
    });
}
