import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, ContactShadows, OrbitControls } from '@react-three/drei';

const ORANGE = '#ff6a00', BLUE = '#1f5bff', INK = '#0b0d12';

// Main orange parcel with tape and a label, slowly spinning.
function Parcel() {
  const g = useRef();
  useFrame((_, dt) => { g.current.rotation.y += dt * 0.45; });
  return (
    <group ref={g} position={[0, 0.1, 0]}>
      <RoundedBox args={[1.7, 1.3, 1.7]} radius={0.07} smoothness={4} position={[0, 0.65, 0]} castShadow>
        <meshStandardMaterial color={ORANGE} roughness={0.45} />
      </RoundedBox>
      <mesh position={[0, 0.652, 0]}><boxGeometry args={[0.32, 1.32, 1.72]} /><meshStandardMaterial color="#ffe1c7" roughness={0.6} /></mesh>
      <mesh position={[0.55, 0.75, 0.86]}><boxGeometry args={[0.62, 0.42, 0.02]} /><meshStandardMaterial color="#ffffff" /></mesh>
      <mesh position={[0.55, 0.65, 0.875]}><boxGeometry args={[0.46, 0.05, 0.01]} /><meshStandardMaterial color={INK} /></mesh>
      <mesh position={[0.4, 0.82, 0.875]}><boxGeometry args={[0.2, 0.08, 0.01]} /><meshStandardMaterial color={BLUE} /></mesh>
    </group>
  );
}

// Delivery truck driving around the parcel on a ring road.
function Truck() {
  const g = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.55;
    g.current.position.set(Math.cos(t) * 3.4, 0.05, Math.sin(t) * 3.4);
    g.current.rotation.y = -t - Math.PI / 2; // face the direction of travel
  });
  const wheel = (x, z) => (
    <mesh key={`${x}${z}`} position={[x, 0.17, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.17, 0.17, 0.1, 20]} /><meshStandardMaterial color={INK} />
    </mesh>
  );
  return (
    <group ref={g} scale={0.75}>
      <RoundedBox args={[1.3, 0.78, 0.72]} radius={0.04} position={[-0.2, 0.6, 0]} castShadow><meshStandardMaterial color="#ffffff" /></RoundedBox>
      <mesh position={[-0.2, 0.42, 0]}><boxGeometry args={[1.32, 0.12, 0.74]} /><meshStandardMaterial color={ORANGE} /></mesh>
      <RoundedBox args={[0.5, 0.58, 0.72]} radius={0.04} position={[0.7, 0.46, 0]} castShadow><meshStandardMaterial color={BLUE} /></RoundedBox>
      <mesh position={[0.96, 0.58, 0]}><boxGeometry args={[0.02, 0.26, 0.52]} /><meshStandardMaterial color="#cfe0ff" /></mesh>
      {[[-0.6, 0.38], [-0.6, -0.38], [0.1, 0.38], [0.1, -0.38], [0.75, 0.38], [0.75, -0.38]].map(([x, z]) => wheel(x, z))}
    </group>
  );
}

// Orange location pin hovering over a ring.
function Pin() {
  return (
    <Float speed={2} floatIntensity={0.6} position={[-2.3, 2, 0.6]}>
      <mesh rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.24, 0.55, 24]} /><meshStandardMaterial color={ORANGE} /></mesh>
      <mesh position={[0, 0.36, 0]}><sphereGeometry args={[0.3, 24, 24]} /><meshStandardMaterial color={ORANGE} /></mesh>
      <mesh position={[0, 0.36, 0.2]}><sphereGeometry args={[0.1, 16, 16]} /><meshStandardMaterial color="#fff" /></mesh>
    </Float>
  );
}

const Mini = ({ color, pos, s }) => (
  <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.4} position={pos}>
    <RoundedBox args={[s, s, s]} radius={0.04} castShadow><meshStandardMaterial color={color} roughness={0.5} /></RoundedBox>
  </Float>
);

export default function Hero3D() {
  return (
    <Canvas shadows dpr={[1, 1.75]} camera={{ position: [6.6, 4.5, 7.8], fov: 36 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
      <pointLight position={[-4, 3, -2]} intensity={14} color={BLUE} />
      <pointLight position={[3, 1.5, 4]} intensity={10} color={ORANGE} />
      <Parcel />
      <Truck />
      <Pin />
      <Mini color={BLUE} pos={[2.3, 2.1, 0.4]} s={0.5} />
      <Mini color={INK} pos={[-2.6, 0.9, -1.2]} s={0.42} />
      <Mini color="#ffffff" pos={[2.5, 0.8, 1.6]} s={0.36} />
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><torusGeometry args={[3.4, 0.03, 8, 120]} /><meshBasicMaterial color={BLUE} transparent opacity={0.3} /></mesh>
      <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={12} blur={2.6} far={4} />
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.9} maxPolarAngle={1.45} />
    </Canvas>
  );
}
