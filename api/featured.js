export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  const endpoint = process.env.DRIVE_FEED_URL || process.env.VITE_DRIVE_FEED_URL;
  if (!endpoint) return res.status(503).json({ ok: false, error: 'Drive feed još nije konfigurisan.' });
  const { token, ids } = req.body || {};
  if (typeof token !== 'string' || token.length < 16 || !Array.isArray(ids) || ids.length > 24 || ids.some(id => typeof id !== 'string' || id.length > 200)) {
    return res.status(400).json({ ok: false, error: 'Neispravni podaci za čuvanje izbora.' });
  }
  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8', Accept: 'application/json' },
      body: JSON.stringify({ action: 'featured', token, ids })
    });
    const raw = await upstream.text();
    let data;
    try { data = JSON.parse(raw); }
    catch { throw new Error('Google Apps Script nije vratio JSON odgovor.'); }
    if (!upstream.ok || !data.ok) return res.status(401).json({ ok: false, error: data.error || 'Izbor nije sačuvan.' });
    return res.status(200).json({ ok: true, featured: data.featured || [] });
  } catch (error) {
    return res.status(502).json({ ok: false, error: error.message || 'Greška pri čuvanju izbora.' });
  }
}
