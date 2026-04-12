import sqlite3 from 'sqlite3';
import {open} from 'sqlite';

export async function initDB() {
  const db = await open({
    filename: './server/db/database.db',
    driver: sqlite3.Database
  });

  await db.exec(`
      DROP TABLE IF EXISTS products;
      DROP TABLE IF EXISTS sub_categories;
      DROP TABLE IF EXISTS categories;
  `);

  await db.exec(`
      CREATE TABLE categories (
                                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                                  name TEXT NOT NULL UNIQUE
      );
      CREATE TABLE sub_categories (
                                      id INTEGER PRIMARY KEY AUTOINCREMENT,
                                      name TEXT NOT NULL,
                                      category_id INTEGER NOT NULL,
                                      UNIQUE(name, category_id),
                                      FOREIGN KEY (category_id) REFERENCES categories (id)
      );
      CREATE TABLE products (
                                id INTEGER PRIMARY KEY AUTOINCREMENT,
                                name TEXT NOT NULL UNIQUE,
                                price REAL NOT NULL,
                                image TEXT,
                                rating INTEGER NOT NULL,
                                description TEXT NOT NULL,
                                category_id INTEGER NOT NULL,
                                sub_category_id INTEGER NOT NULL,
                                FOREIGN KEY (category_id) REFERENCES categories (id),
                                FOREIGN KEY (sub_category_id) REFERENCES sub_categories (id)
      );
  `);

  await db.exec(`
      INSERT INTO categories (name)
      VALUES ('Home & Kitchen'), ('Beauty & Personal Care'), ('Clothing'), ('Books'), ('Jewelry');
  `);

  await db.exec(`
      INSERT INTO sub_categories (name, category_id)
      VALUES
          ('Cookware', 1), ('Furniture', 1), ('Appliances', 1), ('Bedding', 1), ('Home Decor', 1),
          ('Skin Care', 2), ('Hair Care', 2), ('Makeup', 2), ('Fragrance', 2), ('Bath & Body', 2),
          ('Menswear', 3), ('Womenswear', 3), ('Activewear', 3), ('Footwear', 3), ('Accessories', 3),
          ('Hardcover', 4), ('Softcover', 4), ('eBooks', 4), ('Audiobooks', 4), ('Collectibles', 4),
          ('Necklaces', 5), ('Rings', 5), ('Watches', 5), ('Bracelets', 5), ('Earrings', 5);
  `);

  await db.exec(`
      INSERT INTO products (name, price, image, rating, description, category_id, sub_category_id)
      VALUES
          -- HOME & KITCHEN (Cat 1)
          -- Cookware (Sub 1)
          ('Stainless Steel Pot', 45.00, '/cook1.jpg', 5, 'Professional grade', 1, 1), ('Non-Stick Pan', 25.00, '/cook2.jpg', 4, 'Easy clean', 1, 1), ('Dutch Oven', 85.00, '/cook3.jpg', 5, 'Cast iron', 1, 1), ('Wok Pan', 35.00, '/cook4.jpg', 4, 'Carbon steel', 1, 1), ('Griddle Plate', 30.00, '/cook5.jpg', 5, 'Reversible', 1, 1), ('Stock Pot', 55.00, '/cook6.jpg', 4, 'Large capacity', 1, 1), ('Saucepan', 20.00, '/cook7.jpg', 4, 'Glass lid', 1, 1), ('Roasting Pan', 40.00, '/cook8.jpg', 5, 'With rack', 1, 1), ('Crepe Pan', 22.00, '/cook9.jpg', 4, 'Thin base', 1, 1), ('Pressure Cooker', 95.00, '/cook10.jpg', 5, 'Quick cook', 1, 1),
          -- Furniture (Sub 2)
          ('Sofa Bed', 450.00, '/furn1.jpg', 4, 'Comfy gray', 1, 2), ('Coffee Table', 120.00, '/furn2.jpg', 5, 'Oak wood', 1, 2), ('Bookshelf', 80.00, '/furn3.jpg', 4, '5-tier black', 1, 2), ('Dining Chair', 60.00, '/furn4.jpg', 5, 'Velvet blue', 1, 2), ('Side Table', 45.00, '/furn5.jpg', 4, 'Minimalist', 1, 2), ('Armchair', 210.00, '/furn6.jpg', 5, 'Leather tan', 1, 2), ('TV Stand', 150.00, '/furn7.jpg', 4, 'Modern white', 1, 2), ('Bar Stool', 75.00, '/furn8.jpg', 5, 'Industrial', 1, 2), ('Nightstand', 55.00, '/furn9.jpg', 4, 'Two drawers', 1, 2), ('Desk', 130.00, '/furn10.jpg', 5, 'Standing desk', 1, 2),
          -- Appliances (Sub 3)
          ('Toaster', 30.00, '/app1.jpg', 4, '2-slice', 1, 3), ('Blender', 65.00, '/app2.jpg', 5, 'High speed', 1, 3), ('Coffee Maker', 120.00, '/app3.jpg', 5, 'Drip brew', 1, 3), ('Microwave', 90.00, '/app4.jpg', 4, 'Compact', 1, 3), ('Kettle', 40.00, '/app5.jpg', 5, 'Electric', 1, 3), ('Hand Mixer', 25.00, '/app6.jpg', 4, '5-speed', 1, 3), ('Juicer', 80.00, '/app7.jpg', 4, 'Cold press', 1, 3), ('Dishwasher', 400.00, '/app8.jpg', 5, 'Portable', 1, 3), ('Waffle Maker', 35.00, '/app9.jpg', 4, 'Belgian style', 1, 3), ('Rice Cooker', 45.00, '/app10.jpg', 5, 'Automatic', 1, 3),
          -- Bedding (Sub 4)
          ('Duvet Cover', 60.00, '/bed1.jpg', 5, 'Linen blue', 1, 4), ('Pillow Set', 30.00, '/bed2.jpg', 4, 'Memory foam', 1, 4), ('Weighted Blanket', 110.00, '/bed3.jpg', 5, '15 lbs', 1, 4), ('Fitted Sheet', 25.00, '/bed4.jpg', 4, 'Silk touch', 1, 4), ('Mattress Topper', 90.00, '/bed5.jpg', 5, 'Gel infused', 1, 4), ('Bed Skirt', 20.00, '/bed6.jpg', 4, 'Pleated white', 1, 4), ('Quilt', 75.00, '/bed7.jpg', 5, 'Handmade look', 1, 4), ('Body Pillow', 40.00, '/bed8.jpg', 4, 'Supportive', 1, 4), ('Throw Pillow', 15.00, '/bed9.jpg', 5, 'Decorative', 1, 4), ('Electric Blanket', 85.00, '/bed10.jpg', 5, 'Heated', 1, 4),
          -- Home Decor (Sub 5 - NEW)
          ('Wall Clock', 35.00, '/dec1.jpg', 4, 'Modern gold', 1, 5), ('Vase', 25.00, '/dec2.jpg', 5, 'Ceramic white', 1, 5), ('Table Lamp', 50.00, '/dec3.jpg', 5, 'Fabric shade', 1, 5), ('Scented Candle', 18.00, '/dec4.jpg', 4, 'Lavender', 1, 5), ('Wall Mirror', 70.00, '/dec5.jpg', 5, 'Round frame', 1, 5), ('Picture Frame', 12.00, '/dec6.jpg', 4, 'Wooden', 1, 5), ('Indoor Plant', 30.00, '/dec7.jpg', 5, 'Monstera', 1, 5), ('Rug', 120.00, '/dec8.jpg', 4, 'Patterned', 1, 5), ('Bookends', 22.00, '/dec9.jpg', 5, 'Marble', 1, 5), ('Curtain Set', 45.00, '/dec10.jpg', 4, 'Blackout', 1, 5),

          -- BEAUTY & PERSONAL CARE (Cat 2)
          -- Skin Care (Sub 6)
          ('Face Wash', 14.00, '/skin1.jpg', 4, 'Foaming', 2, 6), ('Moisturizer', 22.00, '/skin2.jpg', 5, 'Daily SPF', 2, 6), ('Sunscreen', 18.00, '/skin3.jpg', 5, 'Waterproof', 2, 6), ('Eye Cream', 30.00, '/skin4.jpg', 4, 'Anti-aging', 2, 6), ('Face Mask', 12.00, '/skin5.jpg', 5, 'Sheet mask', 2, 6), ('Toner', 15.00, '/skin6.jpg', 4, 'Alcohol free', 2, 6), ('Exfoliator', 20.00, '/skin7.jpg', 5, 'Sugar scrub', 2, 6), ('Lip Balm', 5.00, '/skin8.jpg', 5, 'Beeswax', 2, 6), ('Cleansing Oil', 25.00, '/skin9.jpg', 4, 'Makeup remover', 2, 6), ('Face Oil', 35.00, '/skin10.jpg', 5, 'Rosehip', 2, 6),
          -- Hair Care (Sub 7)
          ('Conditioner', 15.00, '/hair1.jpg', 4, 'Repairing', 2, 7), ('Hair Gel', 10.00, '/hair2.jpg', 4, 'Strong hold', 2, 7), ('Hair Spray', 12.00, '/hair3.jpg', 5, 'Long lasting', 2, 7), ('Dry Shampoo', 18.00, '/hair4.jpg', 5, 'Volume', 2, 7), ('Hair Mask', 25.00, '/hair5.jpg', 5, 'Deep condition', 2, 7), ('Comb Set', 8.00, '/hair6.jpg', 4, 'Wood', 2, 7), ('Hair Dryer', 55.00, '/hair7.jpg', 5, 'Ionic', 2, 7), ('Flat Iron', 70.00, '/hair8.jpg', 5, 'Ceramic', 2, 7), ('Hair Brush', 15.00, '/hair9.jpg', 4, 'Paddle', 2, 7), ('Scalp Oil', 22.00, '/hair10.jpg', 5, 'Growth', 2, 7),
          -- Makeup (Sub 8)
          ('Foundation', 35.00, '/make1.jpg', 5, 'Full coverage', 2, 8), ('Concealer', 20.00, '/make2.jpg', 4, 'Brightening', 2, 8), ('Mascara', 15.00, '/make3.jpg', 5, 'Volume black', 2, 8), ('Eyeliner', 12.00, '/make4.jpg', 4, 'Liquid pen', 2, 8), ('Blush Palette', 28.00, '/make5.jpg', 5, '4 shades', 2, 8), ('Eyeshadow', 45.00, '/make6.jpg', 5, 'Nude tones', 2, 8), ('Setting Powder', 30.00, '/make7.jpg', 4, 'Translucent', 2, 8), ('Setting Spray', 25.00, '/make8.jpg', 5, 'Matte finish', 2, 8), ('Lip Gloss', 15.00, '/make9.jpg', 4, 'High shine', 2, 8), ('Eyebrow Pencil', 18.00, '/make10.jpg', 5, 'Fine tip', 2, 8),
          -- Fragrance (Sub 9)
          ('Eau de Toilette', 55.00, '/frag1.jpg', 4, 'Light citrus', 2, 9), ('Cologne Spray', 75.00, '/frag2.jpg', 5, 'Woody note', 2, 9), ('Perfume Oil', 40.00, '/frag3.jpg', 5, 'Concentrated', 2, 9), ('Body Mist', 15.00, '/frag4.jpg', 4, 'Floral', 2, 9), ('Solid Perfume', 22.00, '/frag5.jpg', 4, 'Travel size', 2, 9), ('Mens Cologne', 85.00, '/frag6.jpg', 5, 'Musk', 2, 9), ('Womens Perfume', 95.00, '/frag7.jpg', 5, 'Sweet', 2, 9), ('Unisex Scent', 60.00, '/frag8.jpg', 4, 'Clean', 2, 9), ('Sample Kit', 25.00, '/frag9.jpg', 4, '5 mini vials', 2, 9), ('Pocket Spray', 12.00, '/frag10.jpg', 5, 'Refillable', 2, 9),
          -- Bath & Body (Sub 10 - NEW)
          ('Body Wash', 10.00, '/bath1.jpg', 4, 'Creamy', 2, 10), ('Bath Bomb Set', 25.00, '/bath2.jpg', 5, 'Organic', 2, 10), ('Body Butter', 20.00, '/bath3.jpg', 5, 'Shea butter', 2, 10), ('Bubble Bath', 12.00, '/bath4.jpg', 4, 'Relaxing', 2, 10), ('Body Scrub', 18.00, '/bath5.jpg', 5, 'Sea salt', 2, 10), ('Hand Cream', 8.00, '/bath6.jpg', 4, 'Repair', 2, 10), ('Foot Soak', 15.00, '/bath7.jpg', 4, 'Minty', 2, 10), ('Body Oil', 28.00, '/bath8.jpg', 5, 'Glow', 2, 10), ('Loofah', 5.00, '/bath9.jpg', 4, 'Natural', 2, 10), ('Bath Salts', 22.00, '/bath10.jpg', 5, 'Epsom', 2, 10),

          -- CLOTHING (Cat 3)
          -- Menswear (Sub 11)
          ('Chino Pants', 45.00, '/men1.jpg', 4, 'Slim fit', 3, 11), ('Flannel Shirt', 35.00, '/men2.jpg', 5, 'Plaid red', 3, 11), ('Pollo Shirt', 25.00, '/men3.jpg', 4, 'Cotton pique', 3, 11), ('Hoodie', 40.00, '/men4.jpg', 5, 'Oversized', 3, 11), ('Cargo Shorts', 30.00, '/men5.jpg', 4, 'Utility', 3, 11), ('Wool Sweater', 65.00, '/men6.jpg', 5, 'Crew neck', 3, 11), ('Suit Blazer', 120.00, '/men7.jpg', 5, 'Charcoal', 3, 11), ('Graphic Hoodie', 45.00, '/men8.jpg', 4, 'Print', 3, 11), ('Swim Trunks', 22.00, '/men9.jpg', 4, 'Striped', 3, 11), ('Denim Jeans', 55.00, '/men10.jpg', 5, 'Straight leg', 3, 11),
          -- Womenswear (Sub 12)
          ('Maxi Dress', 55.00, '/women1.jpg', 5, 'Boho style', 3, 12), ('Cardigan', 30.00, '/women2.jpg', 4, 'Button down', 3, 12), ('Skort', 25.00, '/women3.jpg', 4, 'Athletic', 3, 12), ('Blouse', 35.00, '/women4.jpg', 5, 'Silk cream', 3, 12), ('Leggings', 20.00, '/women5.jpg', 5, 'High waist', 3, 12), ('Evening Gown', 150.00, '/women6.jpg', 5, 'Satin black', 3, 12), ('Trench Coat', 90.00, '/women7.jpg', 5, 'Classic beige', 3, 12), ('Mini Skirt', 28.00, '/women8.jpg', 4, 'Denim', 3, 12), ('Crop Top', 18.00, '/women9.jpg', 4, 'Ribbed', 3, 12), ('Puffer Vest', 60.00, '/women10.jpg', 5, 'Warm', 3, 12),
          -- Activewear (Sub 13)
          ('Sports Bra', 25.00, '/act1.jpg', 5, 'High impact', 3, 13), ('Yoga Pants', 40.00, '/act2.jpg', 5, 'Stretch', 3, 13), ('Track Jacket', 50.00, '/act3.jpg', 4, 'Zip up', 3, 13), ('Compression Tee', 22.00, '/act4.jpg', 4, 'Base layer', 3, 13), ('Joggers', 35.00, '/act5.jpg', 5, 'Fleece', 3, 13), ('Running Tank', 18.00, '/act6.jpg', 4, 'Dry fit', 3, 13), ('Gym Bag', 45.00, '/act7.jpg', 5, 'Waterproof', 3, 13), ('Sweatband', 8.00, '/act8.jpg', 4, 'Terry cloth', 3, 13), ('Weight Gloves', 20.00, '/act9.jpg', 4, 'Leather palm', 3, 13), ('Yoga Mat', 30.00, '/act10.jpg', 5, 'Non-slip', 3, 13),
          -- Footwear (Sub 14)
          ('Sneakers', 75.00, '/foot1.jpg', 5, 'Casual white', 3, 14), ('Heels', 60.00, '/foot2.jpg', 4, 'Stiletto', 3, 14), ('Loafers', 85.00, '/foot3.jpg', 5, 'Suede', 3, 14), ('Sandals', 30.00, '/foot4.jpg', 4, 'Slide', 3, 14), ('Flip Flops', 15.00, '/foot5.jpg', 3, 'Rubber', 3, 14), ('Oxford Shoes', 110.00, '/foot6.jpg', 5, 'Brogue', 3, 14), ('Running Shoes', 95.00, '/foot7.jpg', 5, 'Performance', 3, 14), ('Chelsea Boots', 120.00, '/foot8.jpg', 5, 'Elastic side', 3, 14), ('Slippers', 25.00, '/foot9.jpg', 5, 'Fluffy', 3, 14), ('Combat Boots', 100.00, '/foot10.jpg', 5, 'Lace up', 3, 14),
          -- Accessories (Sub 15 - NEW)
          ('Baseball Cap', 20.00, '/acc1.jpg', 4, 'Adjustable', 3, 15), ('Leather Belt', 35.00, '/acc2.jpg', 5, 'Brown', 3, 15), ('Sunglasses', 50.00, '/acc3.jpg', 5, 'Aviator', 3, 15), ('Winter Scarf', 25.00, '/acc4.jpg', 4, 'Knit', 3, 15), ('Beanie', 18.00, '/acc5.jpg', 4, 'Wool', 3, 15), ('Tie', 22.00, '/acc6.jpg', 5, 'Silk blue', 3, 15), ('Backpack', 65.00, '/acc7.jpg', 5, 'Canvas', 3, 15), ('Leather Wallet', 45.00, '/acc8.jpg', 5, 'Bifold', 3, 15), ('Umbrella', 25.00, '/acc9.jpg', 4, 'Windproof', 3, 15), ('Gloves', 30.00, '/acc10.jpg', 5, 'Touchscreen', 3, 15),

          -- BOOKS (Cat 4)
          -- Hardcover (Sub 16)
          ('Epic Fantasy', 28.00, '/book1.jpg', 5, 'Limited Edition', 4, 16), ('Science Fiction', 25.00, '/book2.jpg', 4, 'Illustrated', 4, 16), ('Biography', 30.00, '/book3.jpg', 5, 'Signed copy', 4, 16), ('World Atlas', 55.00, '/book4.jpg', 5, 'Full color', 4, 16), ('Classic Poetry', 22.00, '/book5.jpg', 4, 'Leather bound', 4, 16), ('Modern Art', 45.00, '/book6.jpg', 5, 'Coffee table', 4, 16), ('True Crime', 26.00, '/book7.jpg', 4, 'Hardback', 4, 16), ('Self Help', 24.00, '/book8.jpg', 5, 'Bestseller', 4, 16), ('Cookbook Pro', 35.00, '/book9.jpg', 5, '100 recipes', 4, 16), ('Philosophy', 28.00, '/book10.jpg', 4, 'Hardcover', 4, 16),
          -- Softcover (Sub 17)
          ('Beach Read', 12.00, '/soft1.jpg', 4, 'Romance', 4, 17), ('Thriller Novel', 14.00, '/soft2.jpg', 5, 'Fast paced', 4, 17), ('Short Stories', 10.00, '/soft3.jpg', 4, 'Anthology', 4, 17), ('Travel Guide', 18.00, '/soft4.jpg', 4, 'Europe', 4, 17), ('Humor Book', 15.00, '/soft5.jpg', 5, 'Essays', 4, 17), ('YA Fiction', 13.00, '/soft6.jpg', 5, 'Coming of age', 4, 17), ('Historical', 16.00, '/soft7.jpg', 4, 'Paperback', 4, 17), ('Manga', 11.00, '/soft8.jpg', 5, 'Volume 1', 4, 17), ('Memoir', 15.00, '/soft9.jpg', 4, 'Paperback', 4, 17), ('Play Scripts', 12.00, '/soft10.jpg', 4, 'Drama', 4, 17),
          -- eBooks (Sub 18)
          ('Mystery eBook', 7.99, '/eb1.jpg', 5, 'Instant download', 4, 18), ('Sci-Fi eBook', 6.99, '/eb2.jpg', 4, 'EPUB format', 4, 18), ('Business eBook', 12.99, '/eb3.jpg', 5, 'PDF guide', 4, 18), ('Diet eBook', 5.99, '/eb4.jpg', 4, 'Recipes', 4, 18), ('Coding eBook', 15.99, '/eb5.jpg', 5, 'Full guide', 4, 18), ('Fantasy eBook', 8.99, '/eb6.jpg', 5, 'Kindle', 4, 18), ('Horror eBook', 7.50, '/eb7.jpg', 4, 'E-version', 4, 18), ('Political eBook', 10.00, '/eb8.jpg', 4, 'Non-fiction', 4, 18), ('Graphic eBook', 9.00, '/eb9.jpg', 5, 'Digital comic', 4, 18), ('Journal eBook', 4.99, '/eb10.jpg', 4, 'Interactive', 4, 18),
          -- Audiobooks (Sub 19)
          ('Thriller Audio', 20.00, '/au1.jpg', 5, 'Narrated by author', 4, 19), ('Fantasy Audio', 25.00, '/au2.jpg', 5, 'Full cast', 4, 19), ('Comedy Audio', 15.00, '/au3.jpg', 4, 'Live performance', 4, 19), ('Drama Audio', 18.00, '/au4.jpg', 4, 'Theatrical', 4, 19), ('Meditation Audio', 10.00, '/au5.jpg', 5, 'Calm voice', 4, 19), ('Sci-Fi Audio', 22.00, '/au6.jpg', 5, 'SFX included', 4, 19), ('Business Audio', 28.00, '/au7.jpg', 4, 'Seminar', 4, 19), ('Language Audio', 35.00, '/au8.jpg', 5, 'Learn French', 4, 19), ('History Audio', 20.00, '/au9.jpg', 4, 'Narrated', 4, 19), ('Kids Audio', 12.00, '/au10.jpg', 5, 'Stories', 4, 19),
          -- Collectibles (Sub 20 - NEW)
          ('Antique Map', 150.00, '/col1.jpg', 5, '18th Century', 4, 20), ('Rare First Edition', 500.00, '/col2.jpg', 5, 'Numbered', 4, 20), ('Signed Script', 120.00, '/col3.jpg', 4, 'Movie memorabilia', 4, 20), ('Vintage Poster', 85.00, '/col4.jpg', 5, 'Original', 4, 20), ('Autograph Photo', 60.00, '/col5.jpg', 4, 'Authenticated', 4, 20), ('Antique Bookset', 220.00, '/col6.jpg', 5, 'Encyclopedias', 4, 20), ('Limited Print', 95.00, '/col7.jpg', 5, 'Canvas', 4, 20), ('Coin Catalog', 40.00, '/col8.jpg', 4, 'Hardcover', 4, 20), ('Stamps Book', 30.00, '/col9.jpg', 4, 'Global collection', 4, 20), ('Old Newspaper', 25.00, '/col10.jpg', 5, '1945 original', 4, 20),

          -- JEWELRY (Cat 5)
          -- Necklaces (Sub 21)
          ('Pearl Necklace', 120.00, '/neck1.jpg', 5, 'Real pearls', 5, 21), ('Gold Locket', 85.00, '/neck2.jpg', 4, '14k gold', 5, 21), ('Choker', 25.00, '/neck3.jpg', 4, 'Velvet silver', 5, 21), ('Cross Pendant', 45.00, '/neck4.jpg', 5, 'Sterling silver', 5, 21), ('Ruby Necklace', 250.00, '/neck5.jpg', 5, 'Fine gem', 5, 21), ('Chain Link', 35.00, '/neck6.jpg', 4, 'Thick gold', 5, 21), ('Coin Pendant', 50.00, '/neck7.jpg', 5, 'Ancient style', 5, 21), ('Heart Pendant', 40.00, '/neck8.jpg', 5, 'Rose gold', 5, 21), ('Beaded Necklace', 20.00, '/neck9.jpg', 4, 'Handmade', 5, 21), ('Diamond Choker', 800.00, '/neck10.jpg', 5, 'Elite', 5, 21),
          -- Rings (Sub 22)
          ('Solitaire Ring', 600.00, '/ring1.jpg', 5, 'Engagement', 5, 22), ('Emerald Ring', 450.00, '/ring2.jpg', 5, 'Gemstone', 5, 22), ('Silver Band', 35.00, '/ring3.jpg', 4, 'Simple', 5, 22), ('Stacked Rings', 50.00, '/ring4.jpg', 5, 'Set of 3', 5, 22), ('Signet Ring', 110.00, '/ring5.jpg', 5, 'Gold', 5, 22), ('Mood Ring', 10.00, '/ring6.jpg', 3, 'Fun color', 5, 22), ('Vintage Ring', 180.00, '/ring7.jpg', 5, 'Art deco', 5, 22), ('Pinky Ring', 40.00, '/ring8.jpg', 4, 'Small size', 5, 22), ('Opal Ring', 95.00, '/ring9.jpg', 4, 'Fire opal', 5, 22), ('Platinum Band', 300.00, '/ring10.jpg', 5, 'Plain', 5, 22),
          -- Watches (Sub 23)
          ('Digital Watch', 45.00, '/wat1.jpg', 4, 'Sports mode', 5, 23), ('Smartwatch Pro', 250.00, '/wat2.jpg', 5, 'Touchscreen', 5, 23), ('Classic Analog', 120.00, '/wat3.jpg', 5, 'Leather strap', 5, 23), ('Gold Watch', 400.00, '/wat4.jpg', 5, 'Luxury', 5, 23), ('Dress Watch', 150.00, '/wat5.jpg', 4, 'Slim', 5, 23), ('Divers Watch', 220.00, '/wat6.jpg', 5, 'Waterproof', 5, 23), ('Minimalist Watch', 80.00, '/wat7.jpg', 4, 'Black face', 5, 23), ('Pocket Watch', 65.00, '/wat8.jpg', 5, 'Vintage mechanical', 5, 23), ('Kids Watch', 25.00, '/wat9.jpg', 4, 'Durable', 5, 23), ('Luxury Chronograph', 950.00, '/wat10.jpg', 5, 'High end', 5, 23),
          -- Bracelets (Sub 24)
          ('Tennis Bracelet', 500.00, '/bra1.jpg', 5, 'Diamond', 5, 24), ('Charm Bracelet', 65.00, '/bra2.jpg', 5, 'Silver base', 5, 24), ('Leather Cuff', 30.00, '/bra3.jpg', 4, 'Handcrafted', 5, 24), ('Bangle Set', 40.00, '/bra4.jpg', 5, 'Gold plated', 5, 24), ('Beaded Wrap', 20.00, '/bra5.jpg', 4, 'Boho', 5, 24), ('Identity Bracelet', 55.00, '/bra6.jpg', 4, 'Engravable', 5, 24), ('Link Bracelet', 85.00, '/bra7.jpg', 5, 'Sterling', 5, 24), ('Friendship Bracelet', 15.00, '/bra8.jpg', 5, 'Woven', 5, 24), ('Anklet', 22.00, '/bra9.jpg', 4, 'Beach style', 5, 24), ('Magnetic Bracelet', 25.00, '/bra10.jpg', 4, 'Therapeutic', 5, 24),
          -- Earrings (Sub 25 - NEW)
          ('Gold Hoops', 45.00, '/ear1.jpg', 5, 'Large', 5, 25), ('Pearl Studs', 60.00, '/ear2.jpg', 5, 'Akoya', 5, 25), ('Drop Earrings', 35.00, '/ear3.jpg', 4, 'Crystal', 5, 25), ('Silver Studs', 20.00, '/ear4.jpg', 4, 'Small', 5, 25), ('Dangle Earrings', 55.00, '/ear5.jpg', 5, 'Emerald', 5, 25), ('Earcuffs', 18.00, '/ear6.jpg', 4, 'Gold plated', 5, 25), ('Climber Earrings', 30.00, '/ear7.jpg', 5, 'Stars', 5, 25), ('Tassel Earrings', 22.00, '/ear8.jpg', 4, 'Boho', 5, 25), ('Chandelier Earrings', 120.00, '/ear9.jpg', 5, 'Luxury', 5, 25), ('Ruby Studs', 150.00, '/ear10.jpg', 5, 'Red gem', 5, 25);
  `);

  return db;
}