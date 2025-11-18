"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Icosahedron, Environment } from "@react-three/drei";

function FloatingShape() {
  return (
    <Float speed={2} rotationIntensity={1.2} floatIntensity={1.2}>
      <Icosahedron args={[1.2, 0]}>
        <meshStandardMaterial
          color="#a855f7"
          metalness={0.6}
          roughness={0.2}
          emissive="#6366f1"
          emissiveIntensity={0.4}
        />
      </Icosahedron>
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <color attach="background" args={["#020617"]} />
        <ambientLight intensity={0.6} />
        <spotLight position={[6, 6, 2]} intensity={1.5} angle={0.6} penumbra={0.5} />
        <FloatingShape />
        <Environment preset="night" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
      </Canvas>
    </div>
  );
}
