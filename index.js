const target = 'https://api.sandbox.webull.hk';

Deno.serve(async (req) => {
  const url = new URL(req.url);

  if (url.pathname === '/') {
    return new Response(JSON.stringify({ status: 'ok' }), {
      headers: { 'content-type': 'application/json' }
    });
  }

  const targetUrl = target + url.pathname + url.search;
  const headers = new Headers(req.headers);
  headers.set('host', 'api.sandbox.webull.hk');

  const resp = await fetch(targetUrl, {
    method: req.method,
    headers: headers,
    body: req.body,
  });

  return new Response(resp.body, {
    status: resp.status,
    headers: resp.headers,
  });
});
