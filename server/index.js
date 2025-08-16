const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize SQLite database
const dbPath = path.join(dataDir, 'spins.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(
    'CREATE TABLE IF NOT EXISTS spins (\n      id INTEGER PRIMARY KEY AUTOINCREMENT,\n      range_text TEXT NOT NULL,\n      number_value INTEGER NOT NULL,\n      metadata TEXT,\n      created_at TEXT NOT NULL\n    )'
  );
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.post('/api/spins', (req, res) => {
  const { range, number, metadata } = req.body || {};

  if (typeof range !== 'string' || typeof number !== 'number') {
    return res.status(400).json({ error: 'Invalid payload: expected { range: string, number: number }' });
  }

  const createdAt = new Date().toISOString();
  const metadataStr = metadata ? JSON.stringify(metadata) : null;

  const stmt = db.prepare('INSERT INTO spins (range_text, number_value, metadata, created_at) VALUES (?, ?, ?, ?)');
  stmt.run(range, number, metadataStr, createdAt, function (err) {
    if (err) {
      console.error('Failed to insert spin:', err);
      return res.status(500).json({ error: 'Failed to save spin' });
    }
    return res.status(201).json({ id: this.lastID, range, number, createdAt });
  });
});

app.get('/api/spins', (req, res) => {
  const limit = Number(req.query.limit) || 50;
  db.all('SELECT id, range_text AS range, number_value AS number, created_at AS createdAt FROM spins ORDER BY id DESC LIMIT ?', [limit], (err, rows) => {
    if (err) {
      console.error('Failed to list spins:', err);
      return res.status(500).json({ error: 'Failed to list spins' });
    }
    return res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});







