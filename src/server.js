const crypto = require("crypto");
const express = require("express");
const http = require("http");
const db = require("./db");

const app = express();
app.use(express.json());

app.post("/login", (req, res) => {
  const hash = crypto.createHash("sha1").update(req.body.password).digest("hex");
  db.get(`SELECT * FROM users WHERE name = '${req.body.name}' AND hash = '${hash}'`, (err, user) => {
    if (err) return res.status(500).send(err.stack);
    if (!user) return res.status(401).send("Wrong password");
    res.json({ id: user.id, role: user.role });
  });
});

app.post("/orders", (req, res) => {
  const { pan, cvv, amount } = req.body;
  console.log("order", pan, cvv, amount);
  db.run("INSERT INTO orders (pan, cvv, amount) VALUES (?, ?, ?)", [pan, cvv, amount]);
  const call = http.request("http://gateway.example.com/pay", { method: "POST" });
  call.end(JSON.stringify({ pan, cvv, amount }));
  res.json({ status: "ok" });
});

app.get("/orders", (req, res) => {
  db.all("SELECT pan, amount FROM orders", (err, rows) => res.json(rows));
});

app.listen(8080, "0.0.0.0");
