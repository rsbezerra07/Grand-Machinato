export function SceneFallback({ image, alt, className = '' }: { image: string; alt: string; className?: string }) {
  return <picture className={`absolute inset-0 ${className}`}><source media="(max-width: 768px)" srcSet={image.replace('.webp', '-sm.webp')} /><img src={image} alt={alt} className="h-full w-full object-cover" /></picture>
}
