const express = require('express');
const app = express();

app.get('/', (req, res) => res.json({ mesaj: 'Merhaba CI/CD!' }));
app.get('/saglik', (req, res) => res.json({ durum: 'ok' }));

module.exports = app;