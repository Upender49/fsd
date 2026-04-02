const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Route to get all products
router.get('/', productController.getProducts);

// Route to add a newly user-submitted product
router.post('/', productController.addProduct);

module.exports = router;
