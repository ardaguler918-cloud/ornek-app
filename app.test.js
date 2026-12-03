const test = require('node:test');
const assert = require('node:assert');
const app = require('./app');

test('Ana sayfa dogru mesaji donduruyor', async () => {
  const server = app.listen(0);
  const port = server.address().port;
  const res = await fetch(`http://localhost:${port}/`);
  const body = await res.json();
  server.close();

  assert.strictEqual(res.status, 200);
  assert.strictEqual(body.mesaj, 'Merhaba Dunya!');
});

test('Metrik adresi calisiyor', async () => {
  const server = app.listen(0);
  const port = server.address().port;
  const res = await fetch(`http://localhost:${port}/metrics`);
  const text = await res.text();
  server.close();

  assert.strictEqual(res.status, 200);
  assert.ok(text.includes('http_istek_toplam'));
});