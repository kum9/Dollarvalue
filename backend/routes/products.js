const express = require('express');
const router = express.Router();

// Sample products for DollarValue
const products = [
  { id: 1, name: 'Laundry Detergent', price: 4.99, category: 'Household' },
  { id: 2, name: 'Pasta', price: 1.99, category: 'Food & Drink' },
  { id: 3, name: 'Dog Toy', price: 3.49, category: 'Pets' },
  { id: 4, name: 'Shampoo', price: 5.49, category: 'Personal Care' },
  { id: 5, name: 'Notebook', price: 2.99, category: 'Office & Craft' },
  { id: 6, name: 'Paper Towels', price: 3.99, category: 'Household' }
];

// GET /api/products → return all products
router.get('/', (req, res) => {
  res.json(products);
});

module.exports = router;
