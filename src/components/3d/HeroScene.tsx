"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WebGLErrorBoundary, detectWebGLSupport } from "./WebGLErrorBoundary";

function GeometricCore({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const nodes = useMemo(() => {
    return Array.from({ length: 14 }, (_, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / 14);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const radius = 2.15 + (idx % 3) * 0.35;
      return new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );
    });
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerTarget.current.x * 0.45 + state.clock.elapsedTime * 0.12,
        dt * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointerTarget.current.y * 0.28,
        dt * 2.5
      );
    }
    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y += dt * 0.35;
      coreRef.current.rotation.z += dt * 0.18;
    }
    if (outerRef.current && !reducedMotion) {
      outerRef.current.rotation.x -= dt * 0.16;
      outerRef.current.rotation.y -= dt * 0.2;
    }
    if (ring1Ref.current && !reducedMotion) {
      ring1Ref.current.rotation.z += dt * 0.26;
    }
    if (ring2Ref.current && !reducedMotion) {
      ring2Ref.current.rotation.x += dt * 0.2;
      ring2Ref.current.rotation.z -= dt * 0.18;
    }
    if (ring3Ref.current && !reducedMotion) {
      ring3Ref.current.rotation.y += dt * 0.22;
    }
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.8}
        rotationIntensity={reducedMotion ? 0 : 0.3}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        {/* Inner glowing crystalline core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#7C3AED"
            emissiveIntensity={0.85}
            roughness={0.18}
            metalness={0.7}
            transparent
            opacity={0.88}
          />
        </mesh>

        {/* Outer geometric wireframe shell */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.58, 1]} />
          <meshBasicMaterial
            color="#C4B5FD"
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* Energy Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.2, 0.3, 0]}>
          <torusGeometry args={[2.15, 0.018, 16, 120]} />
          <meshBasicMaterial color="#A78BFA" transparent opacity={0.72} />
        </mesh>

        {/* Energy Ring 2 */}
        <mesh ref={ring2Ref} rotation={[Math.PI / 3.4, -0.65, 0.2]}>
          <torusGeometry args={[2.55, 0.012, 16, 120]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.5} />
        </mesh>

        {/* Energy Ring 3 */}
        <mesh ref={ring3Ref} rotation={[-Math.PI / 3.8, 0.9, 0.5]}>
          <torusGeometry args={[2.9, 0.008, 12, 120]} />
          <meshBasicMaterial color="#C4B5FD" transparent opacity={0.32} />
        </mesh>

        {/* Orbiting geometric nodes */}
        {nodes.map((pos, index) => (
          <mesh key={index} position={pos}>
            <octahedronGeometry args={[index % 3 === 0 ? 0.08 : 0.048, 0]} />
            <meshBasicMaterial
              color={index % 2 === 0 ? "#C4B5FD" : "#8B5CF6"}
            />
          </mesh>
        ))}
      </Float>

      <Sparkles
        count={reducedMotion ? 25 : 70}
        scale={7.2}
        size={1.6}
        speed={reducedMotion ? 0 : 0.25}
        color="#C4B5FD"
        opacity={0.55}
      />
    </group>
  );
}

function HeroFallbackVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <Image
        src="/images/hero-crystal-fallback.jpg"
        alt="Abstract glowing purple geometric crystal"
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        priority
        className="object-cover opacity-80 mix-blend-screen"
      />
    </div>
  );
}

export function HeroScene() {
  const reducedMotion = useReducedMotion();
  const [maxDpr, setMaxDpr] = useState(1.5);
  const [webglReady, setWebglReady] = useState(false);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMaxDpr(window.matchMedia("(pointer: coarse)").matches ? 1.15 : 1.5);
    setWebglReady(detectWebGLSupport());
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [webglReady]);

  if (!webglReady) {
    return <HeroFallbackVisual />;
  }

  return (
    <WebGLErrorBoundary fallback={<HeroFallbackVisual />}>
      <div ref={containerRef} className="relative h-full w-full" aria-hidden="true">
        <Canvas
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 0, 6.9], fov: 42 }}
          dpr={[1, maxDpr]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[5, 4, 5]} intensity={2.4} color="#C4B5FD" />
          <pointLight position={[-5, -4, 3]} intensity={1.8} color="#8B5CF6" />
          <pointLight position={[0, 0, -4]} intensity={1.2} color="#6D28D9" />
          <GeometricCore reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
