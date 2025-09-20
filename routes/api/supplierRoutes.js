const express = require('express');
const router = express.Router();
const ctrl = require('../../controllers/supplierController');

/**
 * @route POST /api/suppliers
 * @desc create supplier
 */
router.post('/', ctrl.create);

/**
 * @route GET /api/suppliers
 * @desc list suppliers
 */
router.get('/', ctrl.getAll);

router.get('/:id', ctrl.getById);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.delete);

module.exports = router;
