import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = { isAvailable: true };
    if (category && category !== 'all') {
      filter.category = category;
    }
    const products = await Product.find(filter).select('-stock').lean();
    res.json({ success: true, count: products.length, data: products });
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const query = /^[0-9a-fA-F]{24}$/.test(req.params.id) ? { _id: req.params.id } : { sku: req.params.id };
    const product = await Product.findOne(query).select('-stock').lean();
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (error) { next(error); }
});

export default router;
