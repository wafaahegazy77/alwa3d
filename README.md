# الوعد — Next.js (App Router)

Arabic-only (dir=rtl) port of the supplied HTML. All 20 pages: `/`, `/products`, `/product`, `/cart`, `/checkout`, `/order-confirmed`, `/auth`, `/forget-password`, `/about`, `/contact`, `/policy`, `/terms`, `/profile`, `/profile/addresses`, `/profile/wishlist`, `/profile/orders`, `/profile/orders/details(-2|-3)`, `/profile/notifications`. Auth pages render without the footer, as in the HTML.

## Commands
- `npm ci` · `npm run dev` · `npm run build` · `npm start`
- `npm run export:preview` → static client preview in `out/` (works from root or any subfolder)

## Structure
- `app/*/page.tsx` — page markup ported 1:1 from the HTML (pixel parity first).
- `components/` — SiteShell (smooth wrapper), SiteNav (home / solid variants), SiteFooter, ProgressWrap, SiteBehaviors.
- `styles/` — the project's own SCSS (source of truth, LTR block removed); vendor CSS (Font Awesome Pro, animate.css).
- `lib/legacy/main.js` — original main.js logic, jQuery-free, libs from npm (gsap incl. ScrollSmoother/SplitText, swiper@5, bootstrap 5.1.3, @fancyapps/ui, wowjs, @google/model-viewer). Listeners/timers/ScrollTriggers cleaned up on route change.
- Fonts self-hosted (@fontsource Baloo Bhaijaan 2); Draco decoders self-hosted in `public/vendor/draco`.

## To wire
Cart, quantities, coupon and checkout are front-end demos — connect to the store API. Product page is static (`/product`); make it `/products/[slug]` when data is available.
