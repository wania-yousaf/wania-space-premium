# Wania Space Premium Portfolio

Modern, responsive single-page AI engineer portfolio for **Wania Yousaf** branded as **waniaspace.com**.

## Stack

- Frontend: React + Vite + Tailwind CSS + Lucide React
- Backend: Express + Zod validation + Helmet + CORS + Rate limiting

## 1) Install tools

- Install Node.js LTS from https://nodejs.org/
- Open terminal in this project folder.

## 2) Run backend

```bash
cd server
npm install
npm run dev
```

Backend runs on `http://127.0.0.1:8787`

## 3) Run frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://127.0.0.1:5173`

## 4) Build production

```bash
cd client
npm run build
```

Then run backend start mode:

```bash
cd ../server
npm start
```

The server automatically serves the built frontend from `client/dist`.

## 5) Edit content

Update portfolio content in:

- `server/data/portfolio.json`

Contact form submissions are saved in:

- `server/data/messages.json`

## 6) Deploy and index on Google

### Option A (easiest): Deploy frontend on Vercel + backend on Render

1. Push this folder to GitHub.
2. Deploy `client` on Vercel.
3. Deploy `server` on Render as Web Service.
4. In Vercel project env, set `VITE_API_URL` to your Render backend URL.
5. Add custom domain `waniaspace.com` in Vercel.
6. In domain provider, point DNS records to Vercel.
7. After domain is live, use Google Search Console:
   - Add property `https://waniaspace.com`
   - Verify ownership with DNS TXT record
   - Submit sitemap URL: `https://waniaspace.com/sitemap.xml`
   - Request indexing for homepage.

### Option B (single service): Deploy full stack on Render/Railway

1. Build frontend (`npm run build` in `client`).
2. Deploy `server` directory and include `client/dist` in deployment.
3. Point custom domain `waniaspace.com`.
4. Index using Google Search Console steps above.

## Notes

- The site has dark-mode-first slate styling, maroon premium accents, stadium-pill components, circular avatar mask, and soft yellow firefly glow animation.
- LinkedIn and Upwork are intentionally excluded.
