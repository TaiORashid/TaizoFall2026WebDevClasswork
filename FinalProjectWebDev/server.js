const express = require('express');
const session = require('express-session');
const mysql = require('mysql2');
const app = express();

// Same webdev_class database as the Oct 20 / Oct 27 assignments
const conn = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: process.env.ROOTPASS,
    database: 'webdev_class'
});

conn.query('SELECT 1', err => console.log(err ? 'Database error: ' + err.message : 'Connected to MySQL'));

app.use(express.json());
// No maxAge, so the login lasts until the browser is closed
app.use(session({ secret: 'watch-secret', resave: false, saveUninitialized: false }));

// Blocks create/update/delete when nobody is logged in
function requireLogin(req, res, next) {
    if (!req.session.user) return res.status(401).json({ error: 'You must be logged in' });
    next();
}

// Runs a query and sends back the result, or the error
function run(res, sql, params) {
    conn.query(sql, params, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(result);
    });
}

app.post('/api/login', (req, res) => {
    const sql = 'SELECT id, name FROM users WHERE username = ? AND password = ?';
    conn.query(sql, [req.body.username, req.body.password], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        if (rows.length === 0) return res.status(401).json({ error: 'Wrong username or password' });
        req.session.user = rows[0];
        res.json(rows[0]);
    });
});

// Saves the new user, then logs them in
app.post('/api/register', (req, res) => {
    const sql = 'INSERT INTO users (name, username, password) VALUES (?, ?, ?)';
    conn.query(sql, [req.body.name, req.body.username, req.body.password], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        req.session.user = { id: result.insertId, name: req.body.name };
        res.json(req.session.user);
    });
});

app.post('/api/logout', (req, res) => {
    req.session.destroy(() => res.json({ ok: true }));
});

// The logged in user, or null
app.get('/api/me', (req, res) => {
    res.json(req.session.user || null);
});

app.get('/api/watches', (req, res) => {
    run(res, 'SELECT * FROM watches');
});

app.get('/api/my-watches', requireLogin, (req, res) => {
    run(res, 'SELECT w.*, p.id, p.purchase_price FROM portfolio p JOIN watches w ON p.watch_id = w.id WHERE p.user_id = ?',
        [req.session.user.id]);
});

app.post('/api/my-watches', requireLogin, (req, res) => {
    run(res, 'INSERT INTO portfolio (user_id, watch_id, purchase_price) VALUES (?, ?, ?)',
        [req.session.user.id, req.body.watch_id, req.body.purchase_price]);
});

app.put('/api/my-watches/:id', requireLogin, (req, res) => {
    run(res, 'UPDATE portfolio SET purchase_price = ? WHERE id = ? AND user_id = ?',
        [req.body.purchase_price, req.params.id, req.session.user.id]);
});

app.delete('/api/my-watches/:id', requireLogin, (req, res) => {
    run(res, 'DELETE FROM portfolio WHERE id = ? AND user_id = ?', [req.params.id, req.session.user.id]);
});

app.listen(3000, () => console.log('API running on port 3000'));
