# Foto Bumbar — kompletno povezivanje Google Drive galerija

Ovo je zaseban fotografski sajt **Foto Bumbar**. Ne menja i ne dodiruje projekat `anciidaca` / „Knjiga bez tačke“.

## Tvoja dva javna foldera

- **Portfolio:** https://drive.google.com/drive/folders/1XyiVjcFPC5jxC0ImQ3ixEzVUuH0ODtLs
- **Street:** https://drive.google.com/drive/folders/1pvPjWUOMqTVIDB0BsVZDpLg_thPZ6VJr

Sajt će čitati fotografije iz oba foldera. Podfolderi se prikazuju kao albumi/kategorije. Osvežavanje javnog feed-a je podešeno na pet minuta.

## Korak 1 — dozvoli javni pregled fotografija

U Google Drive-u otvori svaki od dva foldera:
1. Klikni **Share / Deli**.
2. U delu **General access / Opšti pristup** izaberi **Anyone with the link / Svako ko ima link**.
3. Dozvola treba da bude **Viewer / Pregledač**.
4. Sačuvaj.

Proveri da i fotografije unutar podfoldera mogu javno da se pregledaju. Nemoj u ove foldere stavljati privatne fotografije koje ne želiš javno na sajtu.

## Korak 2 — napravi Google Apps Script

1. Otvori https://script.google.com/home/start i prijavi se na Google nalog koji ima pristup folderima.
2. Napravi projekat pod nazivom **Foto Bumbar Drive**.
3. U editoru otvori `Code.gs`, obriši početni primer i nalepi ceo kod iz odeljka **Kompletan kod** ispod.
4. Sačuvaj projekat.

## Korak 3 — podesi administratorsku lozinku

1. U Apps Script projektu otvori **Project Settings** (ikona zupčanika).
2. Nađi **Script Properties** i klikni **Add script property**.
3. Dodaj:
   - **Property:** `FOTO_BUMBAR_ADMIN_TOKEN`
   - **Value:** dugu, jedinstvenu lozinku koju sam izabereš.
4. Sačuvaj. Ne šalji ovu lozinku javno i ne stavljaj je u GitHub ili Vercel.

Ovaj token služi za autorizaciju izmene liste istaknutih fotografija.

## Korak 4 — objavi kao Web App

1. Klikni **Deploy → New deployment**.
2. Izaberi tip **Web app**.
3. **Execute as:** Me.
4. **Who has access:** Anyone.
5. Klikni **Deploy** i odobri Google dozvole za pristup Drive-u.
6. Kopiraj Web app URL koji se završava sa `/exec`.

Web aplikacija mora biti dostupna javno da bi Vercel serverless funkcije mogle da učitaju galerije. Javni GET prikazuje samo nazive i linkove ka slikama iz ova dva foldera. POST za uređivanje istaknutih fotografija zahteva administratorski token. Browser ne poziva Apps Script direktno: Vercel API posreduje u oba zahteva.

## Korak 5 — poveži feed sa Vercel sajtom

Kada Vercel projekat `foto-bumbar` bude napravljen:
1. Otvori **Vercel → foto-bumbar → Settings → Environment Variables**.
2. Dodaj promenljivu:
   - **Name:** `VITE_DRIVE_FEED_URL`
   - **Value:** Web app URL iz Koraka 4.
3. Uključi Production, Preview i Development okruženja.
4. Sačuvaj i pokreni novi deployment.

Nemoj praviti promenljivu za administratorski token u frontend promenljivama koje počinju sa `VITE_` — takve vrednosti postaju javne u browseru.

## Vercel projekat — važno

Repozitorijum je već napravljen: https://github.com/FotoBumbar/Foto-Bumbar. Ako Vercel automatsko kreiranje projekta ne uspe zbog dozvole, u Vercel dashboard-u izaberi **Add New → Project**, uvezi `FotoBumbar/Foto-Bumbar`, postavi Framework Preset na **Vite**, Build Command na `npm run build`, Output Directory na `dist`, pa Deploy. Ovo pravi zaseban projekat `foto-bumbar`; ne biraj `anciidaca`.

## Albumi i automatsko osvežavanje

- Fotografije direktno u `street` folderu ulaze u Street galeriju.
- Fotografije direktno u `portfolio` folderu ulaze u Portfolio galeriju.
- Podfolderi unutar njih postaju kategorije/albumi po nazivu foldera.
- Podržano je do dva nivoa podfoldera.
- Feed se kešira pet minuta. Nove fotografije i izmene zato mogu postati vidljive sa najviše nekoliko minuta zakašnjenja.
- Redosled fotografija se određuje prema datumu poslednje izmene fajla u Drive-u.

**Napomena:** ovo je automatsko čitanje sadržaja iz Drive-a, a ne automatsko premeštanje ili brisanje originalnih fajlova. Nemoj premeštati fotografije ako želiš da sačuvaš postojeću strukturu albuma.

## Kompletan kod — kopiraj sve u Apps Script `Code.gs`

```javascript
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
```

## Provera nakon povezivanja

Otvori Web app URL u browseru. Ako je sve podešeno, treba da dobiješ JSON odgovor sa poljima `street`, `portfolio`, `featured`, `albums` i `updatedAt`. Ako dobiješ grešku dozvola, proveri da li si odobrio Drive pristup i da li folderi pripadaju nalogu kojim si objavio skriptu.

## Važno pre javnog lansiranja

Google Drive folderi su javni izvori fotografija. Objavi samo fotografije za koje imaš pravo javnog prikazivanja i saglasnost osoba kada je potrebna. Pre objave sajta treba testirati učitavanje slika, mobilni prikaz i administratorsko čuvanje izbora.
