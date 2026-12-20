"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { skillCategories, type SkillCategory } from "@/data/skills";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WebGLErrorBoundary, detectWebGLSupport } from "./WebGLErrorBoundary";

interface EcosystemProps {
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
}

/**
 * Renders a crisp rounded pill label directly onto a WebGL CanvasTexture sprite.
 * Avoids drei's `<Html>` nested React root, eliminating synchronous root unmount
 * race conditions under React 19 Strict Mode.
 */
function createLabelTexture(
  label: string,
  isActive: boolean,
  isHovered: boolean
): { texture: THREE.CanvasTexture; aspect: number } {
  const text = label.toUpperCase();
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const fontSize = 30;
  const padX = 34;
  const height = 76;
  const radius = height / 2;
  const font = `700 ${fontSize}px "Space Mono", ui-monospace, monospace`;

  let textWidth = text.length * 20;
  if (ctx) {
    ctx.font = font;
    textWidth = Math.ceil(ctx.measureText(text).width);
  }

  const width = Math.max(180, textWidth + padX * 2);
  canvas.width = width;
  canvas.height = height;

  if (ctx) {
    ctx.clearRect(0, 0, width, height);

    // Draw pill background
    ctx.beginPath();
    ctx.moveTo(radius, 3);
    ctx.lineTo(width - radius, 3);
    ctx.arc(width - radius, height / 2, radius - 3, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(radius, height - 3);
    ctx.arc(radius, height / 2, radius - 3, Math.PI / 2, -Math.PI / 2);
    ctx.closePath();

    if (isActive) {
      ctx.fillStyle = "#7C3AED";
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#C4B5FD";
      ctx.stroke();
    } else if (isHovered) {
      ctx.fillStyle = "rgba(24, 20, 44, 0.96)";
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#A78BFA";
      ctx.stroke();
    } else {
      ctx.fillStyle = "rgba(8, 8, 16, 0.92)";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(139, 92, 246, 0.55)";
      ctx.stroke();
    }

    // Crisp uppercase monospace text
    ctx.font = font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isActive || isHovered ? "#FFFFFF" : "#C4B5FD";
    ctx.fillText(text, width / 2, height / 2 + 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  return { texture, aspect: width / height };
}

function OrbitingCategory({
  category,
  index,
  isActive,
  onSelectCategory,
  reducedMotion,
}: {
  category: SkillCategory;
  index: number;
  isActive: boolean;
  onSelectCategory: (id: string) => void;
  reducedMotion: boolean;
}) {
  const orbitRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const startAngle = useMemo(
    () => (index / skillCategories.length) * Math.PI * 2,
    [index]
  );

  const labelAsset = useMemo(
    () => createLabelTexture(category.shortLabel, isActive, hovered),
    [category.shortLabel, isActive, hovered]
  );

  useEffect(() => {
    return () => {
      labelAsset.texture.dispose();
    };
  }, [labelAsset]);

  useEffect(() => {
    if (!hovered) return;
    const prev = document.body.style.cursor;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = prev;
    };
  }, [hovered]);

  useFrame((state) => {
    if (!orbitRef.current) return;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const angle = startAngle + t * category.orbitSpeed * (isActive ? 0.5 : 1);
    orbitRef.current.position.set(
      Math.cos(angle) * category.orbitRadius,
      Math.sin(angle * 1.1) * 0.42,
      Math.sin(angle) * category.orbitRadius
    );
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelectCategory(category.id);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(false);
  };

  const spriteHeight = isActive ? 0.54 : hovered ? 0.5 : 0.44;
  const spriteWidth = spriteHeight * labelAsset.aspect;

  return (
    <group rotation={[category.orbitTilt, 0, category.orbitTilt * 0.4]}>
      {/* Orbit track */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[category.orbitRadius, isActive ? 0.022 : 0.008, 12, 100]} />
        <meshBasicMaterial
          color={isActive ? "#C4B5FD" : "#8B5CF6"}
          transparent
          opacity={isActive ? 0.85 : hovered ? 0.5 : 0.24}
        />
      </mesh>

      {/* Orbiting node + native WebGL pill label */}
      <group ref={orbitRef}>
        <mesh
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <octahedronGeometry args={[isActive ? 0.28 : hovered ? 0.22 : 0.17, 0]} />
          <meshStandardMaterial
            color={isActive ? "#FFFFFF" : category.accent}
            emissive={isActive ? "#A78BFA" : hovered ? "#8B5CF6" : "#6D28D9"}
            emissiveIntensity={isActive ? 1.4 : hovered ? 1.0 : 0.65}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>

        <sprite
          position={[0, isActive ? 0.62 : 0.5, 0]}
          scale={[spriteWidth, spriteHeight, 1]}
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <spriteMaterial
            map={labelAsset.texture}
            transparent
            depthWrite={false}
          />
        </sprite>
      </group>
    </group>
  );
}

function TechCore({
  activeCategoryId,
  onSelectCategory,
  reducedMotion,
}: EcosystemProps & { reducedMotion: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y += dt * 0.45;
      coreRef.current.rotation.x += dt * 0.2;
    }
    if (cageRef.current && !reducedMotion) {
      cageRef.current.rotation.y -= dt * 0.25;
      cageRef.current.rotation.z += dt * 0.15;
    }
  });

  return (
    <group scale={0.78}>
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={reducedMotion ? 0 : 0.28}>
        <mesh ref={coreRef}>
          <boxGeometry args={[1.05, 1.05, 1.05]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#7C3AED"
            emissiveIntensity={0.9}
            metalness={0.65}
            roughness={0.22}
          />
        </mesh>
        <mesh ref={cageRef}>
          <octahedronGeometry args={[1.38, 0]} />
          <meshBasicMaterial color="#C4B5FD" wireframe transparent opacity={0.4} />
        </mesh>
      </Float>

      {skillCategories.map((cat, idx) => (
        <OrbitingCategory
          key={cat.id}
          category={cat}
          index={idx}
          isActive={cat.id === activeCategoryId}
          onSelectCategory={onSelectCategory}
          reducedMotion={reducedMotion}
        />
      ))}

      <Sparkles
        count={reducedMotion ? 20 : 50}
        scale={11}
        size={1.4}
        speed={reducedMotion ? 0 : 0.2}
        color="#A78BFA"
        opacity={0.45}
      />
    </group>
  );
}

function TechFallbackOrbit({ activeCategoryId, onSelectCategory }: EcosystemProps) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-72 w-72 sm:h-80 sm:w-80">
        <div className="animate-slow-spin absolute inset-0 rounded-full border border-[#8B5CF6]/30" />
        <div className="animate-slow-spin-reverse absolute inset-7 rounded-full border border-[#A78BFA]/25" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#C4B5FD]/50 bg-[#8B5CF6]/20 shadow-[0_0_40px_rgba(139,92,246,0.4)]">
            <span className="font-mono-tech text-xs font-bold tracking-widest text-white">
              &lt;/&gt;
            </span>
          </div>
        </div>
        {skillCategories.map((cat, idx) => {
          const angle = (idx / skillCategories.length) * 360 - 90;
          const rad = (angle * Math.PI) / 180;
          const x = 50 + Math.cos(rad) * 44;
          const y = 50 + Math.sin(rad) * 44;
          const active = cat.id === activeCategoryId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`font-mono-tech absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1 text-xs uppercase tracking-[0.14em] transition cursor-pointer ${
                active
                  ? "border-[#C4B5FD] bg-[var(--accent-solid)] text-white shadow-[0_0_20px_rgba(124,58,237,0.6)]"
                  : "border-[#8B5CF6]/35 bg-[#10101A] text-[#C4B5FD] hover:border-[#A78BFA]"
              }`}
            >
              {cat.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TechEcosystem(props: EcosystemProps) {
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
    return <TechFallbackOrbit {...props} />;
  }

  return (
    <WebGLErrorBoundary fallback={<TechFallbackOrbit {...props} />}>
      <div ref={containerRef} className="relative h-full w-full">
        <Canvas
          frameloop={inView ? "always" : "demand"}
          camera={{ position: [0, 3.2, 8.8], fov: 44 }}
          dpr={[1, maxDpr]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[6, 6, 6]} intensity={2.2} color="#C4B5FD" />
          <pointLight position={[-6, -4, 4]} intensity={1.5} color="#8B5CF6" />
          <TechCore {...props} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
