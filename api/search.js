// Vercel function: keeps the WAQI token on the server.
// Set WAQI_TOKEN in Vercel > Project > Settings > Environment Variables.
module.exports = async (req, res) => {
  const keyword = String((req.query && req.query.keyword) || '').trim().slice(0, 80);
  if (!keyword) return res.status(400).json({ status: 'error', data: 'Missing keyword' });
  const token = process.env.WAQI_TOKEN;
  if (!token) return res.status(503).json({ status: 'error', data: 'WAQI_TOKEN is not set' });
  try {
    const r = await fetch(`https://api.waqi.info/search/?token=${token}&keyword=${encodeURIComponent(keyword)}`);
    const data = await r.json();
    if (data.status === 'ok') res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1800');
    return res.status(r.ok ? 200 : 502).json(data);
  } catch (e) {
    return res.status(502).json({ status: 'error', data: 'Could not reach WAQI' });
  }
};
