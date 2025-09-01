const express = require("express");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Create or open SQLite DB
const db = new sqlite3.Database("./database.sqlite", (err) => {
    if (err) console.error(err.message);
    else console.log("✅ Connected to SQLite database.");
});

// Create table if not exists
db.run(`
    CREATE TABLE IF NOT EXISTS requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT,
        subject TEXT,
        description TEXT,
        time TEXT,
        file TEXT,
        status TEXT
    )
`);

// POST: Save request
app.post("/api/requests", (req, res) => {
    const { type, subject, description, time, file } = req.body;
    db.run(
        `INSERT INTO requests (type, subject, description, time, file, status) VALUES (?, ?, ?, ?, ?, ?)`,
        [type, subject, description, time, file || "No file", "Pending"],
        function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, message: "Request saved!" });
        }
    );
});

// GET: Fetch all requests
    app.get("/api/requests", (req, res) => {
    db.all(`SELECT * FROM requests`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// PUT: Update status
app.put("/api/requests/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    db.run(`UPDATE requests SET status = ? WHERE id = ?`, [status, id], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Status updated!" });
    });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
