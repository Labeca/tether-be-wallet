const pipe = require('./services/fetch_data')
const express = require('express')

const app = express()
const port = 3000

app.post('/trigger-pipe', async (req, res) => {
  await pipe.fetch_top_crypto()
  res.statusCode = 201
  res.send()
})

let interval = setInterval(pipe.fetch_top_crypto, 30000)

const server = app.listen(port, () => {
  console.log(`HTTP Server listening on port ${port}`)
})


async function gracefully_shutdown() {
  console.log('Starting app shutdown...')
  clearInterval(interval)
  await server.close()
  process.exit(0)
}

process.on('SIGTERM', gracefully_shutdown)
process.on('SIGINT', gracefully_shutdown)
