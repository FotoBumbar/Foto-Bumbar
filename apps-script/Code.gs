const ROOTS = {
  street: '1pvPjWUOMqTVIDB0BsVZDpLg_thPZ6VJr',
  portfolio: '1XyiVjcFPC5jxC0ImQ3ixEzVUuH0ODtLs'
};
const CACHE_SECONDS = 300;
const TOKEN_KEY = 'FOTO_BUMBAR_ADMIN_TOKEN';
const FEATURED_KEY = 'FOTO_BUMBAR_FEATURED_IDS';

function doGet() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('public-feed-v1');
  if (cached) return output_(JSON.parse(cached));
  try {
    const street = collectFolder_(ROOTS.street, 'Street');
    const portfolio = collectFolder_(ROOTS.portfolio, 'Portfolio');
    const allIds = new Set(street.concat(portfolio).map(x => x.id));
    const props = PropertiesService.getScriptProperties();
    const featured = JSON.parse(props.getProperty(FEATURED_KEY) || '[]').filter(id => allIds.has(id));
    const result = {
      updatedAt: new Date().toISOString(),
      street: street,
      portfolio: portfolio,
      featured: featured,
      albums: Array.from(new Set(portfolio.map(x => x.category).filter(Boolean))).sort()
    };
    cache.put('public-feed-v1', JSON.stringify(result), CACHE_SECONDS);
    return output_(result);
  } catch (err) {
    return output_({ error: true, message: String(err && err.message || err), street: [], portfolio: [], featured: [], albums: [] });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const expected = PropertiesService.getScriptProperties().getProperty(TOKEN_KEY);
    if (!expected || !body.token || body.token !== expected) {
      return output_({ ok: false, error: 'Neispravan administratorski token.' });
    }
    if (body.action !== 'featured' || !Array.isArray(body.ids)) {
      return output_({ ok: false, error: 'Nepoznata akcija.' });
    }
    const street = collectFolder_(ROOTS.street, 'Street');
    const portfolio = collectFolder_(ROOTS.portfolio, 'Portfolio');
    const allowed = new Set(street.concat(portfolio).map(x => x.id));
    const ids = body.ids.filter((id, index) => allowed.has(id) && body.ids.indexOf(id) === index).slice(0, 24);
    PropertiesService.getScriptProperties().setProperty(FEATURED_KEY, JSON.stringify(ids));
    CacheService.getScriptCache().remove('public-feed-v1');
    return output_({ ok: true, featured: ids });
  } catch (err) {
    return output_({ ok: false, error: String(err && err.message || err) });
  }
}

function collectFolder_(folderId, rootLabel) {
  const root = DriveApp.getFolderById(folderId);
  const result = [];
  walk_(root, rootLabel, result, 0);
  result.sort((a, b) => b.updated.localeCompare(a.updated));
  return result;
}

function walk_(folder, category, result, depth) {
  const files = folder.getFiles();
  while (files.hasNext()) {
    const file = files.next();
    if (!file.getMimeType().startsWith('image/')) continue;
    const id = file.getId();
    result.push({
      id: id,
      name: file.getName(),
      category: category,
      album: category,
      updated: file.getLastUpdated().toISOString(),
      thumb: 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w1200',
      url: 'https://drive.google.com/uc?export=view&id=' + encodeURIComponent(id),
      driveUrl: file.getUrl()
    });
  }
  if (depth >= 2) return;
  const folders = folder.getFolders();
  while (folders.hasNext()) {
    const child = folders.next();
    walk_(child, child.getName(), result, depth + 1);
  }
}

function output_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
