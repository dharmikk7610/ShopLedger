# ShopLedger

## Stack
- Node.js CommonJS application using Express 4 and `body-parser`.
- `server.js` serves `public/`, mounts API routers, and listens on `config.port` when run directly.
- Persistent application data is stored in `data/db.json` through `lib/store.js`.

## Module map
- `routes/customers.js` — lists customers and records customer settlements.
- `routes/orders.js` — lists/gets orders, places orders, and cancels orders.
- `routes/products.js` — lists products and active coupons.
- `routes/reports.js` — dashboard, GST reconciliation, pricing preview, and admin export endpoints.
- `lib/coupons.js` — normalizes, validates, lists, and calculates coupon discounts.
- `lib/dates.js` — formats today's date, normalizes date keys, and derives fiscal years.
- `lib/inventory.js` — finds products, checks sellable stock, reserves/releases units, and summarizes inventory.
- `lib/invoice.js` — computes invoice figures and renders printable HTML invoices.
- `lib/ledger.js` — customer lookup/listing, khata order charges/reversals, and settlements.
- `lib/orders.js` — adds, finds, cancels, and filters orders.
- `lib/pricing.js` — rounds values, calculates subtotals/discounts, and computes order totals.
- `lib/reports.js` — builds dashboard summaries and GST reconciliation results.
- `lib/store.js` — reads/writes the JSON database and appends audit entries.
- `lib/tax.js` — resolves item GST rates and splits tax into CGST/SGST.

## Commands
- Start the app: `npm start` (runs `node server.js`).
- Run tests: `node --test` (uses Node's built-in test runner; no test files are currently present in the repository).

## Rules
1. Write characterization tests before changing behaviour.
2. Change only the module(s) the ticket is about.
3. Tests never read or write `data/db.json`; they use in-memory data.
4. Add no dependencies.
5. Make the smallest fix that works.

## Current ticket
- Cannot sell the last sellable unit in stock, and cancelling an order never restores stock.
- Allowed files: `lib/inventory.js`, and `lib/orders.js` (`cancel` only).
