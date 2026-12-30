"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function SculpturalShapes() {
  const torusRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (torusRef.current) {
      torusRef.current.rotation.x = THREE.MathUtils.lerp(
        torusRef.current.rotation.x,
        0.35 + pointer.y * 0.25 + Math.sin(t * 0.3) * 0.1,
        delta * 2
      );
      torusRef.current.rotation.y = THREE.MathUtils.lerp(
        torusRef.current.rotation.y,
        t * 0.14 + pointer.x * 0.35,
        delta * 2
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.08;
      ringRef.current.rotation.x = 1.1 + pointer.y * 0.15;
    }
  });

  return (
    <group position={[-0.6, 0.1, -1.2]}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.6}>
        <mesh ref={torusRef} scale={1.45}>
          <torusKnotGeometry args={[1.15, 0.32, 128, 24]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.6}
            chromaticAberration={0.04}
            anisotropy={0.2}
            distortion={0.15}
            distortionScale={0.2}
            temporalDistortion={0.1}
            color="#fb923c"
            roughness={0.22}
            metalness={0.15}
            opacity={0.55}
            transparent
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} position={[0.4, -0.2, -0.8]} scale={2.4}>
        <torusGeometry args={[1.2, 0.025, 16, 100]} />
        <meshStandardMaterial
          color="#fed7aa"
          emissive="#ea580c"
          emissiveIntensity={0.6}
          roughness={0.3}
          metalness={0.8}
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  );
}

function AmberParticles({ count = 90 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.025;
    pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        color="#ffedd5"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function HeroScene3D() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 opacity-80">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.7} color="#fff7ed" />
        <directionalLight position={[4, 5, 4]} intensity={2.2} color="#fb923c" />
        <pointLight position={[-4, -2, 2]} intensity={1.8} color="#ea580c" />
        <SculpturalShapes />
        <AmberParticles count={85} />
      </Canvas>
    </div>
  );
}
