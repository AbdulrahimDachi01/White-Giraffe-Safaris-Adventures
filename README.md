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
