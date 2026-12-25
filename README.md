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

## Security

GitHub Pages does not read `_headers`, and it does not let a repository set
response headers: requesting `/_headers` on the live site returns 404. The rules
in that file are inert here, so there is no `Content-Security-Policy` header and
no `X-Frame-Options`. The file is kept for hosts that do read it (Netlify,
Cloudflare Pages).

What protects the pages on GitHub Pages today:

- **Meta CSP.** The same policy as `_headers`, repeated in `<head>` of all five
  pages. Browsers ignore `frame-ancestors` inside a meta tag, so the policy on
  its own does not stop framing.
- **`assets/frame-guard.js`.** Loaded in `<head>` of every page, before any
  content is parsed. When the page is inside a frame it sets `hidden` and
  `is-framed` on `<html>`, and `base.css` hides the page. It also tries to break
  out of the frame; browsers block cross-origin top navigation without a user
  gesture, so the hiding is the real defence.

Residual risk: with JavaScript disabled a page can still be framed. Closing that
needs response headers, which means a host other than GitHub Pages or a proxy in
front of it.
