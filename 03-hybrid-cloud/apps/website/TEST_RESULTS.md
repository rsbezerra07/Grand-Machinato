# Verification Results

Run date: 2026-11-11

## Passed

- `node scripts/validate.mjs`
  - Confirmed 10 configured route patterns plus the home index.
  - Confirmed the dynamic product route serves Nexus, Atlas, and Flow data.
  - Confirmed 15 referenced WebP paths exist.
  - Confirmed five isolated R3F scene modules and required SEO/deployment documents.
  - Scanned 41 source files.
- `tsc -p tsconfig.app.json --noCheck --pretty false`
  - TypeScript parsed the source without syntax errors. `--noCheck` means this was not a full type check.
- Local-source esbuild parse/bundle with third-party packages externalized.
  - Parsed the complete lazy-loaded local module graph into a 122,368-byte temporary ESM bundle.
  - This validates local import paths and TSX syntax, not third-party resolution or the Vite production build.
- Asset/configuration validation with Python and Pillow.
  - Parsed JSON configuration, sitemap XML, and every logo SVG.
  - Confirmed hero, three product, and social image dimensions.
  - Confirmed every WebP is below 350 KB.
- Visual contact-sheet review of all 15 generated image compositions.

## Compatibility decision

The project intentionally pairs React 18 with `@react-three/fiber` 8. The official R3F installation guide states that R3F 8 pairs with React 18 and R3F 9 pairs with React 19: <https://r3f.docs.pmnd.rs/getting-started/installation>.

## Blocked in this environment

Two `npm install` attempts (the configured package feed and the public npm registry) returned HTTP 403 from the sandbox egress/package proxy. Direct network access has no DNS route. Therefore dependencies and a lockfile could not be installed here.

Because dependencies were unavailable, these were **not executed** and no pass claim is made:

- `npm run typecheck` with real package type definitions
- `npm run lint`
- `npm run build`
- `npm run preview`
- browser route/navigation/form/console testing
- responsive viewport testing
- keyboard or screen-reader testing
- WebGL, forced scene-error, or reduced-motion runtime testing
- Lighthouse
- Vercel preview and direct-route testing

Run the unchecked items in `TESTING.md` after installing dependencies in a network-enabled environment.
