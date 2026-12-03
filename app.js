const express = require('express');
const app = express();

assert.strictEqual(body.mesaj, 'Merhaba CI/CD!');
app.get('/saglik', (req, res) => res.json({ durum: 'ok' }));

module.exports = app;