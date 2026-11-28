const test = require('node:test');
const assert = require('node:assert/strict');
const inventory = require('../lib/inventory');
const orders = require('../lib/orders');

test('sell exactly remaining sellable stock and restore it once on cancellation', () => {
  const product = { id: 7, name: 'Test item', stock: 5, reserved: 2 };
  const db = { products: [product], orders: [], nextOrderId: 1 };
  const items = [{ id: 7, qty: 3 }];
  const results = [];

  results.push(inventory.check(db.products, items).ok);
  inventory.reserve(db.products, items);
  const order = orders.add(db, {
    items,
    subtotal: 0,
    discount: 0,
    tax: 0,
    total: 0
  });
  results.push(orders.cancel(db, order.id, 'test').ok);
  results.push(product.stock);
  results.push(orders.cancel(db, order.id, 'test').ok);
  results.push(product.stock);

  assert.deepEqual(results, [true, true, 5, false, 5]);
});
