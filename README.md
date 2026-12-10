# Vespera · Free Restaurant Website Template

![Vespera — a free luxury restaurant website template](public/images/dining-sunlit-1100.webp)

A complete luxury restaurant experience built with React, TypeScript, Vite, Tailwind CSS, React Router and Framer Motion. Vespera is a fictional two-Michelin-star restaurant on Copenhagen's harbour.

**Free to download, MIT licensed and ready to make yours.**

**Live site:** [jawadiftikhar-dev.github.io/vespera-fine-dining](https://jawadiftikhar-dev.github.io/vespera-fine-dining/)  
**Download / template page:** [Free restaurant website template](https://jawadiftikhar-dev.github.io/vespera-fine-dining/free-restaurant-website-template)  
**Source:** [github.com/jawadiftikhar-dev/vespera-fine-dining](https://github.com/jawadiftikhar-dev/vespera-fine-dining)  
**Design & build:** [Jawad Iftikhar](https://www.jawadiftikhar.com)

The design direction is **luxury editorial + contemporary fine dining + architectural minimalism**: warm ivory as the canvas, deep charcoal for contrast, muted sage for quieter rooms and burnished gold for restrained details. Typography pairs Cormorant Garamond with Manrope.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # typecheck + production build
npm run build:pages  # GitHub Pages build with SPA 404 fallback
npm run preview      # preview the production build
npm run typecheck
```

Node 20+ is recommended.

## The experience

- **Home** — cinematic hero, editorial manifesto, signature dishes, fire-led kitchen story, seasonal feature with live countdown, chef profile, asymmetric gallery, journal preview and a functional quick-booking panel.
- **Story, Philosophy, Team** — long-form brand storytelling, a ten-year timeline, the two founders and the full brigade.
- **Menu** — search, course filters, dietary filters, sort, skeleton loading, a floating desktop image preview and a responsive editorial list. Tasting menus, dish detail pages, allergens, pairings and structured data.
- **Seasonal** — Hibernal, the winter menu, with menu/pairing selection, dynamic pricing and a countdown.
- **Gallery** — editorial masonry, category filtering, keyboard-accessible lightbox with focus trapping and prev/next controls.
- **Reservations** — custom two-month calendar, party size, deterministic availability, guest details validation, confirmation, downloadable `.ics` calendar invitation and account history.
- **Private dining & catering** — four distinct rooms, format selection and a real enquiry form with validation and a reference code.
- **Locations** — custom illustrated Nordic map, three room pages, real OpenStreetMap embeds and structured data.
- **Reviews** — dynamic average and distribution, filters, sorting, verified labels and a working review form persisted locally.
- **Journal** — category-filtered editorial index, long-form articles, reading progress, pull quotes and related stories.
- **Commerce** — pantry/kitchen browsing, customisation (portions, sizes, add-ons, gift notes), wishlist, cart drawer, coupon engine, delivery/pickup, multi-step checkout, card validation (simulated), order tracking, receipts and order history.
- **Account** — local demo authentication, dashboard, order history, reservation management and profile editing.
- **Policies & FAQ** — searchable FAQ, delivery & returns, privacy and terms pages, and a designed 404.
- **Free template page** — `/free-restaurant-website-template`, a download landing page with the full source, licence, stack, setup commands, FAQ and hire-the-developer contact details.
- **Custom orbit cursor** — a two-arc gold orbit with a four-point star, contextual labels, a click ripple and native cursor restoration over text fields. Disabled for touch and reduced-motion users.

All interactions are real. Data persists in `localStorage`; no backend or payment processor is connected. The checkout is explicitly a demonstration and never charges a card.

## Architecture

```
src/
  components/
    commerce/      product cards and shop UI
    layout/        header, full-screen menu, cart drawer, footer, orbit cursor
    site/          page hero, newsletter, maps, calendar, enquiry form
    ui/            buttons, fields, reveal/motion, image, accordion, stars, watermark
  context/         single persisted store (cart, user, orders, reviews, bookings)
  data/            menu, products, locations, team, journal, reviews, policies
  lib/             formatting, validation, commerce helpers, meta/SEO, hooks, image manifest
  pages/           route-level pages (lazy loaded except home)
```

- `StoreContext` is the only global state. All cart, wishlist, account, order, reservation and review mutations flow through it.
- Route-level code splitting keeps the initial payload lean; vendor chunks are separated for caching.
- The custom `<Img>` component generates responsive `srcSet`s from optimised WebP variants and uses a tiny LQIP while loading.
- Fonts are self-hosted and preloaded. Hero imagery is preloaded only on the home route.
- `usePageMeta` manages titles, descriptions, canonical URLs and social cards per route.

## Accessibility & performance

- Lighthouse on the core templates: **100 accessibility / 100 best practices / 100 SEO**.
- Skip link, keyboard focus trapping in dialogs, focus restoration, Escape handling and reduced-motion support through `MotionConfig` + `useReducedMotion`.
- Semantic landmarks, labelled form fields, linked error messages, visible focus states and accessible names.
- Colour system adjusted so body/secondary/accent text meets WCAG AA on ivory, cream and sage.
- Self-hosted variable fonts, local WebP imagery with responsive sizes, lazy loading below the fold, route-level code splitting and no blocking third-party assets.
- The home hero is shipped as static HTML in `index.html` (`#hero-shell`) with its own critical CSS, so the first screen paints before the React bundle arrives. React takes over the header, navigation and the rest of the experience without re-rendering the hero.
- No blocking intro overlay: the hero, headline and priority image paint immediately. The initial route transition is skipped by `AnimatePresence initial={false}`.
- Off-screen home sections use `content-visibility: auto` so layout and paint work stays close to the viewport.

## Notes

This is a fictional restaurant and a front-end demonstration. The demo account is:

```
email: demo@vespera.dk
password: vespera
```

Account data, orders, saved dishes and reservations live only in the browser. Use fictional details only.

Photography is sourced from Unsplash/Pexels under their respective licences and art-directed for this project. All restaurant names, people, menus and policies are fictional.

Typography: Cormorant Garamond and Manrope, both under the SIL Open Font License, self-hosted and subset to Latin and Latin Extended.

## Deployment

- **GitHub Pages:** pushed to `main`; `.github/workflows/deploy.yml` builds with the `/vespera-fine-dining/` base path, creates `404.html` as the SPA fallback, and deploys through GitHub Pages.
- **Netlify:** `public/_redirects` handles the SPA rewrite.
- **Vercel:** `vercel.json` handles the SPA rewrite.
- Any other static host needs an SPA rewrite of all routes to `/index.html`.

`public/sitemap.xml` and `public/robots.txt` use the live GitHub Pages URL.

## Hire the developer

This is a free template, but it can become a fully bespoke restaurant website: your photography, brand, CMS, reservations, payments, delivery integrations, multilingual content and whatever else the project needs.

**Jawad Iftikhar — freelance frontend developer & UI/UX designer**

- Website / contact: [jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact)
- Email: [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- WhatsApp: [+92 307 698 7496](https://wa.me/923076987496)
- All projects: [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

## Keywords

Free restaurant website template, open-source restaurant website, React restaurant website, TypeScript restaurant template, Tailwind CSS restaurant website, luxury restaurant website design, restaurant website with reservations, restaurant online ordering template, GitHub Pages restaurant website, Jawad Iftikhar.

## Licence & credits

The **source code is MIT licensed** — see [LICENSE](LICENSE). Use it for personal or client projects, modify it, and make it yours.

Vespera, its people, menus and policies are fictional. Photography is sourced from Unsplash/Pexels under their licences. Typography is Cormorant Garamond and Manrope, both under the SIL Open Font License.
