const router = require('express').Router();
const multer = require('multer');
const db = require('../db');

const upload = multer({ dest: 'uploads/' });

router.post('/product', upload.single('image'), async (req, res) => {
  const { name, price, category } = req.body;
  const image = req.file.filename;

  await db.query(
    'INSERT INTO products (name, price, category, image) VALUES ($1,$2,$3,$4)',
    [name, price, category, image]
  );

  res.send('Product added');
});

module.exports = router;
