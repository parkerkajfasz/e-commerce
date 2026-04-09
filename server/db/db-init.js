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
          rating      INTEGER NOT NULL,
          genre       TEXT NOT NULL,
          description TEXT NOT NULL,
          category_id INTEGER NOT NULL,
          FOREIGN KEY (category_id) REFERENCES categories (id)
      );
  `);

  await db.exec(`
      INSERT OR IGNORE INTO categories (name)
      values ('Hardcover'),
             ('Softcover'),
             ('eBooks'),
             ('AudioBooks')
  `);

  await db.exec(`
      INSERT OR IGNORE INTO products (name, price, image, rating, genre, description, category_id)
      VALUES
          ('Book1', 19.99, '/book1.jpg', (ABS(RANDOM()) % 5) + 1, 'Romance', 'desc', 1),
          ('Book2', 99.99, '/book2.jpg', (ABS(RANDOM()) % 5) + 1, 'Thriller', 'desc', 1),
          ('Book3', 49.99, '/book3.jpg', (ABS(RANDOM()) % 5) + 1, 'Fantasy', 'desc', 2),
          ('Book4', 14.99, '/book4.jpg', (ABS(RANDOM()) % 5) + 1, 'History', 'desc', 3),
          ('Book5', 29.99, '/book5.jpg', (ABS(RANDOM()) % 5) + 1, 'Comedy', 'desc', 4);
  `);
  return db;
}