export const ROOTS = {
  street: '1pvPjWUOMqTVIDB0BsVZDpLg_thPZ6VJr',
  portfolio: '1XyiVjcFPC5jxC0ImQ3ixEzVUuH0ODtLs',
};

const IMAGE_EXT = /\.(jpe?g|png|webp|heic|heif|gif|avif|tiff?)$/i;
const ENTRY_RE = /<div class="flip-entry" id="entry-([\w-]+)"[\s\S]*?<a href="([^"]+)"[\s\S]*?<div class="flip-entry-title">([^<]*)<\/div>/g;
const MAX_DEPTH = 2;

function decodeHtml(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

async function listFolder(folderId) {
  const response = await fetch(`https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}`, {
    headers: { 'User-Agent': 'Mozilla/5.0 (FotoBumbar gallery)', 'Accept-Language': 'en' },
  });
  if (!response.ok) throw new Error(`Drive folder ${folderId} nije javno dostupan (${response.status}).`);
  const html = await response.text();
  const entries = [];
  for (const match of html.matchAll(ENTRY_RE)) {
    const [, id, href, rawName] = match;
    entries.push({ id, name: decodeHtml(rawName.trim()), isFolder: href.includes('/folders/') });
  }
  return entries;
}

async function walk(folderId, album, depth, out) {
  const entries = await listFolder(folderId);
  const subfolders = [];
  for (const entry of entries) {
    if (entry.isFolder) {
      subfolders.push(entry);
      continue;
    }
    if (!IMAGE_EXT.test(entry.name)) continue;
    out.push({
      id: entry.id,
      name: entry.name.replace(IMAGE_EXT, ''),
      album,
      category: album,
      thumb: `https://lh3.googleusercontent.com/d/${entry.id}=w900`,
      url: `https://lh3.googleusercontent.com/d/${entry.id}=w2400`,
      driveUrl: `https://drive.google.com/file/d/${entry.id}/view`,
    });
  }
  if (depth >= MAX_DEPTH) return;
  await Promise.all(subfolders.map((folder) => walk(folder.id, folder.name, depth + 1, out)));
}

export async function readPublicDrive() {
  const street = [];
  const portfolio = [];
  await Promise.all([
    walk(ROOTS.street, 'Street', 0, street),
    walk(ROOTS.portfolio, 'Portfolio', 0, portfolio),
  ]);
  return { street, portfolio };
}

export function albumsOf(list, rootLabel) {
  return Array.from(new Set(list.map((photo) => photo.album).filter((name) => name && name !== rootLabel))).sort();
}
