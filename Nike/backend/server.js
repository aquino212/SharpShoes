const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const { exec } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

const dbPath = path.join(__dirname, 'data', 'database.sqlite');
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
  if (err) console.error('Erro ao abrir DB:', err.message);
});

app.use(express.json());

// Rota principal: Quando acessar http://localhost:3000, abre o index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'html', 'index.html'));
});

// Servir arquivos estáticos (CSS, JS do frontend)
app.use(express.static(path.join(__dirname, '..', 'html'), { index: false }));
// Servir imagens separadamente se estiverem fora da pasta html
app.use('/images', express.static(path.join(__dirname, '..', 'images')));

// API: listar produtos
app.get('/api/products', (req, res) => {
  const sql = `SELECT p.id, p.name, p.description, p.price, p.image, p.stock, c.name AS category
               FROM products p LEFT JOIN categories c ON p.category_id = c.id`;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/api/products/:id', (req, res) => {
  const sql = `SELECT p.id, p.name, p.description, p.price, p.image, p.stock, c.name AS category
               FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = ?`;
  db.get(sql, [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Produto não encontrado' });
    res.json(row);
  });
});

app.get('/api/categories', (req, res) => {
  db.all('SELECT id, name FROM categories', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log('Acesse http://localhost:' + PORT);

  // Comando para abrir o navegador automaticamente
  const url = `http://localhost:${PORT}`;
  const start = 
    process.platform === 'darwin' ? 'open' : 
    process.platform === 'win32' ? 'start' : 
    'xdg-open';
  
  exec(`${start} ${url}`);
});
