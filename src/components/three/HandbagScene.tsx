
"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  Sparkles,
} from "@react-three/drei";

function Handbag() {
  const group = useRef<THREE.Group>(null!);

  // Mouse movement controls the handbag's rotation.
  useFrame((state, delta) => {
    if (!group.current) return;

    const targetY = state.pointer.x * 0.32;
    const targetX = -state.pointer.y * 0.14;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY,
      3,
      delta
    );

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      3,
      delta
    );

    group.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.45) * 0.025;
  });

  // Main sculptural handbag body.
  const bodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(-1.15, 0.12);
    shape.bezierCurveTo(-1.3, 0.2, -1.34, 0.45, -1.28, 0.72);
    shape.lineTo(-1.17, 1.35);
    shape.bezierCurveTo(-1.14, 1.52, -1.02, 1.58, -0.82, 1.58);
    shape.lineTo(0.82, 1.58);
    shape.bezierCurveTo(1.02, 1.58, 1.14, 1.52, 1.17, 1.35);
    shape.lineTo(1.28, 0.72);
    shape.bezierCurveTo(1.34, 0.45, 1.3, 0.2, 1.15, 0.12);
    shape.bezierCurveTo(0.75, -0.02, -0.75, -0.02, -1.15, 0.12);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 1,
      bevelSize: 0.075,
      bevelThickness: 0.09,
      curveSegments: 24,
    });
  }, []);

  // Curved handle.
  const handleGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.78, 1.48, 0.16),
      new THREE.Vector3(-0.82, 2.05, 0.14),
      new THREE.Vector3(-0.58, 2.55, 0.12),
      new THREE.Vector3(0, 2.68, 0.12),
      new THREE.Vector3(0.58, 2.55, 0.12),
      new THREE.Vector3(0.82, 2.05, 0.14),
      new THREE.Vector3(0.78, 1.48, 0.16),
    ]);

    return new THREE.TubeGeometry(curve, 80, 0.065, 16, false);
  }, []);

  return (
    <group ref={group} position={[0, -0.45, 0]}>
      {/* Main leather body */}
      <mesh
        geometry={bodyGeometry}
        castShadow
        receiveShadow
        position={[0, 0, -0.24]}
      >
        <meshPhysicalMaterial
          color="#481b2b"
          roughness={0.29}
          metalness={0.04}
          clearcoat={0.75}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Leather handle */}
      <mesh geometry={handleGeometry} castShadow>
        <meshPhysicalMaterial
          color="#481b2b"
          roughness={0.3}
          clearcoat={0.7}
        />
      </mesh>

      {/* Front clasp */}
      <mesh position={[0, 0.86, 0.39]} castShadow>
        <boxGeometry args={[0.22, 0.29, 0.08]} />
        <meshStandardMaterial
          color="#c6a46a"
          metalness={0.85}
          roughness={0.24}
        />
      </mesh>

      {/* Clasp centre detail */}
      <mesh position={[0, 0.86, 0.44]}>
        <sphereGeometry args={[0.055, 24, 24]} />
        <meshStandardMaterial
          color="#f0d7a1"
          metalness={0.9}
          roughness={0.16}
        />
      </mesh>

      {/* Handle attachment hardware */}
      {[-0.79, 0.79].map((x) => (
        <mesh key={x} position={[x, 1.48, 0.17]} castShadow>
          <torusGeometry args={[0.105, 0.025, 12, 32]} />
          <meshStandardMaterial
            color="#c6a46a"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function SurrealEnvironment() {
  return (
    <>
      {/* Large floating architectural ring */}
      <Float
        speed={0.7}
        rotationIntensity={0.12}
        floatIntensity={0.18}
      >
        <mesh
          position={[0.15, 0.55, -1.5]}
          rotation={[0.3, 0.2, -0.3]}
        >
          <torusGeometry args={[2.05, 0.075, 24, 120]} />
          <meshStandardMaterial
            color="#b4a1ba"
            roughness={0.42}
            metalness={0.22}
          />
        </mesh>
      </Float>

      {/* Smaller floating ring */}
      <Float
        speed={1}
        rotationIntensity={0.2}
        floatIntensity={0.3}
      >
        <mesh
          position={[-2.15, 1.15, -0.5]}
          rotation={[0.8, 0.4, 0.5]}
        >
          <torusGeometry args={[0.48, 0.045, 16, 80]} />
          <meshStandardMaterial
            color="#d5b995"
            roughness={0.3}
            metalness={0.35}
          />
        </mesh>
      </Float>

      {/* Floating sculptural sphere */}
      <Float
        speed={1.3}
        rotationIntensity={0.35}
        floatIntensity={0.6}
      >
        <mesh position={[2.1, 1.4, -0.7]}>
          <icosahedronGeometry args={[0.28, 2]} />
          <meshPhysicalMaterial
            color="#d5a3a0"
            roughness={0.2}
            metalness={0.25}
            clearcoat={1}
          />
        </mesh>
      </Float>

      {/* Gallery pedestal */}
      <mesh position={[0, -1.52, 0]} receiveShadow>
        <cylinderGeometry args={[1.45, 1.55, 0.22, 96]} />
        <meshStandardMaterial
          color="#c9b9ac"
          roughness={0.7}
        />
      </mesh>

      {/* Fine atmospheric particles */}
      <Sparkles
        count={45}
        scale={[7, 5, 4]}
        size={2}
        speed={0.25}
        opacity={0.35}
        color="#fff4e8"
      />
    </>
  );
}

function SceneContents() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[-4, 6, 5]}
        intensity={3}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <pointLight
        position={[4, 2, 3]}
        intensity={35}
        color="#e8c9bc"
      />

      <pointLight
        position={[-3, 1, -2]}
        intensity={22}
        color="#b7a4d1"
      />

      <SurrealEnvironment />

      <Float
        speed={0.8}
        rotationIntensity={0.025}
        floatIntensity={0.12}
      >
        <Handbag />
      </Float>

      <ContactShadows
        position={[0, -1.39, 0]}
        opacity={0.35}
        scale={5}
        blur={2.5}
        far={3}
      />
    </>
  );
}

export default function HandbagScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [0, 0.45, 8],
        fov: 36,
      }}
      gl={{
        antialias: true,
        alpha: true,
      }}
    >
      <SceneContents />
    </Canvas>
  );
}
