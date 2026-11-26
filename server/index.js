const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: 'Slim Fit Linen Shirt', shop: 'Style Hub, Vizag', price: 999, reserved: false },
  { id: 2, name: 'Relaxed Cargo Trousers', shop: 'Urban Threads', price: 1399, reserved: false },
  { id: 3, name: 'Cotton Floral Kurti', shop: 'Vasavi Boutique', price: 799, reserved: false },
];

// Send all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Mark a product as reserved
app.post('/api/products/:id/reserve', (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  product.reserved = true;
  res.json(product);
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});