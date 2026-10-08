## Architecture rules

- Global locale state lives in `LanguageContext`; persist the visitor's English or Traditional Chinese choice so every localized surface stays consistent. Page copy is written inline as paired strings via `useT()` from `src/site/i18n.ts`.
- Public pages share `src/site/Layout.tsx` (nav, footer, SEO/JSON-LD) and reusable sections in `src/site/blocks.tsx`, so the arena story stays identical on the homepage and its detail page.
- Only the routes defined in `App.tsx` exist; any other URL resolves to the homepage so outdated positioning cannot surface.
- The OEM/ODM surface is themed by the `.theme-oem` class overriding CSS tokens, keeping it visually related but secondary to the arena.
