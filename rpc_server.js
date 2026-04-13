const RPC = require('@hyperswarm/rpc')
const { GetHistoricaltPrices, GetLatestPrices } = require('./services')

const rpc_server = (new RPC()).createServer()
rpc_server.respond('getLatestPrices', (req) => GetLatestPrices.rpc_byPair(req))
rpc_server.respond('getHistoricalPrices', (req) => GetHistoricaltPrices.rpc_byPair(req))


rpc_server.listen().then(() => {
  const address = rpc_server.address()
  console.log(`RPC listening host ${address.host} port ${address.port}`)
  console.log(`PublicKey: ${address.publicKey.toString('base64')}`)
})


async function gracefully_shutdown() {
  console.log('Starting rpc shutdown...')
  await rpc_server.close()
  process.exit(0)
}

process.on('SIGTERM', gracefully_shutdown)
process.on('SIGINT', gracefully_shutdown)
