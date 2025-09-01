import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Little_witch } from './Little_witch'

const Modelwitch = () => {
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
      {/* Add lights */}
      <ambientLight intensity={3.7} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <OrbitControls
        enablePan={false}
        maxDistance={20}
        minDistance={5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
      />
      <group
        position={[0, -3.5, 0]}
        rotation={[0, -Math.PI / 4, 0]}
      >
        <Little_witch />
      </group>
    </Canvas>
  )
}

export default Modelwitch