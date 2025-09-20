const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.create = async (req, res) => {
    try {
        // ensure supplier exists
        const sup = await Supplier.findById(req.body.supplierId);
        if (!sup) return res.status(400).json({ error: 'Supplier does not exist' });

        const p = new Product(req.body);
        await p.save();
        res.status(201).json(p);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getAll = async (req, res) => {
    try {
        const products = await Product.find().populate('supplierId');
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const p = await Product.findById(req.params.id).populate('supplierId');
        if (!p) return res.status(404).json({ error: 'Product not found' });
        res.json(p);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        if (req.body.supplierId) {
            const sup = await Supplier.findById(req.body.supplierId);
            if (!sup) return res.status(400).json({ error: 'Supplier does not exist' });
        }
        const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!p) return res.status(404).json({ error: 'Product not found' });
        res.json(p);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const p = await Product.findByIdAndDelete(req.params.id);
        if (!p) return res.status(404).json({ error: 'Product not found' });
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
