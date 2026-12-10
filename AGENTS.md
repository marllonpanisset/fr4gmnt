# FR4GMNT Presskit — Agent Guidance

## Commands

| Action | Command |
|--------|---------|
| Develop | `npm run dev` |
| Build | `npm run build` |
| Start production | `npm run start` |
| Lint | `npm run lint` |

No `test` script is configured. Do not expect a test runner.

## i18n & Locale Routing

- **Three locales**: Portuguese (`pt`), English (`en`), Spanish (`es`).
- **Default locale**: `pt` (Brazil).
- **Routing**: All pages are under `/${locale}/...` (e.g., `/pt`, `/en`, `/es`).
- **Cookie persistence**: User-selected locale is saved in a cookie named `FR4GMNT_LOCALE` (see `src/lib/i18n.ts`).
- **Auto-detection**: If no cookie, locale is guessed from `Accept-Language` header.
- **Language switcher**: In `Header` (desktop/mobile) and `LanguageSwitcher` component. Clicking a flag sets the cookie and navigates.
- **Messages**: All user-visible text comes from JSON files in `messages/{pt,en,es}.json` and is typed via `Messages` from ` "@/lib/i18n"`.

**Gotcha**: The `proxy.ts` file redirects root-path requests (`/`) to the detected/selected locale. If you add new locale-aware routes, ensure they don't conflict with the matcher: `"/((?!api|trpc|_next|_vercel|.*\\..*).*)"`.

## Images & Static Assets

- Images live in the root `/images/` directory.
- Use Next.js `<Image>` component with `unoptimized` prop (Tailwind CSS v4 + PostCSS setup; no Turbopack image optimization).
- Common patterns:
  - Hero: `/images/hero.png`
  - Vinyl collection: `/images/vinyl-collection.png`
  - Sets: `/images/set-XXX.png`
  - Photos: `/images/perfil-desktop.png`, `/images/perfil-mobile.png`, `/images/hero.png`
  - Transparent PNG: `/images/fr4gmnt-press-photo-transparent.png`

## Key Components & Patterns

| Component | Purpose |
|-----------|---------|
| `Header` | Top navigation with language switcher, menu toggle, links to sections |
| `UnderFrequencyPage` | Main landing page with hero, origin/vision/dimensions/closing sections |
| `SelectedSets` | **Client-only** (`"use client"`); interactive flip-card sets with `pointerenter`/`pointerleave` to flip |
| `Campaign` | Links to `/${locale}/${campaignSlugs[locale]}` (`/campanha` for pt, `/campaign` for en/es) |
| `Media` | Press materials gallery; rider unavailable banner; presskit download disabled until configured |
| `Contact` | Email `dj.fr4gmnt@proton.me` and social links (Instagram, Mixcloud) |
| `LanguageSwitcher` | Flag-based locale switcher; persists choice in cookie |

## Tailwind CSS v4

- Config in `postcss.config.mjs` — uses `@tailwindcss/postcss` plugin.
- No `tailwind.config.js`; all configuration is in the PostCSS plugin options.
- Remember: `unoptimized` on `<Image>` is required because Turbopack/image minification is not set up.

## i18n Proxy (`src/proxy.ts`)

- middleware that redirects `/` (root) to the detected/selected locale path.
- Matcher **excludes** `/api`, `/trpc`, `/_next`, `/_vercel`, and file extensions (`.*\\..*`).
- If you add API routes under the locale prefix, extend the matcher regex accordingly.

## No `src/components/ui/`

- UI components are not in a dedicated `ui/` directory. Layout, sections, and pages are spread across `src/components/layout/` and `src/components/sections/`. Do not expect a `ui/` folder or a component library setup.

## Environment

- `.env*` files are gitignored except `.env.example` (if you add one).
- No special environment variables are required beyond what Next.js loads automatically.
- The locale cookie is the primary "configuration" mechanism for language selection.

## What's Verified vs. Speculative

- Commands come from `package.json` scripts.
- i18n flow comes from `src/lib/i18n.ts`, `src/proxy.ts`, and message JSON files.
- Component structure from reading source files.
- Tailwind v4 confirmed by `postcss.config.mjs` and `package.json` devDependencies.
- No test framework — confirmed by absence of test scripts and config files.