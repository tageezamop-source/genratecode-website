"use client";

/* eslint-disable react-hooks/immutability, react-hooks/purity --
 * This is a react-three-fiber scene: useFrame runs in an external rAF loop
 * outside React's render cycle, so mutating uniforms/refs in place each frame
 * (instead of via setState, which would trigger 60 re-renders/sec) is the
 * standard, required animation pattern. The one-time Math.random() star
 * layout is intentionally memoized, not per-render impurity.
 */

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  uniform float uTime;
  uniform float uFrequency;
  uniform float uAmplitude;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;

  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }

  void main() {
    vNormal = normal;
    float noise1 = snoise(position * uFrequency + uTime * 0.25);
    float noise2 = snoise(position * uFrequency * 2.0 + uTime * 0.4) * 0.5;
    float displacement = (noise1 + noise2) * uAmplitude;
    vDisplacement = displacement;
    vec3 newPosition = position + normal * displacement;
    vPosition = newPosition;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uBase;
  uniform vec3 uShade;
  uniform vec3 uRim;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vPosition);
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 2.2);

    /* Frosted glass / chrome look. Palette comes from uniforms so the
       light and dark themes share one shader: base deepens with
       displacement, rim light shows at glancing angles. */
    vec3 base = uBase;
    vec3 shade = uShade;
    vec3 rim = uRim;

    float mixer = clamp(vDisplacement * 1.6 + 0.35, 0.0, 1.0);
    vec3 color = mix(shade, base, mixer);
    color = mix(color, rim, fresnel * 0.55);

    gl_FragColor = vec4(color, 0.9);
  }
`;

const palettes = {
  light: { base: [0.9, 0.93, 0.98], shade: [0.75, 0.82, 0.94], rim: [0.02, 0.42, 0.71], points: "#0369a1" },
  dark: { base: [0.1, 0.17, 0.32], shade: [0.04, 0.08, 0.18], rim: [0.22, 0.74, 0.97], points: "#38bdf8" },
} as const;

const paletteFor = (dark: boolean) => (dark ? palettes.dark : palettes.light);

/* Follows the <html class="dark"> flag set by the theme toggle. One observer,
   updates only when the class actually changes (no per-frame DOM reads). */
function useIsDark() {
  return useSyncExternalStore(
    (notify) => {
      const observer = new MutationObserver(notify);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => observer.disconnect();
    },
    () => document.documentElement.classList.contains("dark"),
    () => false
  );
}

function Blob({ dark }: { dark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(() => {
    const p = paletteFor(false);
    return {
      uTime: { value: 0 },
      uFrequency: { value: 1.1 },
      uAmplitude: { value: 0.4 },
      uBase: { value: new THREE.Vector3().fromArray(p.base) },
      uShade: { value: new THREE.Vector3().fromArray(p.shade) },
      uRim: { value: new THREE.Vector3().fromArray(p.rim) },
    };
  }, []);

  useEffect(() => {
    const p = paletteFor(dark);
    uniforms.uBase.value.fromArray(p.base);
    uniforms.uShade.value.fromArray(p.shade);
    uniforms.uRim.value.fromArray(p.rim);
  }, [dark, uniforms]);

  useFrame(({ clock, pointer }) => {
    uniforms.uTime.value = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.06;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.3 - groupRef.current.rotation.y) * 0.02;
      groupRef.current.rotation.x += (pointer.y * 0.15 - groupRef.current.rotation.x) * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.3, 72]} />
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
        />
      </mesh>
    </group>
  );
}

function DataPoints({ dark }: { dark: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) {
      const radius = 5.5 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={paletteFor(dark).points} size={0.035} transparent opacity={dark ? 0.5 : 0.3} sizeAttenuation />
    </points>
  );
}

export default function HeroScene() {
  const dark = useIsDark();
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Blob dark={dark} />
      <DataPoints dark={dark} />
    </Canvas>
  );
}
