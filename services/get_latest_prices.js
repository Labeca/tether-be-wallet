const mongoose = require('mongoose');
const { MarketCap } = require('../schemas/market_cap.schema')

class GetLatestPrices {

   static async rpc_byPair(buffer_payload) {
    try {
      const data = JSON.parse(buffer_payload.toString())

      await mongoose.connect('mongodb://localhost:27017', { user: 'root', pass: 'root' });

      const payload = await MarketCap.aggregate([
        {
          $match: {
            id: { $in: data.pair },
          }
        },
        { $sort: { created_at: -1 } },
        { $group: { _id: '$id', current_price: { $first: '$current_price' } } }
      ]);
      
      return Buffer.from(JSON.stringify(payload))
    } catch(err) {
      console.error(err)
    }
  }
}


module.exports = GetLatestPrices