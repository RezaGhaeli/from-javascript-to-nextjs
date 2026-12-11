// routes/menu.js: every /api/menu route
const express = require('express');
const MenuItem = require('../models/MenuItem');

const router = express.Router();

// /api/menu
router.route('/')
  .get(async (req, res) => {
    const items = await MenuItem.find().sort({ category: 1, name: 1 });
    res.json(items);
  })
  .post(async (req, res) => {
    const { name, price, category, available } = req.body;
    const item = await MenuItem.create({ name, price, category, available });
    res.status(201).json(item);
  });

// /api/menu/:id
router.route('/:id')
  .get(async (req, res) => {
    const item = await MenuItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }
    res.json(item);
  })
  .put(async (req, res) => {
    const { name, price, category, available } = req.body;
    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      { name, price, category, available },
      { returnDocument: 'after', runValidators: true }
    );
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }
    res.json(item);
  })
  .delete(async (req, res) => {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }
    res.status(204).end();
  });

module.exports = router;
