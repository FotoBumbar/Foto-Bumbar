# Foto Bumbar — Drive sync

This is a separate photography website. It does not modify the private/shared **anciidaca** project.

## Google Drive folders
- Portfolio: https://drive.google.com/drive/folders/1XyiVjcFPC5jxC0ImQ3ixEzVUuH0ODtLs
- Street: https://drive.google.com/drive/folders/1pvPjWUOMqTVIDB0BsVZDpLg_thPZ6VJr

The public site reads images from these folders through the Google Apps Script web app in `apps-script/Code.gs`. It refreshes the feed every five minutes. Files in subfolders are grouped by their subfolder name (up to two levels deep).

## One-time Google Apps Script setup
Google Drive's ChatGPT connector is unavailable in this workspace, so the site uses a small Apps Script endpoint that runs under your Google account.

1. Open https://script.google.com/home/start and create a new project named **Foto Bumbar Drive**.
2. Copy all code from `apps-script/Code.gs` into the editor, replacing the starter code.
3. In **Project Settings → Script Properties**, add:
   - Property: `FOTO_BUMBAR_ADMIN_TOKEN`
   - Value: create a long random password (do not share it publicly).
4. Click **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and **Who has access: Anyone**. Authorize the requested Drive access and deploy.
6. Copy the web app URL (ends in `/exec`).
7. In Vercel → project **foto-bumbar** → Settings → Environment Variables, add `VITE_DRIVE_FEED_URL` with that URL for Production, Preview and Development, then redeploy.

The web app exposes only image metadata and thumbnails from the two folders already intended to be public. Do not put the admin token in Vercel or in the website source.

## Admin panel
The lock icon in the site footer opens the featured-photo editor. Enter the Script Property token to select up to 24 images for the homepage. The token is sent only when saving and is not embedded in the public website. Featured selections are stored in Apps Script Properties.

## Notes
- Set the two Drive folders and their images to **Anyone with the link — Viewer** if visitors should be able to see the images.
- The public feed is cached for five minutes; additions/removals appear after cache refresh.
- To add albums, create subfolders inside Portfolio (e.g. Portreti, Rođendani, Krštenja, Venčanja, Mature, Foto-sesije). Their names become album categories.
