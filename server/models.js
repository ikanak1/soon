import mongoose from 'mongoose';
const { Schema, model } = mongoose;
const req = { type: String, required: true, trim: true };

export const Product = model('Product', new Schema({
  name: req, category: req, description: req,
  price: { type: Number, required: true, min: 0 },
  images: [String],
  featured: { type: Boolean, default: false },
}, { timestamps: true }));

export const Order = model('Order', new Schema({
  items: [{ productId: Schema.Types.ObjectId, name: String, price: Number, qty: Number }],
  shipping: {
    name: req,
    email: { ...req, match: /^\S+@\S+\.\S+$/ },
    phone: { ...req, match: /^[6-9]\d{9}$/ },
    address: req, city: req,
    pincode: { ...req, match: /^\d{6}$/ },
  },
  payment: { type: String, enum: ['COD', 'UPI'], required: true },
  upiId: String,
  total: Number,
}, { timestamps: true }));
