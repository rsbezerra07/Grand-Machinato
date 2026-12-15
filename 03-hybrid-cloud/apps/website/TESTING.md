# Testing Checklist

Record only tests actually executed in release notes. This checklist separates automated commands from manual browser verification.

## Automated

- [ ] `npm install`
- [ ] Confirm installed React/R3F/Drei peer compatibility
- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Inspect production chunk and image sizes

## Routes and content

- [ ] `/`
- [ ] `/services`
- [ ] `/products`
- [ ] `/products/nexus`
- [ ] `/products/atlas`
- [ ] `/products/flow`
- [ ] `/solutions`
- [ ] `/industries`
- [ ] `/about`
- [ ] `/careers`
- [ ] `/contact`
- [ ] Unknown route / custom 404
- [ ] Direct-route fallback under a Vercel-compatible server

## Interaction and accessibility

- [ ] Keyboard through skip link, desktop navigation, product menu, mobile navigation, CTAs, and form
- [ ] Visible focus indicators and logical order
- [ ] Heading hierarchy and landmarks
- [ ] Contact validation errors announced and associated
- [ ] Successful local-only contact validation message
- [ ] 200% zoom and reflow
- [ ] Screen reader smoke test
- [ ] Contrast review

## Responsive

- [ ] 320px
- [ ] 375px
- [ ] 768px
- [ ] 1024px
- [ ] 1440px
- [ ] 1920px
- [ ] No horizontal overflow or collisions
- [ ] Correct fallback crops and touch targets

## Motion and 3D

- [ ] Lazy scene loading
- [ ] WebGL disabled fallback
- [ ] Forced scene-error fallback
- [ ] `prefers-reduced-motion: reduce`
- [ ] Offscreen frameloop pause
- [ ] Canvas does not obstruct UI or accessibility tree
- [ ] GSAP context and ScrollTrigger cleanup after route changes
- [ ] Mobile static experience
- [ ] Performance on capable and constrained hardware

## Production

- [ ] Console errors across all routes
- [ ] Missing image/network requests
- [ ] Metadata, canonical, Open Graph, robots, sitemap, JSON-LD
- [ ] Layout shift review
- [ ] Lighthouse against production preview
- [ ] Vercel preview deployment and direct routes
