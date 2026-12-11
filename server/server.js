import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { Product, Order } from './models.js';
import loadProducts from './seed.js';

const app = express();
app.use(cors(), express.json());

const fail = (status, message) => Object.assign(new Error(message), { status });
const found = (doc) => { if (!doc) throw fail(404, 'Not found'); return doc; };
const route = (fn, code = 200) => async (req, res) => {
  try {
    res.status(code).json(await fn(req));
  } catch (err) {
    const status = err.status || (err.name === 'CastError' ? 404 : err.name === 'ValidationError' ? 400 : 500);
    res.status(status).json({ error: status === 404 ? 'Not found' : err.message });
  }
};
const admin = (req, res, next) =>
  process.env.ADMIN_KEY && req.get('x-admin-key') === process.env.ADMIN_KEY
    ? next() : res.status(401).json({ error: 'Admin key required' });

app.get('/api/products', route(({ query }) => {
  const filter = {};
  if (query.category) filter.category = String(query.category);
  if (query.featured) filter.featured = true;
  if (query.search) {
    const word = new RegExp(String(query.search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: word }, { category: word }, { description: word }];
  }
  const price = {};
  if (Number(query.minPrice)) price.$gte = Number(query.minPrice);
  if (Number(query.maxPrice)) price.$lte = Number(query.maxPrice);
  if (Object.keys(price).length) filter.price = price;
  return Product.find(filter);
}));
app.get('/api/categories', route(() => Product.distinct('category')));
app.get('/api/products/:id', route(async (req) => found(await Product.findById(req.params.id))));
app.post('/api/products', admin, route((req) => Product.create(req.body), 201));
app.put('/api/products/:id', admin, route(async (req) =>
  found(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }))));
app.delete('/api/products/:id', admin, route(async (req) => found(await Product.findByIdAndDelete(req.params.id))));

// Prices come from the database, never from the browser
app.post('/api/orders', route(async ({ body }) => {
  const { items, shipping, payment, upiId } = body;
  if (!Array.isArray(items) || !items.length) throw fail(400, 'Your cart is empty');
  if (payment === 'UPI' && !/^[\w.-]+@\w+$/.test(upiId)) throw fail(400, 'Enter a valid UPI ID');
  const lines = await Promise.all(items.map(async ({ productId, qty }) => {
    const p = await Product.findById(productId);
    if (!p) throw fail(400, 'A product in your cart is no longer available. Remove it and try again.');
    if (!Number.isInteger(qty) || qty < 1 || qty > 10) throw fail(400, 'Quantity must be 1 to 10');
    return { productId, qty, name: p.name, price: p.price };
  }));
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  return Order.create({ items: lines, shipping, payment, upiId: payment === 'UPI' ? upiId : undefined, total });
}, 201));
app.get('/api/orders/:id', route(async (req) => found(await Order.findById(req.params.id))));

try {
  await mongoose.connect(process.env.MONGO_URI);
  // Load products into an empty database, or replace the old placeholder ones
  const old = await Product.exists({ images: /^data:/ });
  if (old || !(await Product.countDocuments())) {
    try {
      const products = await loadProducts();
      await Product.deleteMany(old ? { images: /^data:/ } : {});
      await Product.insertMany(products);
      console.log(`Loaded ${products.length} products`);
    } catch (err) {
      console.error('Could not download products (check your internet, then restart):', err.message);
    }
  }
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`MongoDB connected. Soon API on http://localhost:${port}`));
} catch (err) {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
}
