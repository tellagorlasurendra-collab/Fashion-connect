const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: 'Slim Fit Linen Shirt', shop: 'Style Hub, Vizag', size: 'L', price: 999, reserved: false, pickupPin: null },
  { id: 2, name: 'Relaxed Cargo Trousers', shop: 'Urban Threads', size: '32', price: 1399, reserved: false, pickupPin: null },
  { id: 3, name: 'Cotton Floral Kurti', shop: 'Vasavi Boutique', size: 'M', price: 799, reserved: false, pickupPin: null },
];

// 1. Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// 2. Add a new product (Shopkeeper action)
app.post('/api/products', (req, res) => {
  const { name, shop, size, price } = req.body;
  const newProduct = {
    id: Date.now(),
    name,
    shop,
    size,
    price: Number(price),
    reserved: false,
    pickupPin: null,
  };
  products.unshift(newProduct); // Put newest item at the top
  res.status(201).json(newProduct);
});

// 3. Reserve a product and generate a 4-digit Pickup PIN
app.post('/api/products/:id/reserve', (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  product.reserved = true;
  product.pickupPin = Math.floor(1000 + Math.random() * 9000); // e.g. 4829
  res.json(product);
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});