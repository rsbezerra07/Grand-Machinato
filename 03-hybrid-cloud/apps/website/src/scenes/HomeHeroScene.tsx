import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { BrandCore, ConnectionPath, DataParticles, MetallicArc, colors } from './primitives'

export default function HomeHeroScene() {
  const group = useRef<THREE.Group>(null)
  const pointer = useThree((s) => s.pointer)
  useFrame((_, delta) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.16, 4, delta)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, pointer.y * -0.08, 4, delta)
  })
  return <>
    <ambientLight intensity={0.35}/><hemisphereLight args={['#f5bc68','#08090b',0.8]}/><directionalLight position={[4,4,5]} intensity={2.4} color="#ffd8b2" />
    <group ref={group} position={[1.35,0,0]}>
      <BrandCore scale={1.15}/>
      <MetallicArc radius={1.35} rotation={[1.18,0.25,0.25]} />
      <MetallicArc radius={1.75} rotation={[0.35,1.2,0.15]} color={colors.amber}/>
      <MetallicArc radius={2.15} rotation={[1.45,0.25,1.0]} color={colors.violet}/>
      {[-1,0,1].map((x) => <mesh key={x} position={[x*1.55,-1.1+x*.12,0]}><sphereGeometry args={[0.09,16,16]}/><meshBasicMaterial color={x===0?colors.violet:colors.amber}/></mesh>)}
      <ConnectionPath points={[[0,0,0],[-1.55,-1.22,0]]}/><ConnectionPath points={[[0,0,0],[0,-1.1,0]]} color={colors.violet}/><ConnectionPath points={[[0,0,0],[1.55,-.98,0]]} color={colors.amber}/>
      <DataParticles count={48}/>
    </group>
  </>
}
