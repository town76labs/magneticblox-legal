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
| Page not found | `/404.html` |

The marketing pages have one URL per language. The Privacy, Terms, Support and 404 pages hold both languages on one URL, with a TR/EN switch. The first language comes from `?lang=tr|en`, then the visitor's last choice, then the browser language. The landing page footers link with `?lang=` so visitors stay in their language.

## Updating content

The legal copy mirrors `src/legal/legal-content.ts` in the MagneticBlox app repo. Keep the two in sync when the legal text changes.

Each of `privacy/`, `terms/` and `support/` has one `index.html` with a Turkish half (`data-l="tr"`) and an English half (`data-l="en"`); edit the text there. These pages share the landing page's look through `assets/v2/pages.css` and `assets/v2/pages.js`.

## Hosting

Served via GitHub Pages from the `main` branch (root) at the custom domain `magneticblox.town76labs.com` (`CNAME` file). The domain's DNS is at GoDaddy: the `magneticblox` record is a CNAME to `town76labs.github.io`. Old `town76labs.github.io/magneticblox-legal/...` links redirect to the custom domain.

The marketing pages (`/`, `/en/`, `assets/v2/`) are the MagneticBlox 2.0 landing page, generated from the design canvas. Every App Store button uses `https://apps.apple.com/app/apple-store/id6783944825?pt=121649044&ct=metaads&mt=8`; keep the campaign parameters. `assets/v2/landing.js` carries those parameters across the language switch and shows the phone download bar.
