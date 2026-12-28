"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const LEN = 6.2; // ribbon length
const WID = 0.72;

/**
 * A length of silk hanging from the top corner, twisting as it falls. The cross-section
 * rotates along its length, so folds catch the light like real chiffon instead of a flat sheet.
 */
function Silk({ pointer, animate, small }: { pointer: React.RefObject<{ x: number; y: number }>; animate: boolean; small: boolean }) {
  const geo = useRef<THREE.PlaneGeometry>(null);
  const grp = useRef<THREE.Group>(null);
  const segs: [number, number] = small ? [14, 70] : [28, 150];
  const base = useRef<Float32Array | null>(null);
  const ptr = useRef({ x: 0, y: 0 });

  const colors = useMemo(() => {
    const n = (segs[0] + 1) * (segs[1] + 1);
    const arr = new Float32Array(n * 3);
    const a = new THREE.Color("#F2E7D3");
    const b = new THREE.Color("#C9A98A");
    const c = new THREE.Color("#5c2e3b");
    const tmp = new THREE.Color();
    for (let j = 0; j <= segs[1]; j++) {
      const v = j / segs[1];
      tmp.copy(v < 0.5 ? a.clone().lerp(b, v * 2) : b.clone().lerp(c, (v - 0.5) * 2));
      for (let i = 0; i <= segs[0]; i++) tmp.toArray(arr, (j * (segs[0] + 1) + i) * 3);
    }
    return arr;
  }, [segs[0], segs[1]]);

  const update = (t: number) => {
    const g = geo.current;
    if (!g) return;
    const pos = g.attributes.position as THREE.BufferAttribute;
    if (!base.current) base.current = (pos.array as Float32Array).slice();
    const b = base.current;
    for (let k = 0; k < pos.count; k++) {
      const u = b[k * 3] / WID; // -.5 .. .5 across
      const v = 0.5 - b[k * 3 + 1] / LEN; // 0 top .. 1 bottom
      const free = Math.pow(v, 1.2);
      const twist = Math.sin(v * 3.6 - t * 0.55) * 1.5 * free + v * 0.5 + ptr.current.x * 0.5 * free;
      const w = WID * (0.8 + 0.35 * Math.sin(v * 5 + t * 0.3));
      const pleat = Math.sin(u * 22 + v * 4) * 0.035 * (0.3 + free) + Math.sin(u * 9 - v * 7 + t * 0.8) * 0.03 * free;
      const lx = u * w;
      const x = lx * Math.cos(twist) + Math.sin(v * 3 - t * 0.7) * 0.3 * free + ptr.current.x * 0.25 * free;
      const z = lx * Math.sin(twist) + Math.cos(v * 4.2 - t * 0.9) * 0.3 * free + pleat;
      pos.setXYZ(k, x, b[k * 3 + 1], z);
    }
    pos.needsUpdate = true;
    g.computeVertexNormals();
  };

  useEffect(() => {
    if (!animate) update(2.2);
  });

  useFrame((s) => {
    const p = pointer.current ?? { x: 0, y: 0 };
    ptr.current.x += (p.x - ptr.current.x) * 0.04;
    ptr.current.y += (p.y - ptr.current.y) * 0.04;
    update(s.clock.elapsedTime);
    if (grp.current) grp.current.rotation.z = -0.06 + ptr.current.x * 0.03;
  });

  return (
    <group ref={grp} position={[0.42, 0, 0]}>
      <mesh>
        <planeGeometry ref={geo} args={[WID, LEN, segs[0], segs[1]]}>
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </planeGeometry>
        <meshPhysicalMaterial
          vertexColors
          side={THREE.DoubleSide}
          transparent
          opacity={0.92}
          roughness={0.42}
          metalness={0.05}
          sheen={1}
          sheenRoughness={0.3}
          sheenColor="#fff4e0"
          clearcoat={0.15}
        />
      </mesh>
    </group>
  );
}

export default function HeroFabric({
  pointer,
  active,
  reduceMotion,
  small,
}: {
  pointer: React.RefObject<{ x: number; y: number }>;
  active: boolean;
  reduceMotion: boolean;
  small: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 38 }}
      dpr={[1, small ? 1.25 : 1.75]}
      frameloop={active && !reduceMotion ? "always" : "demand"}
      gl={{ alpha: true, antialias: !small, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.7} color="#fff6e6" />
      <directionalLight position={[-2.5, 3, 3]} intensity={2.4} color="#ffe8c8" />
      <directionalLight position={[3, -1, -1]} intensity={1.1} color="#d9a9a0" />
      <Silk pointer={pointer} animate={active && !reduceMotion} small={small} />
    </Canvas>
  );
}
