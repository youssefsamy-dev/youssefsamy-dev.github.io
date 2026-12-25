# Landing pages portfolio

Static Arabic (RTL) landing pages, no build step and no dependencies.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Portfolio page: the offer, three sample pages, how the work runs, FAQ |
| `towngym.html` | Sample landing page for a gym (demo, not affiliated) |
| `walm.html` | Sample landing page for a coffee shop (demo, not affiliated) |
| `dentpro.html` | Sample landing page for a dental clinic (demo, not affiliated) |
| `404.html` | Not-found page |

## Structure

- `assets/` — stylesheets, fonts, images, `theme.js` (light/dark switch), `motion.js` (scroll reveal)
- `shots/` — preview screenshots used by the portfolio page

## Technical notes

- No frameworks, no bundler, no npm step. Upload the files as they are.
- Every page runs under a strict Content-Security-Policy: no inline styles, no inline scripts, no external requests.
- The light/dark theme follows the device by default; the toggle has three states (system / light / dark) and the choice is stored in `localStorage` under `ys-theme`.
- The demo pages are marked `noindex` and carry a visible "sample page" bar.

## Content

Prices, hours and addresses on the demo pages come from each business's public website and are noted as samples. They are not offers from this repository.
