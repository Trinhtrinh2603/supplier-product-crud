const express = require('express');
const router = express.Router();
const Supplier = require('../../models/Supplier');

// list
router.get('/', async (req, res) => {
    const suppliers = await Supplier.find().sort({ createdAt: -1 });
    res.render('suppliers/index', { suppliers });
});

// new
router.get('/new', (req, res) => res.render('suppliers/new'));

// create (form)
router.post('/', async (req, res) => {
    try {
        await Supplier.create(req.body);
        res.redirect('/suppliers');
    } catch (err) {
        res.render('suppliers/new', { error: err.message });
    }
});

// edit
router.get('/:id/edit', async (req, res) => {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) return res.redirect('/suppliers');
    res.render('suppliers/edit', { supplier });
});

// update
router.post('/:id', async (req, res) => {
    try {
        await Supplier.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/suppliers');
    } catch (err) {
        res.redirect('/suppliers');
    }
});

// delete
router.post('/:id/delete', async (req, res) => {
    try {
        const products = await require('../../models/Product').find({ supplierId: req.params.id });
        if (products.length > 0) {
            // show message — simplest: redirect with query param (improve as needed)
            return res.redirect('/suppliers?err=hasProducts');
        }
        await Supplier.findByIdAndDelete(req.params.id);
        res.redirect('/suppliers');
    } catch (err) {
        res.redirect('/suppliers');
    }
});

module.exports = router;
