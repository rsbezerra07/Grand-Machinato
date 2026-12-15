import { BrandCore, ConnectionPath, DataParticles, ProductNode, colors } from './primitives'

export default function PlatformScene() {
  return <>
    <ambientLight intensity={0.5}/><hemisphereLight args={['#f29a3f','#08090b',0.7]}/><directionalLight position={[3,4,5]} intensity={2}/>
    <group rotation={[0.12,-0.15,0]}>
      <BrandCore scale={0.72}/>
      <ProductNode position={[-2.3,-0.25,0]} color={colors.copper}/>
      <ProductNode position={[0,1.65,0]} color={colors.violet} active/>
      <ProductNode position={[2.3,-0.25,0]} color={colors.amber}/>
      <ConnectionPath points={[[-1.95,-.2,0],[0,.25,0],[0,1.25,0]]}/>
      <ConnectionPath points={[[0,1.25,0],[0,.25,0],[1.95,-.2,0]]} color={colors.violet}/>
      <ConnectionPath points={[[-1.95,-.3,0],[0,-1.1,0],[1.95,-.3,0]]} color={colors.amber}/>
      <DataParticles count={28}/>
    </group>
  </>
}
