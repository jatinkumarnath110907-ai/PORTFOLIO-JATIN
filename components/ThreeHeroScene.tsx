"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function MorphingSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  // Slowly rotate and float
  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = clock.getElapsedTime() * 0.15;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.2;
    meshRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 0.15;
  });

  return (
    <mesh ref={meshRef} scale={1.5}>
      <sphereGeometry args={[1.2, 64, 64]} />
      <MeshDistortMaterial
        color="#10b981"
        attach="material"
        distort={0.35}
        speed={2}
        roughness={0.1}
        metalness={0.8}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

export default function ThreeHeroScene() {
  return (
    <div className="w-full h-full min-h-[350px] flex items-center justify-center relative select-none">
      {/* Glow highlight behind the 3D element */}
      <div className="absolute w-[220px] h-[220px] rounded-full bg-gradient-to-r from-electric-blue to-purple-glow blur-[90px] opacity-35 animate-pulse-slow" />
      
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }} className="relative z-10">
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={2} color="#34d399" />
        <directionalLight position={[-5, 5, -5]} intensity={1.5} color="#00f2fe" />
        <directionalLight position={[0, -5, 2]} intensity={1} color="#059669" />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        
        <MorphingSphere />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
