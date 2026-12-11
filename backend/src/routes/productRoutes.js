import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const rawCategory =
      typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const filter = { isAvailable: true };

    if (rawCategory && rawCategory.toLowerCase() !== 'all') {
      filter.category = rawCategory;
    }

    const products = await Product.find(filter).select('-stock').lean();
    return res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    return next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!id || id.length > 100) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid product identifier' });
    }

    const query = /^[0-9a-fA-F]{24}$/.test(id)
      ? { _id: id }
      : { sku: id };
    const product = await Product.findOne(query).select('-stock').lean();

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: 'Product not found' });
    }

    return res.json({ success: true, data: product });
  } catch (error) {
    return next(error);
  }
});

export default router;