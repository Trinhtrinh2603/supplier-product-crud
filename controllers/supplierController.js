const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

exports.create = async (req, res) => {
    try {
        const s = new Supplier(req.body);
        await s.save();
        res.status(201).json(s);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getAll = async (req, res) => {
    try {
        const suppliers = await Supplier.find().sort({ createdAt: -1 });
        res.json(suppliers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const s = await Supplier.findById(req.params.id);
        if (!s) return res.status(404).json({ error: 'Supplier not found' });
        res.json(s);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const s = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!s) return res.status(404).json({ error: 'Supplier not found' });
        res.json(s);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.delete = async (req, res) => {
    try {
        // Kiểm tra có product nào liên kết không
        const products = await Product.find({ supplierId: req.params.id });
        if (products.length > 0) {
            return res.status(400).json({
                error: 'Cannot delete supplier: there are products linked to this supplier. Delete them first or reassign.'
            });
        }
        const s = await Supplier.findByIdAndDelete(req.params.id);
        if (!s) return res.status(404).json({ error: 'Supplier not found' });
        res.json({ message: 'Supplier deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
