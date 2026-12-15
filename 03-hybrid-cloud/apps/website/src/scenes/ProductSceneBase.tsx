import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { ConnectionPath, ProductNode, colors } from './primitives'

function AnimatedSignal({ points, color }: { points: [number,number,number][]; color: string }) {
  const ref=useRef<THREE.Mesh>(null)
  const curve=useMemo(()=>new THREE.CatmullRomCurve3(points.map((p)=>new THREE.Vector3(...p))),[points])
  useFrame(({clock})=>{if(ref.current)ref.current.position.copy(curve.getPointAt((clock.elapsedTime*.12)%1))})
  return <mesh ref={ref}><sphereGeometry args={[.09,16,16]}/><meshBasicMaterial color={color}/><pointLight color={color} intensity={8} distance={1.5}/></mesh>
}

export function ProductSceneBase({ variant }: { variant: 'nexus' | 'atlas' | 'flow' }) {
  const palette = variant === 'atlas' ? colors.violet : variant === 'flow' ? colors.amber : colors.copper
  const points: [number,number,number][] = variant === 'flow'
    ? [[-3,0,0],[-1.8,.5,0],[-.6,-.25,0],[.6,.5,0],[1.8,-.25,0],[3,.2,0]]
    : [[-2.7,0,0],[-1.35,variant==='atlas'?.8:.2,0],[0,0,0],[1.35,variant==='atlas'?.8:-.2,0],[2.7,0,0]]
  return <><ambientLight intensity={0.5}/><hemisphereLight args={['#f5bc68','#08090b',0.65]}/><directionalLight position={[3,4,5]} intensity={2.2}/><group rotation={[.15,-.12,0]}>
    <ConnectionPath points={points} color={palette}/>
    <AnimatedSignal points={points} color={variant==='atlas'?colors.gold:colors.violet}/>
    {points.map((p,i)=><ProductNode key={i} position={p} color={i===Math.floor(points.length/2)?colors.violet:(i===points.length-1?colors.amber:palette)} active={i===Math.floor(points.length/2)}/>) }
    {variant==='atlas' && points.slice(1,-1).map((p,i)=><group key={i}><ConnectionPath points={[[p[0],p[1],0],[p[0]*.75,-1.1,i%2?.3:-.3]]} color={colors.gold}/><mesh position={[p[0]*.75,-1.1,i%2?.3:-.3]} rotation={[0,.2*i,.12]}><boxGeometry args={[.45,.58,.04]}/><meshStandardMaterial color="#24262c" metalness={.7} emissive={colors.gold} emissiveIntensity={.2}/></mesh></group>)}
    {variant==='nexus' && <><mesh position={[-3.25,0,0]}><boxGeometry args={[.35,.9,.7]}/><meshStandardMaterial color="#17191e" metalness={.9}/></mesh><mesh position={[3.25,.2,0]}><boxGeometry args={[.35,.9,.7]}/><meshStandardMaterial color="#17191e" metalness={.9} emissive={colors.amber} emissiveIntensity={.25}/></mesh></>}
  </group></>
}
