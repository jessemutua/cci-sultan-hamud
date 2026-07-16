# CCI Sultan Hamud — Church Website

A full website for Christian Church International, Sultan Hamud, built so events and photos
can be uploaded at any time through a simple admin dashboard — no code changes needed.

**Stack**
- Frontend: React (Vite) + Tailwind CSS + React Router
- Backend: Node.js + Express
- Database: MongoDB Atlas (free tier is enough)
- Image storage: Cloudinary (free tier is enough)
- Auth: JWT-protected admin dashboard (single/simple admin login)

```
cci-sultan-hamud/
├── client/     React frontend (public site + admin dashboard)
└── server/     Express API (events, photos, auth)
```

---

## 1. Prerequisites

- Node.js 18+ installed
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) account
- A free [Cloudinary](https://cloudinary.com) account

## 2. Set up MongoDB Atlas

1. Create a free cluster (M0).
2. Under **Database Access**, create a database user with a username/password.
3. Under **Network Access**, add your IP (or `0.0.0.0/0` while testing — tighten later).
4. Click **Connect → Drivers**, copy the connection string. It looks like:
   `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority`
5. Append a database name before the `?`, e.g. `.../cci-sultan-hamud?retryWrites=...`

## 3. Set up Cloudinary

1. Sign up, go to the Dashboard.
2. Copy your **Cloud Name**, **API Key**, and **API Secret**.
3. That's it — no bucket/folder setup needed, the API creates a `cci-sultan-hamud` folder
   automatically on first upload.

## 4. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` with your real values:
- `MONGO_URI` — from step 2
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — from step 3
- `JWT_SECRET` — any long random string (e.g. generate with `openssl rand -hex 32`)
- `ADMIN_USERNAME` / `ADMIN_PASSWORD` — the login you'll use for the dashboard

Create the admin account (run this once, and again anytime you want to reset the password):

```bash
npm run seed:admin
```

Start the API:

```bash
npm run dev
```

It runs on `http://localhost:5000` by default. Visit `http://localhost:5000/api/health` to
confirm it's up.

Optionally, seed the five starter ministries (Pastoral, Youth, Broadcast, Catering, Hygiene)
so the Ministries page isn't empty at launch — no photos attached, they'll show the site's
placeholder graphic until real cover photos and descriptions are added from the admin
dashboard:

```bash
npm run seed:ministries
```

## 5. Frontend setup

```bash
cd client
npm install
cp .env.example .env
```

`VITE_API_URL` should point at your backend (`http://localhost:5000/api` locally).

```bash
npm run dev
```

Visit `http://localhost:5173`. The admin dashboard is at `/admin/login`.

---

## 6. How day-to-day updates work

Once deployed, whoever holds the admin login can, from any phone or laptop browser:
1. Go to `yourdomain.com/admin/login` and sign in.
2. **Events tab** — fill in title, description, date, location, category, optionally attach a
   flyer/photo, hit Publish. It appears on the public Events page and Home page instantly.
3. **Photos tab** — select multiple photos at once, tag them with an album name (e.g. "Youth
   Crusade 2026"), upload. They appear in the public Gallery immediately.
4. Delete anything from either tab — this also removes the image from Cloudinary, not just
   the database, so storage doesn't pile up with orphaned files.

No developer involvement needed for routine updates — that's the entire point of this setup.

---

## 7. Deployment (once you're ready to go live)

**Recommended combo (both have solid free tiers):**

- **Backend → Render**, using the included blueprint:
  1. Go to [render.com](https://render.com) → sign in with GitHub.
  2. Click **New +** → **Blueprint**.
  3. Select the `cci-sultan-hamud` repo — Render will detect `render.yaml` at the repo root
     automatically and pre-fill the service (root dir `server`, build/start commands).
  4. It'll prompt you to fill in each environment variable (`MONGO_URI`, `CLOUDINARY_*`,
     `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `CLIENT_URL`) — same values as your
     local `server/.env`. Leave `CLIENT_URL` pointing at your Vercel URL once you have it
     (you can update it after the fact too).
  5. Deploy. You'll get a URL like `https://cci-sultan-hamud-api.onrender.com`.
  6. Note: free-tier Render services spin down after inactivity and take ~30–60s to wake up
     on the first request after idling — normal, not a bug.

- **Frontend → Vercel** (or Netlify): import `client/` as the project root, set
  `VITE_API_URL` to your deployed backend's URL (e.g. `https://cci-sultan-hamud-api.onrender.com/api`).
- Once both are live, update `CLIENT_URL` in Render's env vars to your actual Vercel URL so
  CORS allows it, and redeploy the backend.
- Buy/point a domain (e.g. `ccisultanhamud.org` or similar) at the Vercel deployment.

**Seeding the live database:** the seed scripts (`npm run seed:admin`, `npm run seed:ministries`)
just need `MONGO_URI` in your `.env` to point at the same Atlas cluster your live backend
uses — run them from your own machine (VS Code terminal), not from Render, since Render's
free tier doesn't offer easy shell access.

**Custom domain email / WhatsApp integration, service livestream embeds, sermon audio
archive, and giving/donations** are natural next additions once the core site is live — happy
to help wire any of those in when you're ready.

## 8. Security notes

- Keep `.env` files out of git (already covered by `.gitignore`).
- Rotate `JWT_SECRET` and the admin password before go-live if you shared this scaffold with
  anyone during development.
- If more than one person needs to upload content, the Admin model already supports multiple
  admin documents — just run the seed script with different `ADMIN_USERNAME` values, or ask
  and I'll add a small "create additional admin" endpoint.
