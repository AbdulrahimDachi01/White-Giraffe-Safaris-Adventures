# White Giraffe (React + Vite)

Run locally:

    npm install
    npm run dev

Build:

    npm run build

Deploy on Vercel:
1. Push this folder to a GitHub repository.
2. In Vercel, choose "Add New Project" and import the repository.
3. Framework Preset: Vite. Build Command: `npm run build`. Output Directory: `dist`.
4. Deploy. `vercel.json` rewrites all routes to index.html, so /destinations, /safaris and the rest work on refresh.

## Offline support

The site is a static Vite app. `public/service-worker.js` and `public/offline.html` are copied to the deployed site root. The worker caches the app shell, the built JavaScript and CSS listed in `vite-manifest.json`, the logo, icons, and Google Fonts. Public page navigations and static assets are cached; `/api/` requests, non-GET requests, and navigations with query strings are never stored. Offline form submissions are not queued or replayed.

The cache name in `public/service-worker.js` is versioned. Increment its suffix when deploying a change that should retire the previous offline cache; activation removes only older `wg-pwa-*` caches. Service workers require HTTPS in production; `localhost` is also supported.

Vercel is configured in `vercel.json` with SPA route rewrites and `Service-Worker-Allowed: /`. For Apache, publish the contents of `dist/` and use equivalent rules:

```apache
<IfModule mod_headers.c>
  <FilesMatch "^service-worker\.js$">
    Header set Cache-Control "no-cache"
    Header set Service-Worker-Allowed "/"
  </FilesMatch>
</IfModule>

RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

For Nginx, serve `/service-worker.js` as JavaScript with `Cache-Control: no-cache` and `Service-Worker-Allowed: /`, then use `try_files $uri $uri/ /index.html` for SPA routes. Keep actual files such as `offline.html` and `service-worker.js` accessible rather than rewriting those file requests to the app shell.

This app uses root-relative URLs. GitHub Pages deployments therefore need a site rooted at the domain (for example, a user site or custom domain); a repository subpath requires a separate Vite base-path migration.

## Booking emails (Gmail, no custom domain needed)

Booking receipts are sent from the company Gmail account by `api/booking.js`.

1. In the Google account whitegirraffesafaris@gmail.com, turn on 2-Step Verification.
2. Go to Google Account, Security, App passwords. Create one (name it "White Giraffe website") and copy the 16-character password.
3. In Vercel, Project Settings, Environment Variables, add:
   - `GMAIL_USER` = whitegirraffesafaris@gmail.com
   - `GMAIL_APP_PASSWORD` = the 16-character App Password
   - `BOOKING_OWNER_EMAIL` (optional) = where copies go, defaults to GMAIL_USER
4. Redeploy the project.

Later, if you register a domain (for example whitegirraffesafaris.com) and use a hosted mailbox, only the sender address needs to change.
