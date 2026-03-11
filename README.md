# Sidh Farm House Wedding & Banquet 💍

> Where love stories become timeless memories.
> Owner: Dr. Yogesh · Panchi Vihar, Pink City, Devla, Greater Noida — 201306
> Open 24 hours · +91 98765 15646

## Structure
```
sidh-farm-house/
├── index.html            ← Full website (self-contained, all CSS & JS embedded)
├── wrangler.toml         ← Cloudflare Pages config
├── README.md             ← This file
└── functions/api/
    ├── info.js           ← GET  /api/info  (venue & event details)
    └── order.js          ← POST /api/booking (enquiry form)
```

## Deploy
```bash
# Option A — GitHub
# Push to GitHub repo → Cloudflare Dashboard → Pages → Connect to Git
# Framework: None | Build command: (empty) | Output dir: (empty) → Deploy ✅

# Option B — Wrangler CLI
wrangler pages deploy . --project-name sidh-farm-house
```

## API

### GET /api/info
Returns venue details, event types, spaces and features.

### POST /api/booking
```bash
curl -X POST https://your-site.pages.dev/api/booking \
  -H "Content-Type: application/json" \
  -d '{"name":"Rahul & Priya","phone":"+91 99999 99999","event_type":"Wedding","event_date":"15 Feb 2026","guests":"300"}'
```

## Details
| Field       | Value |
|-------------|-------|
| Phone       | +91 98765 15646 |
| WhatsApp    | wa.me/919876515646 |
| Hours       | Open 24 hours, 365 days |
| Address     | Gali No. 6, Panchi Vihar, Pink City, Devla, Greater Noida — 201306 |
| Owner       | Dr. Yogesh |
