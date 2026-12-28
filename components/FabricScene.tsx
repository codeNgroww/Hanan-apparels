"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const W = 4.2;
const H = 2.6;

/** Small procedural floral print in the brand colours, so no image has to download. */
function makePrint() {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#5a303d";
  g.fillRect(0, 0, 512, 512);
  const flower = (x: number, y: number, r: number, rot: number) => {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.fillStyle = "#dcc8aa";
    for (let i = 0; i < 6; i++) {
      g.rotate(Math.PI / 3);
      g.beginPath();
      g.ellipse(0, -r * 0.62, r * 0.3, r * 0.5, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "#8A6650";
    g.beginPath();
    g.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    g.fill();
    g.restore();
  };
  const leaf = (x: number, y: number, rot: number) => {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.fillStyle = "rgba(216,195,165,.5)";
    g.beginPath();
    g.ellipse(0, 0, 8, 24, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  };
  const spots: [number, number, number][] = [
    [128, 128, 44], [384, 128, 30], [256, 320, 44], [0, 320, 30], [512, 320, 30], [128, 448, 30], [384, 448, 30],
  ];
  for (const [x, y, r] of spots) for (const dy of [-512, 0, 512]) flower(x, y + dy, r, x + y);
  for (const [x, y, r] of [[256, 128, 0.6], [128, 320, 2.1], [384, 320, 1.1], [256, 480, 0.4], [0, 128, 1.7], [512, 128, 1.7]]) leaf(x, y, r);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/**
 * The cloth is simulated entirely on the GPU: the vertex shader displaces a flat grid and derives
 * exact normals from the height function, and the fragment shader adds woven-thread detail,
 * soft wrap lighting, a silk-like sheen and fold-depth shadowing. No CPU work per frame.
 */
const vertex = /* glsl */ `
uniform float uTime, uUnfold, uEnergy;
uniform vec2 uPtr;
varying vec2 vUv;
varying vec3 vNormalV;
varying vec3 vViewDir;
varying float vH;

const float W = ${W.toFixed(2)};
const float H = ${H.toFixed(2)};

float hgt(vec2 p) {
  float gathered = 1.0 - uUnfold;
  float free = 0.25 + 0.75 * (1.0 - (p.y + H * 0.5) / H);       // pinned along the top edge
  float pleat = sin(p.x * 9.0 + sin(p.y * 1.2) * 0.6) * (0.05 + 0.3 * gathered);  // accordion folds while gathered
  pleat += sin(p.x * 3.3 + p.y * 0.7) * 0.12 * gathered;
  float wave = sin(p.x * 1.5 + uTime * 0.9) * 0.28 + sin(p.y * 2.1 - uTime * 0.7 + p.x * 0.8) * 0.12;
  float touch = exp(-dot(p - uPtr, p - uPtr) * 1.4) * 0.3;
  return (pleat + wave * (0.7 + uEnergy) + touch) * free + pleat * 0.4;
}

void main() {
  vec2 p = position.xy;
  float s = mix(0.5, 1.0, uUnfold);                              // cloth opens out as it unfolds
  float e = 0.02;
  float h = hgt(p);
  float hx = (hgt(p + vec2(e, 0.0)) - hgt(p - vec2(e, 0.0))) / (2.0 * e);
  float hy = (hgt(p + vec2(0.0, e)) - hgt(p - vec2(0.0, e))) / (2.0 * e);
  vec3 n = normalize(cross(vec3(s, 0.0, hx), vec3(0.0, 1.0, hy)));
  vec4 mv = modelViewMatrix * vec4(p.x * s, p.y, h, 1.0);
  vNormalV = normalize(normalMatrix * n);
  vViewDir = -mv.xyz;
  vUv = uv;
  vH = h;
  gl_Position = projectionMatrix * mv;
}
`;

const fragment = /* glsl */ `
uniform sampler2D uMap;
uniform float uFade, uUnfold;
varying vec2 vUv;
varying vec3 vNormalV;
varying vec3 vViewDir;
varying float vH;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec3 V = normalize(vViewDir);
  vec3 N = normalize(vNormalV);
  if (!gl_FrontFacing) N = -N;

  // Woven threads: a plain-weave grid, with slubby irregularity stretched along the warp.
  vec2 wp = vUv * vec2(${(W * 200).toFixed(0)}.0, ${(H * 200).toFixed(0)}.0);
  // Fade the fine weave out with distance (screen-space frequency) so it never aliases into moire.
  float detail = 1.0 - smoothstep(0.5, 1.4, max(fwidth(wp.x), fwidth(wp.y)));
  float weave = sin(wp.x) * sin(wp.y) * detail;
  float slub = noise(vec2(wp.x * 0.35, wp.y * 0.05)) * 0.6 + noise(vec2(wp.x * 0.9, wp.y * 0.12)) * 0.4;
  vec2 bump = vec2(cos(wp.x) * sin(wp.y), sin(wp.x) * cos(wp.y)) * 0.07 * detail;
  N = normalize(N + vec3(bump, 0.0));

  vec3 albedo = texture2D(uMap, vUv * vec2(2.2, 1.4)).rgb;
  albedo *= 0.94 + 0.06 * weave + (slub - 0.5) * 0.14 * (0.4 + 0.6 * detail);

  // Soft wrap lighting: warm key, cool-rose fill, gentle rim.
  vec3 Lk = normalize(vec3(-0.5, 0.7, 0.65));
  vec3 Lf = normalize(vec3(0.7, -0.2, 0.4));
  float dk = pow(dot(N, Lk) * 0.5 + 0.5, 1.6);
  float df = pow(dot(N, Lf) * 0.5 + 0.5, 1.6);
  vec3 col = albedo * (vec3(1.0, 0.93, 0.82) * dk * 1.25 + vec3(0.75, 0.55, 0.6) * df * 0.35 + 0.12);

  // Sheen: broad silky highlight plus a grazing-angle glow, calmer once unfolded into soft cotton-like drape.
  vec3 Hk = normalize(Lk + V);
  float spec = pow(max(dot(N, Hk), 0.0), 18.0) * 0.38;
  float fres = pow(1.0 - abs(dot(N, V)), 3.0);
  col += vec3(1.0, 0.93, 0.8) * (spec + fres * 0.28) * mix(1.0, 0.8, uUnfold);

  // Fold depth: valleys catch less light.
  col *= mix(0.55, 1.0, smoothstep(-0.4, 0.2, vH));

  gl_FragColor = vec4(col, uFade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const shadowFrag = /* glsl */ `
uniform float uScale, uFade;
varying vec2 vUv;
void main() {
  vec2 q = (vUv - 0.5) * vec2(10.0, 7.0) - vec2(0.18, -0.34);
  vec2 d = abs(q) - vec2(${(W / 2).toFixed(2)} * uScale, ${(H / 2).toFixed(2)}) * 0.9;
  float dist = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
  gl_FragColor = vec4(0.1, 0.03, 0.06, (1.0 - smoothstep(-0.2, 0.9, dist)) * 0.42 * uFade);
}
`;
const shadowVert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function Cloth({
  progress,
  pointer,
  animate,
  segs,
}: {
  progress: MotionValue<number>;
  pointer: React.RefObject<{ x: number; y: number }>;
  animate: boolean;
  segs: [number, number];
}) {
  const cloth = useRef<THREE.ShaderMaterial>(null);
  const shadow = useRef<THREE.ShaderMaterial>(null);
  const texture = useMemo(makePrint, []);
  const energy = useRef(0);
  const last = useRef(0);
  const ptr = useRef({ x: 0, y: 0 });
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  const vp = useThree((s) => s.viewport);
  const wide = vp.width > vp.height * 1.1;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 1.2 },
      uUnfold: { value: 0 },
      uEnergy: { value: 0 },
      uPtr: { value: new THREE.Vector2() },
      uFade: { value: 1 },
      uMap: { value: texture },
    }),
    [texture],
  );
  const shadowUniforms = useMemo(() => ({ uScale: { value: 0.5 }, uFade: { value: 1 } }), []);
  useEffect(() => () => texture.dispose(), [texture]);

  const step = (t: number, dt: number) => {
    const p = progress.get();
    const unfold = smooth(0.04, 0.58, p);
    energy.current = Math.min(1.6, energy.current * Math.exp(-dt * 2.2) + Math.abs(p - last.current) * 30);
    last.current = p;
    const tp = pointer.current ?? { x: 0, y: 0 };
    ptr.current.x += (tp.x - ptr.current.x) * 0.06;
    ptr.current.y += (tp.y - ptr.current.y) * 0.06;
    const fade = 1 - smooth(0.9, 1, p);
    const u = cloth.current?.uniforms;
    if (u) {
      u.uTime.value = t;
      u.uUnfold.value = unfold;
      u.uEnergy.value = energy.current;
      u.uPtr.value.set(ptr.current.x * (W / 2), ptr.current.y * (H / 2));
      u.uFade.value = fade;
    }
    if (shadow.current) {
      shadow.current.uniforms.uScale.value = 0.5 + 0.5 * unfold;
      shadow.current.uniforms.uFade.value = fade;
    }
    // Camera glides in and around the cloth as it opens.
    const e = smooth(0, 1, p);
    const target = new THREE.Vector3(Math.sin(e * 2.4) * 0.4 + ptr.current.x * 0.25, (0.5 - e) * 0.45 + ptr.current.y * 0.15, 5.4 - e * 1.1);
    camera.position.lerp(target, Math.min(1, dt * 3));
    camera.lookAt(0, -e * 0.15, 0);
  };

  // A single still frame when motion is off.
  useEffect(() => {
    if (!animate) {
      step(2.2, 1);
      invalidate();
    }
  });

  useFrame((s, dt) => step(s.clock.elapsedTime, Math.min(dt, 0.05)));

  return (
    <group position={[wide ? vp.width * 0.17 : 0, wide ? 0 : -0.1, 0]} scale={wide ? 0.85 : 0.72}>
      <mesh position={[0, 0, -0.9]}>
        <planeGeometry args={[10, 7]} />
        <shaderMaterial ref={shadow} transparent depthWrite={false} vertexShader={shadowVert} fragmentShader={shadowFrag} uniforms={shadowUniforms} />
      </mesh>
      <mesh>
        <planeGeometry args={[W, H, segs[0], segs[1]]} />
        <shaderMaterial ref={cloth} transparent side={THREE.DoubleSide} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} />
      </mesh>
    </group>
  );
}

export default function FabricScene({
  progress,
  active,
  reduceMotion,
}: {
  progress: MotionValue<number>;
  active: boolean;
  reduceMotion: boolean;
}) {
  const pointer = useRef({ x: 0, y: 0 });
  const small = typeof window !== "undefined" && window.innerWidth < 700;
  const segs: [number, number] = small ? [72, 46] : [140, 88];

  return (
    <Canvas
      camera={{ position: [0, 0.2, 5.4], fov: 40 }}
      dpr={[1, small ? 1.25 : 1.75]}
      frameloop={active && !reduceMotion ? "always" : "demand"}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onPointerMove={(e) => {
        const r = (e.target as HTMLElement).getBoundingClientRect();
        pointer.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -(((e.clientY - r.top) / r.height) * 2 - 1) };
      }}
      aria-hidden="true"
    >
      <Cloth progress={progress} pointer={pointer} animate={active && !reduceMotion} segs={segs} />
    </Canvas>
  );
}
