# McLeod Air — site backup (2026-07-21)

Faithful static clone of macleodair.com captured 2026-07-21.

## Layout

```
clone/                  ← deployable site (drop on any static host root)
├── index.html
├── about/
├── services/
├── heat-pumps/
├── condo-owners/
├── reviews/
├── contact/
├── free-estimate/
├── faq/
├── service-areas/
├── emergency/
└── assets/
    ├── css/
    ├── js/
    ├── logo/
    └── images/
```

## Notes

- Google Analytics / gtag.js scripts **stripped** — clone does not phone home to McLeod's GA property.
- Canonical / `og:url` left pointing at the live `macleodair.com` (intentional — this is a snapshot, not a redirect).
- 24 HTML pages, 21 assets, total ~1.4 MB unpacked.
- All internal links verified (1,287 checked, 0 broken).

## Deploying

```bash
# Any static host. Examples:
netlify deploy --prod --dir=clone
# or
rsync -avz clone/ user@host:/var/www/
```

A zipped snapshot is included at the repo root for convenience: `macleodair-clone-2026-07-21.zip`.
