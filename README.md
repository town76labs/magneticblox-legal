# MagneticBlox — Marketing & Legal Site

Static site that hosts the marketing landing page and the legal documents required by the App Store and Google Play for the MagneticBlox mobile app.

Operated by **Town76 Labs** · Contact: `info@town76labs.com`

## Pages

| Page | Path |
|------|------|
| Marketing (Turkish) | `/` |
| Marketing (English) | `/en/` |
| Privacy Policy | `/privacy/` |
| Terms & Conditions | `/terms/` |
| Support | `/support/` |

All pages are bilingual (English / Turkish) with a language toggle that defaults to the browser language.

## Updating content

The legal copy mirrors `src/legal/legal-content.ts` in the MagneticBlox app repo. Keep the two in sync when the legal text changes.

## Hosting

Served via GitHub Pages from the `main` branch (root) at the custom domain `magneticblox.town76labs.com` (`CNAME` file). The domain's DNS is at GoDaddy: the `magneticblox` record is a CNAME to `town76labs.github.io`. Old `town76labs.github.io/magneticblox-legal/...` links redirect to the custom domain.

The marketing pages (`/`, `/en/`, `assets/v2/`) are the MagneticBlox 2.0 landing page, generated from the design canvas. Every App Store button uses `https://apps.apple.com/app/apple-store/id6783944825?pt=121649044&ct=metaads&mt=8`; keep the campaign parameters. `assets/v2/landing.js` carries those parameters across the language switch and shows the phone download bar.
