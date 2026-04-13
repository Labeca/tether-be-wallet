const RPC = require('@hyperswarm/rpc')

/** Build a client stack like the CLI: `new RPC()` then `connect(Buffer.from(base64, 'base64'))`. */
function connectToServer(publicKeyBase64) {
  const clientRpc = new RPC()
  const client = clientRpc.connect(Buffer.from(String(publicKeyBase64).trim(), 'base64'))
  return { clientRpc, client }
}

async function main() {
  const publicKey_base64 = process.argv.pop().trim()
  const { clientRpc, client } = connectToServer(publicKey_base64)

  await new Promise((resolve) => {
    client.once('open', resolve)
  })

  const resp_one = await client.request(
    'getLatestPrices',
    Buffer.from(JSON.stringify({ pair: ['bitcoin', 'ethereum'] }))
  )
  console.log(JSON.parse(resp_one.toString()))
  const from = new Date('2026-04-13T00:00:00.000Z').getTime()
  const to = new Date('2026-04-14T00:00:00.000Z').getTime()
  const resp_two = await client.request(
    'getHistoricalPrices',
    Buffer.from(JSON.stringify({ pair: ['bitcoin', 'ethereum'], from, to }))
  )
  console.log(JSON.parse(resp_two.toString()))

  await clientRpc.destroy()
  process.exit(1)
}

module.exports = { connectToServer }

if (require.main === module) {
  main()
}
