# FIT FREE

A free gym and body-weight tracker you can host yourself: weekly plans, guided workouts, 5,600+
animated exercises, progress charts, passkey or password accounts, sync, an admin dashboard and an
optional AI coach.

## Run it

With Docker (the full app, on http://localhost:8080):

```bash
cp .env.example .env
docker compose up -d --build
```

With Node 22 or newer, for development, in two terminals:

```bash
cd api && npm ci && DATA_DIR=../data RP_ID=localhost ORIGIN=http://localhost:8080 PASSWORD_LOGIN=1 FIRST_USER_ADMIN=1 node server.js
```

```bash
cd frontend && npm ci && npx vite --port 8080
```

The first profile created becomes the admin.

### Browser-only demo

This build needs no backend and no database. Each visitor's data stays in their own browser, and
server features (accounts, sync, admin, server-side coach) are not part of it.

```bash
cd frontend && npm ci && VITE_DEMO=1 npm run build && node ../scripts/catalogue/stage-media.mjs dist
```

The static site is then in `frontend/dist`. On Vercel, set the project's Root Directory to `frontend`
(settings are in `frontend/vercel.json`). The landing page is `website/index.html`.

For a public server you need HTTPS and your own domain: see [docs/SELF_HOSTING.md](docs/SELF_HOSTING.md).

## Credits and licence

FIT FREE is a modified version of [openGym](https://github.com/DuarteSantos8/openGym) by Duarte
Santos (changed December 2026: name, logo, colours, fonts, links, landing page). It is not made or
endorsed by the openGym project.

- Code: GNU AGPL v3.0, see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md).
- Exercise stills and animations are **not** under the AGPL. © Aliaksandr Makatserchyk, Gym visual,
  gymvisual.com. They may stay, unmodified, only in a non-commercial fork. Charging money or any
  other use needs your own licence from gymvisual.com.
- The native phone and watch apps still use the original app identifiers. Give them your own before
  publishing them anywhere.

## Photos

The home page photos in `frontend/public/` are from [Unsplash](https://unsplash.com/license), used under the
Unsplash License: `hero.jpg` by [Edgar Chaparro](https://unsplash.com/photos/grayscale-photo-of-man-working-out-sHfo3WOgGTU),
`strength.jpg` by [Tyler Raye](https://unsplash.com/photos/a-woman-lifting-a-barbell-in-a-gym-Xb1d-N04Quc),
`cardio.jpg` by [sour moha](https://unsplash.com/photos/a-man-running-on-a-treadmill-in-a-gym-_cUZkx0wTyM),
`mobility.jpg` by [Josh Duke](https://unsplash.com/photos/a-woman-is-doing-exercises-on-a-yoga-mat-_PInKGPLPCA).
They are not covered by this repository's AGPL license.
