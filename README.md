# rashmitaparmanik.com

Personal portfolio for Rashmita Parmanik — live at
**[rashmitaparmanik.com](https://rashmitaparmanik.com)**.

A single-page site built with React 18, Vite and Tailwind CSS 4. Seven accent
themes (rose gold, mint, ocean, lavender, amber, cyan, forest) each with a light
and dark variant, persisted to `localStorage` and swapped through a
`startViewTransition` reveal.

## Projects featured

| Project | Live | Code |
| --- | --- | --- |
| Raspy — local-first browser photo editor | [raspy.rashmitaparmanik.com](https://raspy.rashmitaparmanik.com) | [RashP07/raspy](https://github.com/RashP07/raspy) |
| LogPulse — distributed log processing | — | [repo](https://github.com/RashP07/disrtibuted-log-processing-system) |
| YouTube Learning Companion | — | [repo](https://github.com/RashP07/youtube-learning-companion) |
| Budget Tracker | — | [repo](https://github.com/RashP07/budget-tracker) |
| Outfit Studio | — | [repo](https://github.com/RashP07/outfit-studio) |

## Develop

```bash
npm install
npm run dev      # vite dev server
npm run build    # production build to dist/
npm run preview  # serve the build locally
```

Requires Node 22.

## Analytics

PostHog's slim build (~50 KB gzipped), loaded from `src/analytics.js` in
production builds only, as a separate chunk fetched after the page's load
event. It records the page view, page leave, and a `link_clicked` event with
the `href` and text of any link followed. It keeps its identifier in
memory rather than a cookie, so there is nothing to consent to and no banner;
the trade-off is that a returning visitor counts as new. It shares a PostHog
project with Raspy; every event carries `site: "portfolio"` (Raspy's carry
`site: "raspy"`), so filter on that.

## Social preview image

`public/og.png` (1200×630) is referenced by the Open Graph and Twitter tags in
`index.html`. It is rendered from `og-image.html`, so edit that file and
re-shoot it rather than touching the PNG:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --virtual-time-budget=6000 --window-size=1200,630 --force-device-scale-factor=1 \
  --screenshot=public/og.png "file://$PWD/og-image.html"
```

## Structure

```
index.html            document head — title, canonical, Open Graph tags
public/               fonts (Geist, Geist Mono) and favicon
src/index.css         Tailwind theme tokens, one class per theme × mode
src/App.jsx           theme/mode state, section layout
src/analytics.js      PostHog init, lazy-loaded from main.jsx
src/components/       Header, Hero, About, Experience, Skills,
                      Projects, Contact, Footer, MobileNav, decorative layers
src/assets/           project screenshots and skill icons
```

Adding a project means one entry in the `featured` array in
`src/components/Projects.jsx`. Give it a `live` URL and the card gains a Live
badge plus separate site and code links.
