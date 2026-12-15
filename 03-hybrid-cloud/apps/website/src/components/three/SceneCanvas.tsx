import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { Suspense, type ComponentType, useEffect, useRef, useState } from 'react'
import { useMedia, useReducedMotion } from '../../hooks/useMedia'
import { useWebGL } from '../../hooks/useWebGL'
import { SceneErrorBoundary } from './SceneErrorBoundary'
import { SceneFallback } from './SceneFallback'

export function SceneCanvas({ scene: Scene, fallback, alt, className = '' }: { scene: ComponentType; fallback: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const webgl = useWebGL()
  const reduced = useReducedMotion()
  const mobile = useMedia('(max-width: 767px)')
  const [visible, setVisible] = useState(true)
  const [quality, setQuality] = useState(1.5)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '160px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const staticOnly = reduced || mobile || !webgl
  const fallbackNode = <SceneFallback image={fallback} alt={alt} />
  return <div ref={ref} className={`relative isolate overflow-hidden bg-graphite ${className}`}>
    {fallbackNode}
    {!staticOnly && <SceneErrorBoundary fallback={fallbackNode}>
      <div className="absolute inset-0 animate-[fadeIn_1s_ease-out]" aria-hidden="true">
        <Canvas camera={{ position: [0, 0, 7], fov: 42 }} dpr={[1, quality]} frameloop={visible ? 'always' : 'never'} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
          <Suspense fallback={null}><PerformanceMonitor onDecline={() => setQuality(1)}><Scene /></PerformanceMonitor></Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>}
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-machinato-black/35 via-transparent to-machinato-black/20" />
  </div>
}
