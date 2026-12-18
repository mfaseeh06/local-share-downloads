# Local Share downloads

[Visit the Local Share website](https://local-share-downloads.vercel.app/) for Windows installation and phone pairing instructions.

- [Download the Windows x64 installer](https://github.com/mfaseeh06/local-share-downloads/releases/latest/download/Local-Share-Windows-x64-setup.exe)
- [View the latest release](https://github.com/mfaseeh06/local-share-downloads/releases/latest)

## Website

The public website is a static Next.js app in `site/`. Run `npm ci` and `npm run dev` there for local development, or `npm run build` to export the site to `site/out`.

The Vercel project `local-share-downloads` builds `site/` automatically when changes are pushed to `main`. Its production environment sets `NEXT_PUBLIC_SITE_URL` to https://local-share-downloads.vercel.app/. Leave `NEXT_PUBLIC_BASE_PATH` unset for the Vercel domain. The legacy GitHub Pages entry at the repository root directs visitors to Vercel.
