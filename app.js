const express = require('express');
const client = require('prom-client');

const app = express();

// Hazir metrikler: CPU, bellek kullanimi vb.
client.collectDefaultMetrics();

// Kac istek geldigini sayan sayac
const istekSayaci = new client.Counter({
  name: 'http_istek_toplam',
  help: 'Toplam HTTP istek sayisi',
  labelNames: ['method', 'yol', 'durum'],
});

// Isteklerin ne kadar surdugunu olcen olcer
const istekSuresi = new client.Histogram({
  name: 'http_istek_suresi_saniye',
  help: 'HTTP isteklerinin suresi (saniye)',
  labelNames: ['method', 'yol', 'durum'],
});

// Her istekte calisir: sayaci artirir, sureyi kaydeder
app.use((req, res, next) => {
  const bitir = istekSuresi.startTimer();
  res.on('finish', () => {
    const etiket = { method: req.method, yol: req.path, durum: res.statusCode };
    istekSayaci.inc(etiket);
    bitir(etiket);
  });
  next();
});

app.get('/', (req, res) => res.json({ mesaj: 'Merhaba Dunya!' }));
app.get('/saglik', (req, res) => res.json({ durum: 'ok' }));

// Demo: bilerek hata uretir
app.get('/hata', (req, res) => res.status(500).json({ hata: 'Bilerek olusturulan hata' }));

// Demo: uygulamayi cokertir
app.get('/cokert', (req, res) => {
  res.json({ mesaj: 'Uygulama 1 saniye icinde kapanacak' });
  setTimeout(() => process.exit(1), 1000);
});

// Prometheus'un okudugu adres
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

module.exports = app;