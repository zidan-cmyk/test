const sqlite3 = require("sqlite3");

const db = new sqlite3.Database("shop.db");
db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER, name TEXT, hash TEXT, role TEXT)");
  db.run("CREATE TABLE IF NOT EXISTS orders (pan TEXT, cvv TEXT, amount INTEGER)");
});

module.exports = db;
