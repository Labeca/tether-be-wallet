const mongoose = require('mongoose');
const { MarketCap } = require('../schemas/market_cap.schema')

class GetHistoricaltPrices {

  static async rpc_byPair(buffer_payload) {
    try {
      const data = JSON.parse(buffer_payload.toString())

      await mongoose.connect('mongodb://localhost:27017', { user: 'root', pass: 'root' });
      const payload = await MarketCap.find({ id: { $in: data.pair }, created_at: { $gte: new Date(data.from), $lte: new Date(data.to) } }).sort({ created_at: -1 }).select('id current_price created_at').exec();

      return Buffer.from(JSON.stringify(payload))
    } catch (err) {
      console.error(err);
    }
  }
}

module.exports = GetHistoricaltPrices