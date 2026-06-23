const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();
const PORT = process.env.PORT || 3000;

app.use('/openapi', createProxyMiddleware({
  target: 'https://api.sandbox.webull.hk',
  changeOrigin: true,
  on: { proxyReq: (proxyReq) => { proxyReq.setHeader('Host', 'api.sandbox.webull.hk'); } }
}));

app.get('/', (req, res) => res.json({ status: 'ok' }));
app.listen(PORT, () => console.log(`Proxy on ${PORT}`));
