// const express = require('express');
// const app = express();

// app.use(express.json());

// const productRoutes = require('./routes/products');
// app.use('/api/products', productRoutes);

// app.get('/', (req, res) => {
//   res.send('DollarValue backend is running 🚀');
// });

// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
 
const express = require('express');
const app = express();

app.use(express.json());

// Routes
const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('DollarValue backend is running 🚀');
});

// Health check route (IMPORTANT for Render)
app.get('/healthz', (req, res) => {
  res.status(200).send('OK');
});

// ✅ Use Render-assigned port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
