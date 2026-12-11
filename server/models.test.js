import { test } from 'node:test';
import assert from 'node:assert';
import { Product, Order } from './models.js';

test('valid product passes', () => {
  const p = new Product({ name: 'Phone', category: 'Smartphones', description: 'Demo', price: 100 });
  assert.strictEqual(p.validateSync(), undefined);
});

test('negative price is rejected', () => {
  const p = new Product({ name: 'Phone', category: 'Smartphones', description: 'Demo', price: -1 });
  assert.ok(p.validateSync().errors.price);
});

test('wrong phone number is rejected', () => {
  const o = new Order({ shipping: { phone: '12345' }, payment: 'COD' });
  assert.ok(o.validateSync().errors['shipping.phone']);
});