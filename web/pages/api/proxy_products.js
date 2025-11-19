export default async function handler(req, res) {
  const api = process.env.BACKEND_URL || 'http://localhost:4000';
  const q = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  const r = await fetch(`${api}/api/products${q}`);
  const json = await r.json();
  res.status(200).json(json);
}
