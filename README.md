# الوعد — Next.js (App Router)

Arabic-only (dir=rtl) port of the supplied HTML. All 20 pages: `/`, `/products`, `/product`, `/cart`, `/checkout`, `/order-confirmed`, `/auth`, `/forget-password`, `/about`, `/contact`, `/policy`, `/terms`, `/profile`, `/profile/addresses`, `/profile/wishlist`, `/profile/orders`, `/profile/orders/details(-2|-3)`, `/profile/notifications`. Auth pages render without the footer, as in the HTML.

## Commands
- `npm ci` · `npm run dev` · `npm run build` · `npm start`
- `npm run export:preview` → static client preview in `out/` (works from root or any subfolder)

## Structure
- `app/*/page.tsx` — page markup ported 1:1 from the HTML (pixel parity first).
- `components/` — SiteShell (smooth wrapper), SiteNav (home / solid variants), SiteFooter, ProgressWrap, SiteBehaviors.
- `styles/` — the project's own SCSS (source of truth, LTR block removed); vendor CSS (Font Awesome Pro).
- `lib/legacy/main.js` — original main.js logic, jQuery-free, libs from npm (gsap incl. ScrollSmoother/SplitText, swiper@5, bootstrap 5.1.3, @fancyapps/ui, @google/model-viewer). GSAP/ScrollTrigger handles scroll reveals and legacy WOW animations; listeners/timers/ScrollTriggers are cleaned up on route change.
- Fonts self-hosted (@fontsource Baloo Bhaijaan 2); Draco decoders self-hosted in `public/vendor/draco`.

## Store API
- The homepage product carousels, `/products` listing, category filters, sorting, and `/products/[id]` details load from the store API on the server.
- Set `ALWAAD_API_BASE_URL`, `ALWAAD_API_SECRET`, and `ALWAAD_API_LANG` in `.env.local`. The secret stays server-side; `.env.local` is ignored by Git.
- See `docs/api-integration.md` for the endpoint mapping, remaining backend questions, and launch checks. Set `ALWAAD_SITE_URL` to the deployed site origin for payment returns.
