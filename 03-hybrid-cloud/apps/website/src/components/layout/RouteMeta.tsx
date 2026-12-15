import { Helmet } from 'react-helmet-async'

const base = 'https://www.grandmachinato.example'
export function RouteMeta({ title, description, path = '/', image = '/images/social-preview.webp' }: { title: string; description: string; path?: string; image?: string }) {
  const fullTitle = title === 'Grand Machinato' ? title : `${title} | Grand Machinato`
  return <Helmet>
    <title>{fullTitle}</title><meta name="description" content={description} />
    <link rel="canonical" href={`${base}${path}`} />
    <meta property="og:type" content="website" /><meta property="og:title" content={fullTitle} />
    <meta property="og:description" content={description} /><meta property="og:url" content={`${base}${path}`} />
    <meta property="og:image" content={`${base}${image}`} /><meta name="twitter:card" content="summary_large_image" />
  </Helmet>
}
