const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/marketagro'
});

/* ROTAS PRINCIPAIS */

/* Listar lojas */
app.get('/api/stores', async (req, res) => {
  const { city } = req.query;
  try {
    const q = city ? 'SELECT * FROM stores WHERE city = $1' : 'SELECT * FROM stores';
    const params = city ? [city] : [];
    const { rows } = await pool.query(q, params);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* Listar produtos (filtro por cidade, categoria, busca) */
app.get('/api/products', async (req, res) => {
  const { city, category, q } = req.query;
  try {
    let base = `SELECT p.*, s.city, s.name as store_name FROM products p JOIN stores s ON p.store_id = s.id`;
    const clauses = [];
    const params = [];
    if (city) { params.push(city); clauses.push(`s.city = $${params.length}`); }
    if (category) { params.push(category); clauses.push(`p.category = $${params.length}`); }
    if (q) { params.push(`%${q}%`); clauses.push(`(p.name ILIKE $${params.length} OR p.description ILIKE $${params.length})`); }
    const where = clauses.length ? ' WHERE ' + clauses.join(' AND ') : '';
    const { rows } = await pool.query(base + where + ' LIMIT 200', params);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* Obter produto por id */
app.get('/api/products/:id', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT p.*, s.name as store_name, s.city, s.phone FROM products p JOIN stores s ON p.store_id = s.id WHERE p.id = $1', [req.params.id]);
    res.json(rows[0] || null);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* Criar pedido (MVP: pagamento simulado) */
app.post('/api/orders', async (req, res) => {
  const client = await pool.connect();
  try {
    const { user_name, user_phone, user_address, items } = req.body;
    await client.query('BEGIN');
    const result = await client.query(
      'INSERT INTO orders (user_name, user_phone, user_address, total) VALUES ($1,$2,$3,$4) RETURNING id',
      [user_name, user_phone, user_address, 0]
    );
    const orderId = result.rows[0].id;
    let total = 0;
    for (const it of items) {
      const product = (await client.query('SELECT price FROM products WHERE id = $1', [it.product_id])).rows[0];
      const unit = product.price;
      const subtotal = unit * it.qty;
      total += subtotal;
      await client.query('INSERT INTO order_items (order_id, product_id, store_id, qty, unit_price) VALUES ($1,$2,$3,$4,$5)', [orderId, it.product_id, it.store_id, it.qty, unit]);
    }
    await client.query('UPDATE orders SET total = $1 WHERE id = $2', [total, orderId]);
    await client.query('COMMIT');
    res.json({ ok: true, orderId });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally { client.release(); }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
