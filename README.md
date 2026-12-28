# الوعد — Next.js (App Router)

Arabic-only (dir=rtl) port of the supplied HTML. All 20 pages: `/`, `/products`, `/products/[id]`, `/cart`, `/checkout`, `/order-confirmed`, `/auth`, `/forget-password`, `/about`, `/contact`, `/policy`, `/terms`, `/profile`, `/profile/addresses`, `/profile/wishlist`, `/profile/orders`, `/profile/orders/details(-2|-3)`, `/profile/notifications`. Auth pages render without the footer, as in the HTML.

## Commands
- `npm ci` · `npm run dev` · `npm run build` · `npm start`
- `npm run export:preview` → static client preview in `out/` (works from root or any subfolder)

## Structure
```
public/                 images, 3D models and fonts, at the same addresses as before
scripts/check-env.mjs   reports missing settings (npm run check:env)
src/
  app/                  pages and /api route handlers; pages load data and compose
  components/
    home/ products/ cart/ checkout/ auth/ profile/ orders/ cms/ forms/
    layout/ navigation/ ui/
  hooks/                useCart, useSubmit, useCountdown and the motion hooks
  lib/
    api/                server-only store API client, response types, settings check
    services/           browser calls to this site's own /api routes
    utils/              pure helpers (.mjs), covered by src/tests
    animations/         GSAP setup and the page's single smooth scroller
  styles/               tokens, mixins, helpers and the shared site.scss
  tests/
```
- Each component keeps its styles in a CSS Module beside it. `scoped(styles)` (`lib/utils/cx.ts`) returns the module's class when there is one, and passes shared classes such as Bootstrap's through.
- `styles/site.scss` holds only shared rules: sections, buttons, carousel arrows and the page frame.
- There is no legacy JavaScript. Bootstrap is used for its CSS only.
- Section animations go through `hooks/useSectionMotion.ts`: scoped selectors, no motion when the visitor asks for less, and cleanup on unmount.
- An API helper returns `null` when the request failed and `[]` when the store is empty. Pages show a different message for each.
- Draco decoders are in `public/vendor/draco`.

## Checks
- `npm run check:env`, `npm test`, `npm run typecheck`, `npm run build`

## Store API
- The homepage product carousels, `/products` listing, category filters, sorting, and `/products/[id]` details load from the store API on the server.
- Set `ALWAAD_API_BASE_URL`, `ALWAAD_API_SECRET`, and `ALWAAD_API_LANG` in `.env.local`. The secret stays server-side; `.env.local` is ignored by Git.
- See `docs/api-integration.md` for the endpoint mapping, remaining backend questions, and launch checks. Set `ALWAAD_SITE_URL` to the deployed site origin for payment returns.
