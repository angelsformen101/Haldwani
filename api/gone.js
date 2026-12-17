/**
 * Vercel Serverless Function: HTTP 410 Gone for retired /locations/* URLs.
 */
module.exports = (req, res) => {
  res.statusCode = 410;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.end(
    '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex,nofollow">' +
    '<title>410 Gone | CityHaldwani</title>' +
    '<style>body{margin:0;background:#0e0f14;color:#f5f5f5;font-family:system-ui,-apple-system,sans-serif;display:grid;place-items:center;min-height:100vh;padding:24px;text-align:center}main{max-width:460px}h1{font-size:2.5rem;color:#e91e63;margin:0 0 8px}p{color:#a1a1aa;line-height:1.6}a{display:inline-block;margin-top:16px;padding:12px 24px;background:#e91e63;color:#fff;text-decoration:none;border-radius:8px;font-weight:600}</style>' +
    '</head><body><main><h1>410 Gone</h1><p>This legacy location URL has been permanently removed. Explore our updated city guides from the main directory.</p>' +
    '<a href="/">Visit CityHaldwani Home</a></main></body></html>'
  );
};
