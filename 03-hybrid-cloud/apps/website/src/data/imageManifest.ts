export type ImageSpec = {
  filename: string
  dimensions: string
  placement: string
  focalPoint: string
  alt: string
  artDirection: string
  prompt: string
  mobileCrop: string
}

const palette = 'deep graphite, charcoal, dark metal, copper illumination, warm amber, restrained electric violet, reflective architecture, cinematic realism, no text, no logos, no bright blue'

export const imageManifest: ImageSpec[] = [
  ['hero-fallback.webp', '1536×864', 'Home hero and WebGL fallback', 'center-right', 'Precision metallic rings connected by warm illuminated paths in a dark architectural space', 'Wide, spacious, architectural', `Premium corporate technology ecosystem with three connected precision rings; ${palette}`, 'Center crop; preserve central rings'],
  ['cloud-infrastructure.webp', '1536×864', 'Services / cloud', 'center', 'Layered metallic cloud infrastructure rising through a dark reflective environment', 'Monumental and reliable', `Abstract cloud infrastructure campus; ${palette}`, 'Crop around central vertical forms'],
  ['data-ai.webp', '1536×864', 'Services / data and AI', 'center', 'Information fragments forming an illuminated knowledge lattice', 'Ordered from distributed inputs', `Distributed information becoming governed knowledge; ${palette}`, 'Preserve the brightest knowledge cluster'],
  ['integration.webp', '1536×864', 'Services / integration', 'center', 'Copper-lit connection paths merging through an orchestration core', 'Directional and precise', `Enterprise integration routes through a central hub; ${palette}`, 'Preserve center hub and two paths'],
  ['cybersecurity.webp', '1536×864', 'Services / security', 'center', 'Nested metallic arcs protecting a warm illuminated core', 'Calm, layered protection', `Resilient nested architecture around an operational core; ${palette}`, 'Keep core centered'],
  ['solutions.webp', '1536×864', 'Solutions hero', 'center', 'Connected technology campus with copper-lit bridges', 'Broad ecosystem panorama', `Connected solution zones across a technology campus; ${palette}`, 'Preserve central bridge'],
  ['industries.webp', '1536×864', 'Industries hero', 'center', 'A connected landscape of precision industrial structures', 'Cross-industry, non-literal', `Cross-industry infrastructure unified by pathways; ${palette}`, 'Center on shared junction'],
  ['about.webp', '1536×864', 'About hero', 'center-left', 'A team collaborating around a luminous engineered model', 'Human, sophisticated', `Human-centered engineering studio; ${palette}`, 'Keep group and table in frame'],
  ['careers.webp', '1536×864', 'Careers hero', 'center', 'People collaborating in a warm futuristic workplace', 'Welcoming and expansive', `Future-facing collaborative workplace; ${palette}`, 'Keep silhouettes small and environment visible'],
  ['contact.webp', '1536×864', 'Contact hero', 'center', 'Copper guidance lines leading through an open dark atrium', 'Inviting and calm', `Premium technology atrium opening toward possibility; ${palette}`, 'Center path'],
  ['nexus.webp', '1200×900', 'Nexus product and fallback', 'center', 'Four stations connected through copper and violet signal paths', 'Orchestrated connectivity', `Source, integration, orchestration and destination architecture; ${palette}`, 'Center orchestration node'],
  ['atlas.webp', '1200×900', 'Atlas product and fallback', 'center', 'Distributed fragments connected into an organized semantic structure', 'Knowledge architecture', `Information fragments becoming sourced knowledge; ${palette}`, 'Preserve central lattice'],
  ['flow.webp', '1200×900', 'Flow product and fallback', 'center', 'Sequential decisions and completion stages on a dark path', 'Clear sequence', `Request-to-completion workflow architecture; ${palette}`, 'Preserve complete path'],
  ['technology-people.webp', '1536×864', 'Home people section', 'center-right', 'People gathered around an illuminated technology structure', 'Human collaboration', `People and engineered systems working together; ${palette}`, 'Keep group visible'],
  ['social-preview.webp', '1200×630', 'Open Graph image', 'center', 'An original angular GM-inspired symbol in copper-lit metallic architecture', 'Bold central brand signature', `Original geometric engineering mark within three rings; ${palette}`, 'No additional crop'],
].map(([filename, dimensions, placement, focalPoint, alt, artDirection, prompt, mobileCrop]) => ({ filename, dimensions, placement, focalPoint, alt, artDirection, prompt, mobileCrop }))
