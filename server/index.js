import express from 'express';
import cors from 'cors';
import {initDB} from "./db/db-init.js";

const app = express();
app.use(cors());

const db = await initDB();
const products = await db.all('SELECT * FROM products');
const subCategories = await db.all('SELECT * FROM sub_categories');
const categories = await db.all('SELECT * FROM categories');
console.log(subCategories);

app.get('/api', (req, res) => {
  res.json({message: 'Hello from backend!'});
});

app.get('/api/products', async (req, res) => {
  const query = `
    SELECT 
      p.*, 
      c.name AS category_name, 
      s.name AS sub_category_name 
    FROM products p
    JOIN categories c ON p.category_id = c.id
    JOIN sub_categories s ON p.sub_category_id = s.id
  `;
  const products = await db.all(query);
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

app.get('/api/categories/:categoryName/products', async (req, res) => {
  try {
    const { categoryName } = req.params;

    const query = `
        SELECT
            p.*,
            c.name AS category_name,
            s.name AS sub_category_name
        FROM products p
                 JOIN categories c ON p.category_id = c.id
                 JOIN sub_categories s ON p.sub_category_id = s.id
        WHERE c.name = ? COLLATE NOCASE
    `;

    const products = await db.all(query, [categoryName]);

    if (!products) {
      return res.status(404).json({error: 'Category not found'});
    }

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({error: 'Internal server error'});
  }
});

app.get('/api/categories/:categoryName/sub-categories', async (req, res) => {
  try {
    const { categoryName } = req.params;
    const query = `
      SELECT s.* FROM sub_categories s
      JOIN categories c ON s.category_id = c.id
      WHERE c.name = ? COLLATE NOCASE
    `;

    const subcategories = await db.all(query, [categoryName]);
    if (!subcategories) {
      return res.status(404).json({error: 'Sub-category not found'});
    }
    res.json(subcategories);
  } catch (error) {
    console.error(error);
    res.status(500).json({error: 'Internal server error'});
  }
});

app.get('/api/sub-categories/:subCategoryId/products', async (req, res) => {
  try {
    const { subCategoryId } = req.params;

    const query = `
      SELECT p.*, s.name AS sub_category_name
      FROM products p
      JOIN sub_categories s ON p.sub_category_id = s.id
      WHERE p.sub_category_id = ?
    `;
    const products = await db.all(query, [subCategoryId]);

    if (!products) {
      return res.status(404).json({error: 'Sub-category not found'});
    }
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({error: 'Internal server error'});
  }
});

app.listen(3001, () => console.log('Server running on 3001'));