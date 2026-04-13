const mongoose = require('mongoose');

const topExchangeSchema = new mongoose.Schema(
  {
    exchange_id: { type: String, required: true },
    exchange_name: { type: String, required: true },
    last: { type: Number, required: true },
  },
  { _id: false }
);

const marketCapSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    symbol: { type: String, required: true },
    name: { type: String, required: true },
    market_cap_rank: { type: Number, default: null },
    market_cap: { type: Number, default: null },
    current_price: { type: Number, default: null },
    top_exchanges: { type: [topExchangeSchema], default: [] },
    average_last: { type: Number, default: null },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  }
);

module.exports = {
  marketCapSchema,
  MarketCap: mongoose.models.MarketCap || mongoose.model('MarketCap', marketCapSchema),
};
