import sqlite3 from 'sqlite3';
import {open} from 'sqlite';

export async function initDB() {
  const db = await open({
    filename: './server/db/database.db',
    driver: sqlite3.Database
  });

  await db.exec(`
      CREATE TABLE IF NOT EXISTS categories
      (
          id   INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL UNIQUE
      );
  `);

  await db.exec(`
      CREATE TABLE IF NOT EXISTS products
      (
          id          INTEGER PRIMARY KEY AUTOINCREMENT,
          name        TEXT    NOT NULL UNIQUE,
          price       REAL    NOT NULL,
          image       TEXT,
          category_id INTEGER NOT NULL,
          FOREIGN KEY (category_id) REFERENCES categories (id)
      );
  `);

  await db.exec(`
      INSERT OR IGNORE INTO categories (name)
      values ('Clothing'),
             ('Electronics'),
             ('Home'),
             ('Books'),
             ('Sports')
  `);

  await db.exec(`
      INSERT OR IGNORE INTO products (name, price, image, category_id)
      values ('Book1', 19.99, '/book1.jpg', 4),
             ('Book2', 999.99, '/book2.jpg', 4),
             ('Book3', 49.99, '/book3.jpg', 4),
             ('Book4', 14.99, '/book4.jpg', 4),
             ('Book5', 29.99, '/book5.jpg', 4);
  `);
  return db;
}