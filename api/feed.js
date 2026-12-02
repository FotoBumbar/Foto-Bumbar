import { readPublicDrive, albumsOf } from './_drive.js';

async function readAppsScript(endpoint) {
  const upstream = await fetch(endpoint, { redirect: 'follow', headers: { Accept: 'application/json' } });
  const raw = await upstream.text();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error('Google Apps Script nije vratio JSON. Proveri da li je Web App objavljen kao Anyone.');
  }
  if (!upstream.ok || data.error) throw new Error(data.message || 'Google Apps Script feed nije dostupan.');
  return data;
}

function normalize(photo, kind) {
  const id = photo.id;
  return {
    id,
    name: photo.name || '',
    album: photo.album || photo.category || (kind === 'street' ? 'Street' : 'Portfolio'),
    kind,
    thumb: `https://lh3.googleusercontent.com/d/${id}=w900`,
    url: `https://lh3.googleusercontent.com/d/${id}=w2400`,
    fallbackThumb: photo.thumb || `https://drive.google.com/thumbnail?id=${id}&sz=w900`,
    driveUrl: photo.driveUrl || `https://drive.google.com/file/d/${id}/view`,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: true, message: 'Method not allowed' });
  }

  const endpoint = process.env.DRIVE_FEED_URL || process.env.VITE_DRIVE_FEED_URL;
  let source = 'drive';
  let data = null;
  let featured = [];

  if (endpoint) {
    try {
      data = await readAppsScript(endpoint);
      featured = Array.isArray(data.featured) ? data.featured : [];
      source = 'apps-script';
    } catch (error) {
      console.error('[feed] Apps Script failed, falling back to public Drive:', error.message);
      data = null;
    }
  }

  try {
    if (!data) data = await readPublicDrive();
    const street = (data.street || []).map((p) => normalize(p, 'street'));
    const portfolio = (data.portfolio || []).map((p) => normalize(p, 'portfolio'));
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({
      updatedAt: new Date().toISOString(),
      source,
      adminEnabled: Boolean(endpoint),
      street,
      portfolio,
      featured,
      albums: {
        street: albumsOf(street, 'Street'),
        portfolio: albumsOf(portfolio, 'Portfolio'),
      },
    });
  } catch (error) {
    return res.status(502).json({ error: true, message: error.message || 'Greška pri čitanju Drive galerija.' });
  }
}
