import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";

function CoreShape({ reducedMotion }) {
  const meshRef = useRef(null);

  useFrame((_, delta) => {
    if (!meshRef.current || reducedMotion) return;
    meshRef.current.rotation.x += delta * 0.18;
    meshRef.current.rotation.y += delta * 0.35;
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.45} floatIntensity={0.8}>
      <mesh ref={meshRef} position={[0, 0.2, 0]}>
        <torusKnotGeometry args={[0.95, 0.3, 220, 32]} />
        <meshStandardMaterial
          color="#8ea4ff"
          metalness={0.72}
          roughness={0.16}
          emissive="#2d3f8f"
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  );
}

function Rings({ reducedMotion }) {
  const ringRefs = useRef([]);
  ringRefs.current = [];

  const rings = useMemo(
    () => [
      { radius: 2.4, y: -0.5, color: "#7c8cff" },
      { radius: 3.1, y: 0.15, color: "#22d3ee" },
      { radius: 3.8, y: 0.7, color: "#a855f7" },
    ],
    []
  );

  useFrame((_, delta) => {
    if (reducedMotion) return;
    ringRefs.current.forEach((ring, idx) => {
      ring.rotation.z += delta * (idx % 2 === 0 ? 0.08 : -0.1);
      ring.rotation.x += delta * 0.04;
    });
  });

  return rings.map((ring, idx) => (
    <mesh
      key={ring.color}
      position={[0, ring.y, -0.6 - idx * 0.4]}
      ref={(el) => {
        if (el) ringRefs.current.push(el);
      }}
    >
      <torusGeometry args={[ring.radius, 0.017, 16, 200]} />
      <meshStandardMaterial color={ring.color} transparent opacity={0.42} emissive={ring.color} emissiveIntensity={0.2} />
    </mesh>
  ));
}

export default function BackgroundScene({ reducedMotion, theme }) {
  const isLight = theme === "light";

  return (
    <div className="scene-wrap" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 1.6]}>
        <color attach="background" args={[isLight ? "#e9edf8" : "#070a14"]} />
        <ambientLight intensity={isLight ? 1.05 : 0.85} />
        <pointLight position={[3, 3, 4]} intensity={isLight ? 2.2 : 3.2} color="#7c8cff" />
        <pointLight position={[-3, -2, 2]} intensity={isLight ? 1.1 : 1.6} color="#22d3ee" />
        <CoreShape reducedMotion={reducedMotion} />
        <Rings reducedMotion={reducedMotion} />
        <Stars radius={85} depth={28} count={isLight ? 900 : 1500} factor={isLight ? 1.8 : 2.6} fade speed={reducedMotion ? 0 : 0.45} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reducedMotion} autoRotateSpeed={0.35} />
      </Canvas>
    </div>
  );
}
