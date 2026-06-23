const target = 'https://api.sandbox.webull.hk';

Deno.serve(async (req) => {
  const url = new URL(req.url);

  if (url.pathname === '/') {
    return new Response(JSON.stringify({ status: 'ok' }), {
      headers: { 'content-type': 'application/json' }
    });
  }

  const targetUrl = target + url.pathname + url.search;

  // 只保留Webull需要的header，去掉代理附加的header
  const allowedHeaders = ['x-app-key', 'x-timestamp', 'x-signature-version',
    'x-signature-algorithm', 'x-signature-nonce', 'x-signature', 'x-version',
    'content-type', 'user-agent', 'accept'];

  const headers = new Headers();
  for (const h of allowedHeaders) {
    const val = req.headers.get(h);
    if (val) headers.set(h, val);
  }
  headers.set('host', 'api.sandbox.webull.hk');

  try {
    const resp = await fetch(targetUrl, {
      method: req.method,
      headers: headers,
      body: req.body,
    });
    return new Response(resp.body, {
      status: resp.status,
      headers: resp.headers,
    });
  } catch (err) {
    return new Response(JSON.stringify({error: err.message}), {
      status: 502,
      headers: {'content-type': 'application/json'}
    });
  }
});
