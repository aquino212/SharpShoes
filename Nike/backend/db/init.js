const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dataDir = path.join(__dirname, '..', 'data');
const dbPath = path.join(dataDir, 'database.sqlite');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    image TEXT,
    category_id INTEGER,
    stock INTEGER DEFAULT 0,
    FOREIGN KEY(category_id) REFERENCES categories(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT
  )`);

  // Seed categories
  db.get("SELECT COUNT(*) AS cnt FROM categories", (err, row) => {
    if (!row || row.cnt === 0) {
      const stmt = db.prepare("INSERT INTO categories (name) VALUES (?)");
      ['Futebol', 'Sports', 'Street'].forEach(c => stmt.run(c));
      stmt.finalize();
    }

    // Seed products: Ajustado para usar as imagens e nomes premium do seu projeto
    db.get("SELECT COUNT(*) AS cnt FROM products", (err, row) => {
      if (!row || row.cnt === 0) {
        const stmt = db.prepare("INSERT INTO products (name,description,price,image,category_id,stock) VALUES (?,?,?,?,?,?)");
        
        // Usando as imagens que você já tem na pasta /images/
        stmt.run('Sharp Runner X', 'Design leve com amortecimento avançado e grafismos premium.', 599.00, '/images/sharp-runner-x.jpg', 3, 10);
        stmt.run('Urban Glide', 'Estilo minimalista e construção leve para caminhar com atitude.', 529.00, '/images/urban-glide.jpg', 3, 15);
        stmt.run('AirMotion Pro', 'Suspensão superior para corridas de alta performance e conforto.', 649.00, '/images/airmotion-pro.jpg', 2, 8);
        
        stmt.finalize(() => {
          console.log('Produtos premium semeados com sucesso.');
          db.close();
        });
      } else {
        db.close();
      }
    });
  });
});
