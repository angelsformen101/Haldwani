/**
 * CityHaldwani - Lightweight HTTP 410 Gone Handler for retired /locations/* URLs
 */
module.exports = function handler(req, res) {
    res.statusCode = 410;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('Cache-Control', 'public, max-age=86400');

    res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>410 Gone | CityHaldwani</title>
  <link rel="icon" href="/favicon.webp" type="image/webp">
  <style>
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #0a0d14; color: #f8fafc; min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 24px; }
    .box { max-width: 500px; background: #141925; border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 36px 28px; }
    h1 { font-size: 2.2rem; color: #e91e63; margin: 0 0 8px; }
    h2 { font-size: 1.25rem; margin: 0 0 12px; font-weight: 600; }
    p { color: #94a3b8; font-size: 0.95rem; line-height: 1.6; margin: 0 0 24px; }
    a.btn { display: inline-block; background: #e91e63; color: #fff; text-decoration: none; padding: 12px 24px; border-radius: 999px; font-weight: 600; }
  </style>
</head>
<body>
  <main class="box">
    <h1>410 Gone</h1>
    <h2>This Location URL Has Been Retired</h2>
    <p>Old <code>/locations/</code> URLs have been permanently retired. Browse Haldwani directly on our homepage or explore our updated regional guides.</p>
    <a class="btn" href="/">Go to CityHaldwani Homepage</a>
  </main>
</body>
</html>`);
};
