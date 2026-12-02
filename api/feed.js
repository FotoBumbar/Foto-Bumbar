export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: true, message: 'Method not allowed' });
  }
  const endpoint = process.env.DRIVE_FEED_URL || process.env.VITE_DRIVE_FEED_URL;
  if (!endpoint) return res.status(503).json({ error: true, message: 'Drive feed još nije konfigurisan.' });
  try {
    const upstream = await fetch(endpoint, { redirect: 'follow', headers: { Accept: 'application/json' } });
    const raw = await upstream.text();
    let data;
    try { data = JSON.parse(raw); }
    catch { throw new Error('Google Apps Script nije vratio JSON. Proveri da li je Web App objavljen kao Anyone.'); }
    if (!upstream.ok || data.error) throw new Error(data.message || 'Google Drive feed nije dostupan.');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=60');
    return res.status(200).json(data);
  } catch (error) {
    return res.status(502).json({ error: true, message: error.message || 'Greška pri čitanju Drive galerija.' });
  }
}
