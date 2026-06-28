# Deploying Afterly to Vercel

Afterly's site is a **static React build** and the forms send email via **EmailJS (client-side)**, so there is **no server to keep running** — and therefore **no cold start / sleeping** like a Render web service. Vercel serves it from a global CDN, so it loads instantly every time.

## Step 1 — Import the repo
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. **Add New → Project** and import `rohitkhade8500/Afterly`.

## Step 2 — Configure the project
- **Root Directory:** set this to `client` (important — that's where the frontend lives).
- **Framework Preset:** Vite (auto-detected).
- **Build Command:** `npm run build` (default).
- **Output Directory:** `dist` (default).

(The included `client/vercel.json` already sets these and adds an SPA rewrite, so defaults will just work.)

## Step 3 — Add environment variables
Under **Settings → Environment Variables**, add the four EmailJS values (same as your local `client/.env`). They must exist at **build time** because Vite inlines them.

| Name | Value |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | `service_zkzw9fo` |
| `VITE_EMAILJS_PUBLIC_KEY` | your EmailJS public key |
| `VITE_EMAILJS_WAITLIST_TEMPLATE_ID` | `template_k04bpne` |
| `VITE_EMAILJS_CONTACT_TEMPLATE_ID` | `template_hkdhspt` |

## Step 4 — Deploy
Click **Deploy**. You'll get a `*.vercel.app` URL in ~1 minute.

## Step 5 — Connect afterly.in
1. In the Vercel project: **Settings → Domains → Add** `afterly.in` (and `www.afterly.in`).
2. Vercel shows the DNS records to set. At your domain registrar, add either:
   - the **A record** to Vercel's IP, or
   - a **CNAME** for `www` to `cname.vercel-dns.com`,
   following exactly what Vercel displays.
3. Wait for DNS to verify (minutes to a couple of hours). HTTPS is issued automatically.

## Notes
- **The `server/` folder is optional** and not used by the live site — EmailJS handles the forms. You can ignore it for the Vercel deploy. (If you ever want to persist signups server-side, deploy `server/` separately, e.g., as Vercel Serverless Functions or a small Render service.)
- Every push to `main` auto-deploys. Preview deployments are created for branches/PRs.
- After deploying, do a quick test: submit the waitlist and contact forms on the live site and confirm the emails arrive.
