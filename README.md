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

### 2. Your artwork → `src/data/artworks.js`
Each piece is one entry. To add a real painting:
1. Drop the photo into `public/artworks/` (e.g. `public/artworks/bruno.jpg`)
2. Add an entry and set `image: '/artworks/bruno.jpg'`
3. Set `type` to `'painting'` or `'sketch'`
4. Your delivered commissions: set `sold: true` to show the "Sold" tag

**Got short videos (reels / process clips)?** Even better:
- Put the `.mp4` in the same folder and set `video: '/artworks/bruno.mp4'`
- The clip **plays automatically when visitors hover** the card, and plays
  large (with controls) when they click it
- Keep clips short and under ~5 MB each so the site stays fast.
  Instagram reels download as `.mp4` — if a clip is big, WhatsApp-ing it to
  yourself is an easy way to get a smaller compressed copy.

Until you add photos, tasteful coloured placeholders are shown, so the site
always looks finished.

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

## Going live (free hosting)

Easiest option — **Netlify**:
1. Run `npm run build`.
2. Go to app.netlify.com → drag the `dist` folder onto the page.
3. Done — you get a free `yourname.netlify.app` link.

Or connect this folder to **Netlify/Vercel** via GitHub for auto-updates.
Both `_redirects` and `vercel.json` are already included so `/admin` works.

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
