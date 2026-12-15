import { Line, Sparkles } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

export const colors = { copper: '#C66A32', amber: '#F29A3F', gold: '#F5BC68', violet: '#8B4DFF', graphite: '#17191e' }

export function BrandCore({ scale = 1 }: { scale?: number }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.y += delta * 0.08 })
  return <group ref={ref} scale={scale}>
    <mesh><icosahedronGeometry args={[0.65, 2]} /><meshStandardMaterial color="#15181d" metalness={0.9} roughness={0.2} /></mesh>
    <mesh scale={1.08}><icosahedronGeometry args={[0.65, 1]} /><meshBasicMaterial color={colors.copper} wireframe transparent opacity={0.55} /></mesh>
    <pointLight color={colors.amber} intensity={18} distance={4} />
  </group>
}

export function MetallicArc({ radius, rotation = [0,0,0], color = colors.copper }: { radius: number; rotation?: [number,number,number]; color?: string }) {
  return <mesh rotation={rotation}><torusGeometry args={[radius, 0.035, 12, 96]} /><meshStandardMaterial color={color} metalness={0.85} roughness={0.25} emissive={color} emissiveIntensity={0.18} /></mesh>
}

export function ConnectionPath({ points, color = colors.copper }: { points: [number,number,number][]; color?: string }) {
  return <Line points={points} color={color} lineWidth={1.25} transparent opacity={0.8} />
}

export function ProductNode({ position, color, active = false }: { position: [number,number,number]; color: string; active?: boolean }) {
  return <group position={position}><mesh><dodecahedronGeometry args={[active ? 0.48 : 0.36, 1]} /><meshStandardMaterial color="#17191e" metalness={0.9} roughness={0.22} emissive={color} emissiveIntensity={active ? 1 : 0.35} /></mesh><pointLight color={color} intensity={active ? 12 : 5} distance={3} /></group>
}

export function DataParticles({ count = 40 }: { count?: number }) {
  const speed = useMemo(() => 0.25, [])
  return <Sparkles count={count} size={1.2} speed={speed} opacity={0.35} color={colors.gold} scale={[8,4,3]} />
}
