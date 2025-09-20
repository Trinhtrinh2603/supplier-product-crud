const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');
const Supplier = require('../../models/Supplier');

// list
router.get('/', async (req, res) => {
    const products = await Product.find().populate('supplierId').sort({ createdAt: -1 });
    res.render('products/index', { products });
});

// new
router.get('/new', async (req, res) => {
    const suppliers = await Supplier.find();
    res.render('products/new', { suppliers });
});

// create
router.post('/', async (req, res) => {
    try {
        await Product.create(req.body);
        res.redirect('/products');
    } catch (err) {
        res.redirect('/products');
    }
});

// edit
router.get('/:id/edit', async (req, res) => {
    const product = await Product.findById(req.params.id);
    const suppliers = await Supplier.find();
    if (!product) return res.redirect('/products');
    res.render('products/edit', { product, suppliers });
});

// update
router.post('/:id', async (req, res) => {
    try {
        await Product.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/products');
    } catch (err) {
        res.redirect('/products');
    }
});

// delete
router.post('/:id/delete', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect('/products');
    } catch (err) {
        res.redirect('/products');
    }
});

module.exports = router;
