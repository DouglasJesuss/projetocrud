const express = require('express');
const { Product } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();
router.use(auth);

router.get('/', async (req, res) => {
  const products = await Product.findAll({ order: [['createdAt', 'DESC']] });
  res.json(products);
});

router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Não encontrado' });
    await product.update(req.body);
    res.json(product);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Não encontrado' });
    await product.destroy();
    res.json({ message: 'Deletado com sucesso' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;