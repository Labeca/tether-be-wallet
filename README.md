# tether-be-wallet

Node.js services that pull cryptocurrency market data from **CoinGecko**, store snapshots in **MongoDB**, expose a small **HTTP** trigger, and serve **latest / historical** prices over **Hyperswarm RPC**.

## Requirements

- **Node.js** (current LTS recommended)
- **MongoDB** matching the URI used in `services/` (see Docker below)
- Network access for CoinGecko and, for RPC, Hyperswarm/DHT connectivity

## Install

```bash
npm install
```

## MongoDB (Docker)

The app expects MongoDB at `mongodb://localhost:27017` with user `root` / password `root` (see `services/get_latest_prices.js` and `services/get_historical_prices.js`).

Start a local instance:

```bash
docker compose up -d
```

Stop when finished:

```bash
docker compose down
```

## HTTP service (`index.js`)

Runs Express on port **3000**, calls the fetch pipeline every **30 seconds**, and exposes a manual trigger:

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/trigger-pipe` | Runs `fetch_top_crypto()` once; responds with **201** |

Run:

```bash
node index.js
```

Example trigger:

```bash
curl -X POST http://localhost:3000/trigger-pipe
```

Populate the database by letting the interval run or by calling `/trigger-pipe` before using the RPC methods that read from MongoDB.

## RPC server (`rpc_server.js`)

Registers:

- `getLatestPrices` — JSON body: `{ "pair": ["bitcoin", "ethereum", ...] }` (CoinGecko-style ids)
- `getHistoricalPrices` — JSON body: `{ "pair": [...], "from": <ms>, "to": <ms> }`

Run:

```bash
node rpc_server.js
```

Copy the **PublicKey** (base64) printed to the console. Clients need this key to connect over Hyperswarm.

## RPC client (`rpc_client.js`)

Uses the same public key as the CLI last argument. After the connection opens, it requests latest and historical prices for a fixed example range.

```bash
node rpc_client.js <PUBLIC_KEY_BASE64>
```

Replace `<PUBLIC_KEY_BASE64>` with the value from the RPC server log (no extra spaces; the script trims the argument).

## Tests

```bash
npm test
```

Runs Jest (including RPC lifecycle tests). First run may take on the order of tens of seconds because of real DHT/RPC setup.

## Project layout (overview)

| Path | Role |
|------|------|
| `index.js` | HTTP server and scheduled fetch |
| `rpc_server.js` | Hyperswarm RPC listeners for price methods |
| `rpc_client.js` | Example RPC client (`connectToServer` is exported for reuse) |
| `services/fetch_data.js` | CoinGecko fetch and Mongo writes |
| `services/get_latest_prices.js` | Latest price aggregation for RPC |
| `services/get_historical_prices.js` | Historical query for RPC |
| `schemas/` | Mongoose models |
