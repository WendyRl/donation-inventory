/*
 * @Author: WendyRl wendyrl20000131@gmail.com
 * @Date: 2025-09-18 16:07:29
 * @LastEditors: WendyRl wendyrl20000131@gmail.com
 * @LastEditTime: 2025-09-18 16:08:10
 * @FilePath: \donation-inventory\server\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import express from "express";
import cors from "cors";
import Database from "better-sqlite3";

const app = express();
app.use(cors());
app.use(express.json());

// 1) Connect and create table (persisted in donations.db file)
const db = new Database("donations.db");
db.pragma("journal_mode = WAL");
db.exec(`
CREATE TABLE IF NOT EXISTS donations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT NOT NULL,           -- money | food | clothing | other
  amount REAL,                  -- donation amount (used when type = money)
  quantity INTEGER,             -- quantity (used when type != money)
  date TEXT NOT NULL            -- ISO string date
);
`);

// 2) Prepare SQL statements
const listStmt   = db.prepare("SELECT * FROM donations ORDER BY id DESC");
const getStmt    = db.prepare("SELECT * FROM donations WHERE id = ?");
const insertStmt = db.prepare(`
  INSERT INTO donations (name, type, amount, quantity, date)
  VALUES (@name, @type, @amount, @quantity, @date)
`);
const updateStmt = db.prepare(`
  UPDATE donations
     SET name=@name, type=@type, amount=@amount, quantity=@quantity, date=@date
   WHERE id=@id
`);
const delStmt    = db.prepare("DELETE FROM donations WHERE id = ?");

// 3) REST API endpoints
app.get("/api/donations", (req, res) => {
  res.json(listStmt.all());
});

app.post("/api/donations", (req, res) => {
  const { name, type, amount, quantity, date } = req.body || {};
  if (!name || !type || !date) return res.status(400).json({ error: "name/type/date required" });

  // Rule: if type = money, use amount; otherwise use quantity
  const result = insertStmt.run({
    name, type,
    amount: type === "money" ? Number(amount ?? 0) : null,
    quantity: type !== "money" ? Number(quantity ?? 0) : null,
    date
  });
  res.status(201).json(getStmt.get(result.lastInsertRowid));
});

app.put("/api/donations/:id", (req, res) => {
  const id = Number(req.params.id);
  const row = getStmt.get(id);
  if (!row) return res.status(404).json({ error: "not found" });

  const { name = row.name, type = row.type, amount = row.amount, quantity = row.quantity, date = row.date } = req.body || {};
  updateStmt.run({
    id,
    name,
    type,
    amount: type === "money" ? Number(amount ?? 0) : null,
    quantity: type !== "money" ? Number(quantity ?? 0) : null,
    date
  });
  res.json(getStmt.get(id));
});

app.delete("/api/donations/:id", (req, res) => {
  delStmt.run(Number(req.params.id));
  res.status(204).send();
});

const PORT = 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
