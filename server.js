const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 3030);
const ROOT = __dirname;
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'ordenes-trabajo.sqlite');

fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(DB_FILE);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS work_orders (
    ot TEXT PRIMARY KEY,
    payload TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_work_orders_updated ON work_orders(updated_at DESC);
`);

function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(type.startsWith('application/json') ? JSON.stringify(body) : body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.setEncoding('utf8');
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error('La solicitud supera el tamaño permitido.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try { resolve(JSON.parse(raw)); }
      catch { reject(new Error('El cuerpo debe ser JSON válido.')); }
    });
    req.on('error', reject);
  });
}

function nextOtNumber() {
  const year = new Date().getFullYear();
  const prefix = `OT-${year}-`;
  const existing = db.prepare('SELECT ot FROM work_orders WHERE ot LIKE ?').all(`${prefix}%`);
  const max = existing.reduce((n, row) => {
    const match = row.ot.match(new RegExp(`^OT-${year}-(\\d+)$`));
    return match ? Math.max(n, Number(match[1])) : n;
  }, 0);
  return `${prefix}${String(max + 1).padStart(4, '0')}`;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${HOST}:${PORT}`);
  if (req.method === 'GET' && url.pathname === '/api/orders/next-number') {
    return send(res, 200, { ot: nextOtNumber() });
  }

  if (req.method === 'GET' && url.pathname === '/api/orders') {
    const rows = db.prepare('SELECT payload, updated_at FROM work_orders ORDER BY updated_at DESC').all();
    return send(res, 200, rows.map(row => ({ ...JSON.parse(row.payload), updatedAt: row.updated_at })));
  }

  if (req.method === 'POST' && url.pathname === '/api/orders') {
    try {
      const order = await readBody(req);
      const updateExisting = Boolean(order?.updateExisting);
      if (order && typeof order === 'object') delete order.updateExisting;
      if (!order || typeof order !== 'object' || !String(order.ot || '').trim()) {
        return send(res, 400, { error: 'El número de OT es obligatorio.' });
      }
      if (!String(order.fecha || '').trim() || !String(order.equipo || '').trim()) {
        return send(res, 400, { error: 'La fecha y el código de equipo son obligatorios.' });
      }
      order.ot = updateExisting ? String(order.ot).trim() : nextOtNumber();
      if (updateExisting && !db.prepare('SELECT 1 FROM work_orders WHERE ot = ?').get(order.ot)) {
        return send(res, 404, { error: 'La orden que se intenta actualizar ya no existe.' });
      }
      const timestamp = new Date().toISOString();
      db.prepare(`INSERT INTO work_orders (ot, payload, updated_at) VALUES (?, ?, ?)
        ON CONFLICT(ot) DO UPDATE SET payload = excluded.payload, updated_at = excluded.updated_at`)
        .run(order.ot, JSON.stringify(order), timestamp);
      return send(res, 200, { ...order, updatedAt: timestamp });
    } catch (error) {
      return send(res, 400, { error: error.message || 'No se pudo guardar la orden.' });
    }
  }

  if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/ordenes-trabajo.html')) {
    const html = fs.readFileSync(path.join(ROOT, 'ordenes-trabajo.html'));
    return send(res, 200, html, 'text/html; charset=utf-8');
  }

  return send(res, 404, { error: 'No encontrado.' });
});

server.listen(PORT, HOST, () => {
  console.log(`Órdenes de trabajo disponible en http://${HOST}:${PORT}`);
  console.log(`Base de datos: ${DB_FILE}`);
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
