# Artilicious 🎨

A minimal, artistic portfolio website with a built-in **commission order manager**.
Showcase your paintings & sketches with elegant 3D motion, take commission
requests, and track every order from a private studio dashboard.

Built with **React + Vite + Framer Motion**. No database or server needed to start.

---

## Quick start

```bash
npm install     # once, to download the tools
npm run dev     # start the site locally → http://localhost:5173
```

Open the printed link in your browser. The page reloads automatically as you edit.

To build the final version for hosting:

```bash
npm run build   # creates a "dist" folder you can upload anywhere
npm run preview # preview that built version locally
```

---

## Make it yours (no coding needed)

Almost everything is in two plain-text files:

### 1. Your details → `src/site.config.js`
Your name, tagline, about text, the big stat numbers, and your contact links
(email / Instagram / WhatsApp). Also:
- **`commissionSendVia`** — `'email'` or `'whatsapp'`: how commission requests reach you.
- **`adminPasscode`** — the password for your private dashboard. **Change this.**

### 2. Your artwork → `media/originals/` + `src/data/artworks.js`
Full-size photos and clips live in **`media/originals/`** (not served to visitors).
A script turns them into small, fast web versions in `public/artworks/`.

To add a piece:
1. Drop the photo into `media/originals/`, named after the piece — e.g. `bruno.jpg`
   (a process/reveal clip with the same name, `bruno.mp4`, gets linked automatically)
2. Run **`npm run media`** — makes 800px + 1600px WebP, a JPEG fallback,
   compressed video, and a blur placeholder. Re-running only redoes changed files.
3. Add an entry in `src/data/artworks.js` with `slug: 'bruno'`
4. Your delivered commissions: set `sold: true` to show the "Sold" tag

Video compression needs ffmpeg, installed locally only (keeps Vercel builds light):
```bash
npm install --no-save ffmpeg-static
```

Every piece has its own shareable link: **`yoursite.com/?art=bruno`** opens it
straight in the full view — handy for Instagram DMs and stories.

---

## The studio dashboard (`/admin`)

Go to **`yoursite.com/admin`** (or `http://localhost:5173/admin` locally) and
enter your passcode. From there you can:

- See all orders in three columns: **New → In progress → Delivered**
- Add past orders (log your ~50 delivered Instagram pieces here)
- Edit, move, search, and delete orders
- Change an order's status from the dropdown on each card

### How orders flow
When a visitor submits the commission form, the details are:
1. handed off to your **email or WhatsApp** (so the request actually reaches you), and
2. saved to the dashboard **on that device**.

Because there's no server yet, the dashboard data lives in the browser you use
it on. That's perfect for a solo artist managing orders from one computer.

---

## Going live (Vercel + your GoDaddy domain)

`vercel.json` is ready (build settings, caching, security headers, `/admin` kept out of Google).

1. Push this repo to GitHub, then **vercel.com → Add New → Project → import it**. Deploys on every push.
2. In Vercel → *Settings → Environment Variables*, set **`VITE_SITE_URL`** to your real domain
   (e.g. `https://artilicious.in`). Link previews, sitemap and robots.txt all use it.
3. In Vercel → *Settings → Domains*, add your domain. Vercel shows the exact DNS records
   to add at GoDaddy (an `A` record for the bare domain, a `CNAME` for `www`).
   Keep GoDaddy as your DNS if you use GoDaddy email — just add those records.
   HTTPS is issued automatically.

---

## Going further (optional, later)

When you outgrow single-device order storage, phase 2 options:
- Connect the form to a service like **Formspree** or **Google Forms** (emails you every request).
- Add a lightweight backend (**Supabase** / **Firebase**) so the dashboard syncs across all your devices with a real login.

Ask and this can be wired up.

---

## Note on the passcode
The `/admin` passcode keeps casual visitors out, but since this is a
front-end-only site, it is **not** bank-grade security. Don't store anything
sensitive. Real login comes with the phase-2 backend above.
