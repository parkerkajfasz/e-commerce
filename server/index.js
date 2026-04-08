import express from 'express';
import cors from 'cors';
import {initDB} from "./db/db-init.js";

const app = express();
app.use(cors());

const db = await initDB();
const result = await db.all('SELECT * FROM products');
console.log(result);

app.get('/api', (req, res) => {
  res.json({message: 'Hello from backend!'});
});

app.get('/api/products', async (req, res) => {
  const products = await db.all('SELECT * FROM products');
  res.json(products);
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await db.get('SELECT * FROM products WHERE id = :id', {
      ':id': id
    });

    if (!product) {
      return res.status(404).json({error: 'Product not found'});
    }
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({error: 'Internal server error'});
  }
});

app.get('/api/categories/:categoryId/products', async (req, res) => {
  try {
    const { categoryId } = req.params;
    const products = await db.all('SELECT * FROM products WHERE category_id = :categoryId', {
      ':categoryId': categoryId
    });

    if (!products) {
      return res.status(404).json({error: 'Category not found'});
    }

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({error: 'Internal server error'});
  }
});

app.listen(3001, () => console.log('Server running on 3001'));