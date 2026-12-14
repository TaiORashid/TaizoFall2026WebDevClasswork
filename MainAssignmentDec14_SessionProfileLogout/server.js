const express = require('express');
const session = require('express-session');
const mysql = require('mysql2');
const app = express();

//database connections
const conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.ROOTPASS,
    database: 'webdev_class'
});

app.use(express.urlencoded({ extended: false }));
app.use(express.static(__dirname));

app.use(session({
    secret: 'webdev-class-secret',
    resave: false,
    saveUninitialized: false
}));

app.post('/register', (req, res) => {
    const sql = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
    conn.query(sql, [req.body.username, req.body.email, req.body.password], (err) => {
        if (err) return res.send(err.message);
        res.send('You have successfully registered. <a href="login.html">Go to login</a>');
    });
});

//Queries database for existing user and pass, login and give just the button option to go back. If no incorrect and go back to login page
app.post('/login', (req, res) => {
    const sql = 'SELECT * FROM users WHERE username = ? AND password = ?';
    conn.query(sql, [req.body.username, req.body.password], (err, rows) => {
        if (err) return res.send(err.message);
        if (rows.length > 0) {
            req.session.username = rows[0].username;
            res.send('You have logged in successfully. <a href="/profile">Go to your profile</a>');
        } else {
            res.send('The login credentials were incorrect. <a href="login.html">Back to login</a>');
        }
    });
});

//trying to go to profile page without login returns the no login page
app.get('/profile', (req, res) => {
    if (!req.session.username) {
        return res.send('You are not logged in. <a href="login.html">Go to login</a>');
    }
    res.send('<h1>Profile</h1><p>Username: ' + req.session.username + '</p><a href="/logout">Logout</a>');
});

//logout ends the session
app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.send('You have been logged out. <a href="login.html">Back to login</a>');
    });
});

app.listen(3000, () => console.log('Running at http://localhost:3000/login.html'));
