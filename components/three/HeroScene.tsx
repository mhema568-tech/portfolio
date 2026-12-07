"use client";

/* eslint-disable react-hooks/immutability -- Three.js objects are intentionally mutated inside the frame loop. */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  RoundedBox,
  useTexture,
} from "@react-three/drei";
import Image from "next/image";
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { withBasePath } from "@/lib/site";
import * as THREE from "three";

const ORANGE = "#FF6A00";
const CREAM = "#d8ccb8";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

function CameraRig({ mobile, reduced }: { mobile: boolean; reduced: boolean }) {
  const { camera } = useThree();
  const base = useMemo(
    () =>
      mobile
        ? new THREE.Vector3(7.8, 4.5, 22.5)
        : new THREE.Vector3(6.8, 3.7, 15.4),
    [mobile],
  );
  const target = useMemo(
    () => new THREE.Vector3(mobile ? 1.2 : 2.15, mobile ? 2.0 : 2.22, 0),
    [mobile],
  );

  useEffect(() => {
    camera.position.copy(base);
    camera.lookAt(target);
  }, [base, camera, target]);

  useFrame((state, delta) => {
    const px = reduced ? 0 : state.pointer.x;
    const py = reduced ? 0 : state.pointer.y;
    const d = Math.min(delta, 0.05);

    const tx = base.x + px * (mobile ? 0.22 : 0.58);
    const ty = base.y + py * (mobile ? 0.14 : 0.32);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 2.2, d);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, ty, 2.2, d);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, base.z, 2, d);
    camera.lookAt(target.x, target.y + py * 0.04, target.z);
  });

  return null;
}

function BoothRig({
  children,
  reduced,
}: {
  children: React.ReactNode;
  reduced: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const start = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!start.current) start.current = state.clock.elapsedTime;

    const elapsed = state.clock.elapsedTime - start.current;
    const reveal = THREE.MathUtils.smoothstep(elapsed, 0.65, 2.4);
    const d = Math.min(delta, 0.05);
    const px = reduced ? 0 : state.pointer.x;

    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      -0.32 * (1 - reveal),
      3,
      d,
    );
    group.current.scale.setScalar(0.965 + reveal * 0.035);
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      -0.075 + px * 0.026,
      2.4,
      d,
    );
  });

  return <group ref={group}>{children}</group>;
}

function useSignTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1440;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#080808";
    ctx.fillRect(0, 0, 1024, 1440);

    ctx.strokeStyle = "rgba(255,255,255,0.045)";
    ctx.lineWidth = 2;
    for (let x = 0; x < 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1440);
      ctx.stroke();
    }
    for (let y = 0; y < 1440; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    const glow = ctx.createLinearGradient(0, 0, 1024, 0);
    glow.addColorStop(0, "rgba(255,106,0,0.0)");
    glow.addColorStop(1, "rgba(255,106,0,0.035)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 1440);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 300px Arial, sans-serif";
    ctx.fillText("IM", 118, 420);
    ctx.fillStyle = "#FF6A00";
    ctx.beginPath();
    ctx.arc(612, 392, 36, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.font = "600 86px Arial, sans-serif";
    ctx.fillText("FROM", 132, 650);
    ctx.fillText("CONCEPT", 132, 758);
    ctx.fillText("TO REALITY.", 132, 866);

    ctx.fillStyle = "#FF6A00";
    ctx.fillRect(132, 934, 84, 5);
    ctx.font = "500 27px monospace";
    ctx.fillText("TECHNICAL & PRODUCTION", 132, 1008);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fillText("EXHIBITION / BTL / FABRICATION", 132, 1054);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, []);
}

function useDeskLogoTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.clearRect(0, 0, 512, 256);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 136px Arial, sans-serif";
    ctx.fillText("IM", 128, 176);
    ctx.fillStyle = "#FF6A00";
    ctx.beginPath();
    ctx.arc(360, 160, 18, 0, Math.PI * 2);
    ctx.fill();
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

function useLedTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 12;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, 512, 0);
      gradient.addColorStop(0, "rgba(255,255,255,0)");
      gradient.addColorStop(0.18, "rgba(255,255,255,0.12)");
      gradient.addColorStop(0.3, "rgba(255,255,255,1)");
      gradient.addColorStop(0.44, "rgba(255,255,255,0.18)");
      gradient.addColorStop(0.7, "rgba(255,255,255,0)");
      gradient.addColorStop(0.86, "rgba(255,255,255,0.6)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 512, 12);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.repeat.set(2.2, 1);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

function LedTube({
  points,
  radius = 0.026,
  reduced,
  closed = false,
}: {
  points: [number, number, number][];
  radius?: number;
  reduced: boolean;
  closed?: boolean;
}) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        closed,
        "catmullrom",
        0.5,
      ),
    [points, closed],
  );
  const texture = useLedTexture();
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const glowMaterial = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state, delta) => {
    const ramp = THREE.MathUtils.smoothstep(state.clock.elapsedTime, 0.9, 2.6);
    if (!reduced) {
      texture.offset.x = (texture.offset.x - Math.min(delta, 0.05) * 0.18) % 1;
    }
    if (material.current) material.current.opacity = 0.74 * ramp;
    if (glowMaterial.current) glowMaterial.current.opacity = 0.09 * ramp;
  });

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, Math.max(48, points.length * 18), radius, 8, closed]} />
        <meshBasicMaterial ref={material} color={ORANGE} toneMapped={false} transparent />
      </mesh>
      <mesh>
        <tubeGeometry args={[curve, Math.max(48, points.length * 18), radius * 1.3, 8, closed]} />
        <meshBasicMaterial
          map={texture}
          color={ORANGE}
          transparent
          opacity={0.6}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <tubeGeometry args={[curve, Math.max(36, points.length * 12), radius * 4.5, 8, closed]} />
        <meshBasicMaterial
          ref={glowMaterial}
          color={ORANGE}
          transparent
          opacity={0.09}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function Arch({
  points,
  z,
  radius = 0.22,
  reduced,
  led = true,
}: {
  points: [number, number, number][];
  z: number;
  radius?: number;
  reduced: boolean;
  led?: boolean;
}) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        points.map(([x, y]) => new THREE.Vector3(x, y, z)),
        false,
        "catmullrom",
        0.5,
      ),
    [points, z],
  );

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 160, radius, 14, false]} />
        <meshPhysicalMaterial
          color="#111111"
          metalness={0.62}
          roughness={0.26}
          clearcoat={0.8}
          clearcoatRoughness={0.18}
          envMapIntensity={1.7}
        />
      </mesh>
      {led ? (
        <LedTube
          points={points.map(([x, y]) => [x, y, z + radius * 0.92])}
          radius={0.025}
          reduced={reduced}
        />
      ) : null}
    </group>
  );
}

function ScreenSurface({
  position,
  rotation = [0, 0, 0],
  scale = [2.8, 2.2],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number];
}) {
  const texture = useTexture(withBasePath("/images/architecture-03.jpg"));

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
  }, [texture]);

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[scale[0] + 0.22, scale[1] + 0.22, 0.16]} radius={0.035} smoothness={3} position={[0, 0, -0.06]}>
        <meshStandardMaterial color="#080808" metalness={0.72} roughness={0.28} />
      </RoundedBox>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={scale} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[scale[0] + 0.08, scale[1] + 0.08]} />
        <meshBasicMaterial color={ORANGE} transparent opacity={0.42} wireframe />
      </mesh>
    </group>
  );
}

function Chair({
  position,
  rotation = 0,
}: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RoundedBox args={[0.55, 0.11, 0.52]} radius={0.05} smoothness={3} position={[0, 0.46, 0]}>
        <meshStandardMaterial color={CREAM} roughness={0.72} metalness={0.03} />
      </RoundedBox>
      <RoundedBox args={[0.52, 0.42, 0.1]} radius={0.06} smoothness={3} position={[0, 0.68, -0.24]}>
        <meshStandardMaterial color={CREAM} roughness={0.72} metalness={0.03} />
      </RoundedBox>
      <RoundedBox args={[0.08, 0.16, 0.38]} radius={0.025} smoothness={3} position={[-0.25, 0.56, -0.08]}>
        <meshStandardMaterial color={CREAM} roughness={0.72} metalness={0.03} />
      </RoundedBox>
      <RoundedBox args={[0.08, 0.16, 0.38]} radius={0.025} smoothness={3} position={[0.25, 0.56, -0.08]}>
        <meshStandardMaterial color={CREAM} roughness={0.72} metalness={0.03} />
      </RoundedBox>
      {[
        [-0.19, -0.16],
        [0.19, -0.16],
        [-0.19, 0.16],
        [0.19, 0.16],
      ].map(([x, z]) => (
        <mesh key={x + "-" + z} position={[x, 0.22, z]}>
          <cylinderGeometry args={[0.016, 0.014, 0.44, 8]} />
          <meshStandardMaterial color="#191919" metalness={0.82} roughness={0.26} />
        </mesh>
      ))}
    </group>
  );
}

function Table({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.045, 40]} />
        <meshStandardMaterial color="#2a2621" roughness={0.46} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.26, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.48, 16]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.82} roughness={0.26} />
      </mesh>
      <mesh position={[0, 0.025, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.03, 28]} />
        <meshStandardMaterial color="#151515" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Tree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.36, 0.3, 0.6, 20]} />
        <meshStandardMaterial color="#141312" roughness={0.58} metalness={0.28} />
      </mesh>
      <mesh position={[0, 0.66, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.04, 20]} />
        <meshStandardMaterial color="#2a211b" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.055, 0.09, 1.55, 10]} />
        <meshStandardMaterial color="#3a2b1e" roughness={0.82} />
      </mesh>
      {[
        [-0.28, 2.18, 0.05, 0.5],
        [0.3, 2.28, -0.1, 0.46],
        [0.02, 2.55, 0.08, 0.42],
        [-0.1, 2.04, 0.34, 0.4],
        [0.25, 1.95, 0.2, 0.36],
      ].map(([x, y, z, s], index) => (
        <mesh key={index} position={[x, y, z]} scale={s}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#2d3522" roughness={0.88} metalness={0.02} />
        </mesh>
      ))}
    </group>
  );
}

function Pendant({
  position,
  orange = false,
}: {
  position: [number, number, number];
  orange?: boolean;
}) {
  const light = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!light.current) return;
    const target = (orange ? 10 : 6) * THREE.MathUtils.smoothstep(state.clock.elapsedTime, 1.8, 4);
    light.current.intensity = THREE.MathUtils.damp(light.current.intensity, target, 2, 0.016);
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.007, 0.007, 0.72, 8]} />
        <meshStandardMaterial color="#242424" metalness={0.82} roughness={0.3} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.16, 0.25, 0.32, 24, 1, true]} />
        <meshStandardMaterial color="#171717" metalness={0.68} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.15, 24]} />
        <meshBasicMaterial color={orange ? ORANGE : "#ffe8cf"} toneMapped={false} />
      </mesh>
      <pointLight
        ref={light}
        position={[0, -0.25, 0]}
        color={orange ? ORANGE : "#ffe5c9"}
        intensity={0}
        distance={4}
        decay={2}
      />
    </group>
  );
}

function TrussBeam({
  position,
  rotation = [0, 0, 0],
  length = 1,
  opacity = 0.3,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  length?: number;
  opacity?: number;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={[length, 0.018, 0.018]} />
      <meshBasicMaterial color="#9aa1a4" transparent opacity={opacity} />
    </mesh>
  );
}

function CeilingTruss() {
  return (
    <group position={[0, 0, 0]}>
      {[-8, -3.5, 1, 5.5].map((z) => (
        <group key={z}>
          <TrussBeam position={[0, 7.05, z]} length={24} opacity={0.22} />
          <TrussBeam position={[0, 6.82, z]} length={24} opacity={0.14} />
          <TrussBeam position={[0, 6.94, z]} rotation={[0, 0, 0.38]} length={24} opacity={0.1} />
        </group>
      ))}
      {[-10, -5, 0, 5, 10].map((x) => (
        <group key={x}>
          <TrussBeam position={[x, 7.02, -1.5]} rotation={[Math.PI / 2, 0, 0]} length={13} opacity={0.18} />
          <TrussBeam position={[x, 6.84, -1.5]} rotation={[Math.PI / 2, 0, 0]} length={13} opacity={0.1} />
        </group>
      ))}
      {[-9, -4.5, 0, 4.5, 9].map((x) => (
        <group key={x} position={[x, 6.55, -2]}>
          <mesh rotation={[0.4, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.15, 0.32, 16]} />
            <meshStandardMaterial color="#0b0b0b" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.18, 0.07]} rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.1, 20]} />
            <meshBasicMaterial color={ORANGE} toneMapped={false} />
          </mesh>
          <mesh position={[0, -1.7, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.9, 3.2, 24, 1, true]} />
            <meshBasicMaterial color={ORANGE} transparent opacity={0.025} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BackdropStands() {
  return (
    <group>
      {[
        [-9.6, 0.9, -4.5, -0.32],
        [9.8, 0.8, -5.2, 0.28],
      ].map(([x, y, z, r]) => (
        <group key={x} position={[x, y, z]} rotation={[0, r, 0]}>
          <mesh>
            <boxGeometry args={[3.4, 2.6, 1.4]} />
            <meshStandardMaterial color="#0a0a0a" metalness={0.4} roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.15, 0.72]}>
            <planeGeometry args={[2.9, 1.9]} />
            <meshBasicMaterial color="#24150c" />
          </mesh>
          <mesh position={[0, 1.1, 0.73]}>
            <boxGeometry args={[2.9, 0.025, 0.025]} />
            <meshBasicMaterial color={ORANGE} transparent opacity={0.36} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const CENTER_ARCH: [number, number, number][] = [
  [-2.15, 0.22, 0],
  [-2.35, 1.4, 0],
  [-2.1, 2.65, 0],
  [-1.45, 3.5, 0],
  [-0.35, 3.86, 0],
  [0.85, 3.7, 0],
  [1.85, 2.95, 0],
  [2.2, 1.65, 0],
  [2.12, 0.22, 0],
];

const OUTER_ARCH: [number, number, number][] = [
  [-5.05, 0.25, 0],
  [-5.28, 1.85, 0],
  [-4.85, 3.15, 0],
  [-3.6, 3.95, 0],
  [-1.55, 4.22, 0],
  [0.95, 4.24, 0],
  [3.15, 3.98, 0],
  [4.6, 3.25, 0],
  [5.12, 1.8, 0],
  [5.05, 0.25, 0],
];

function Reception() {
  const logo = useDeskLogoTexture();

  return (
    <group position={[3.45, 0, 2.62]}>
      <RoundedBox args={[2.7, 0.92, 0.9]} radius={0.1} smoothness={4} position={[0, 0.56, 0]}>
        <meshPhysicalMaterial color="#0b0b0b" metalness={0.55} roughness={0.24} clearcoat={1} clearcoatRoughness={0.14} />
      </RoundedBox>
      <RoundedBox args={[2.92, 0.075, 1.08]} radius={0.025} smoothness={3} position={[0, 1.05, 0]}>
        <meshStandardMaterial color="#201a15" metalness={0.5} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[2.76, 0.34, 0.1]} radius={0.03} smoothness={3} position={[0, 0.18, 0.47]}>
        <meshStandardMaterial color="#111111" metalness={0.55} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0.13, 0.53]}>
        <boxGeometry args={[2.56, 0.025, 0.02]} />
        <meshBasicMaterial color={ORANGE} toneMapped={false} />
      </mesh>
      {logo ? (
        <mesh position={[0, 0.66, 0.51]}>
          <planeGeometry args={[0.72, 0.36]} />
          <meshBasicMaterial map={logo} transparent toneMapped={false} />
        </mesh>
      ) : null}
    </group>
  );
}

function Booth({ reduced }: { reduced: boolean }) {
  const sign = useSignTexture();

  return (
    <group position={[3.5, 0, 0]} scale={0.96}>
      <BackdropStands />
      <CeilingTruss />

      <RoundedBox args={[10.9, 0.24, 6.5]} radius={0.05} smoothness={3} position={[0, 0.12, 0]} receiveShadow>
        <meshStandardMaterial color="#090909" metalness={0.55} roughness={0.34} />
      </RoundedBox>
      <mesh position={[0, 0.252, 3.19]}>
        <boxGeometry args={[10.55, 0.026, 0.03]} />
        <meshBasicMaterial color={ORANGE} toneMapped={false} />
      </mesh>
      <mesh position={[-5.32, 0.252, 0]}>
        <boxGeometry args={[0.026, 0.026, 6.1]} />
        <meshBasicMaterial color={ORANGE} toneMapped={false} />
      </mesh>
      <mesh position={[5.32, 0.252, 0]}>
        <boxGeometry args={[0.026, 0.026, 6.1]} />
        <meshBasicMaterial color={ORANGE} toneMapped={false} />
      </mesh>

      <RoundedBox args={[9.8, 0.09, 0.7]} radius={0.015} smoothness={2} position={[0, 0.045, 3.56]}>
        <meshStandardMaterial color="#0a0a0a" metalness={0.48} roughness={0.45} />
      </RoundedBox>
      <mesh position={[0, 0.09, 3.86]}>
        <boxGeometry args={[9.5, 0.018, 0.018]} />
        <meshBasicMaterial color={ORANGE} toneMapped={false} />
      </mesh>
      <FloorWash position={[0.4, 0.255, 2.2]} scale={[11.2, 4.5]} opacity={0.28} />
      <pointLight position={[3.4, 0.5, 2.9]} color={ORANGE} intensity={8} distance={4.6} decay={2} />
      <pointLight position={[-1.1, 0.5, 2.3]} color="#ff8c4c" intensity={4} distance={4} decay={2} />

      <mesh position={[0, 0.205, -0.55]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[9.8, 5.4]} />
        <meshStandardMaterial color="#6a472f" roughness={0.58} metalness={0.1} />
      </mesh>

      <group position={[0, 0, -2.55]}>
        <mesh position={[0, 2.0, 0]}>
          <boxGeometry args={[7.4, 3.75, 0.12]} />
          <meshStandardMaterial color="#0d0b09" roughness={0.48} metalness={0.35} />
        </mesh>
        {Array.from({ length: 17 }).map((_, index) => (
          <mesh key={index} position={[-3.2 + index * 0.4, 1.94, 0.085]}>
            <boxGeometry args={[0.055, 3.3, 0.05]} />
            <meshStandardMaterial color={index % 4 === 0 ? "#5b3a22" : "#241c16"} roughness={0.52} metalness={0.2} />
          </mesh>
        ))}
        <mesh position={[0, 3.52, 0.09]}>
          <boxGeometry args={[6.5, 0.025, 0.025]} />
          <meshBasicMaterial color={ORANGE} toneMapped={false} />
        </mesh>
      </group>

      <RoundedBox args={[3.6, 2.7, 0.38]} radius={0.06} smoothness={3} position={[-3.55, 2.28, 0.28]}>
        <meshStandardMaterial color="#080808" metalness={0.68} roughness={0.28} />
      </RoundedBox>
      <ScreenSurface position={[-3.55, 2.3, 0.53]} rotation={[0, 0.06, 0]} scale={[3.05, 2.05]} />

      <Arch points={OUTER_ARCH} z={-0.42} radius={0.26} reduced={reduced} />
      <Arch points={CENTER_ARCH} z={0.55} radius={0.23} reduced={reduced} />

      <RoundedBox args={[10.4, 0.32, 4.3]} radius={0.22} smoothness={4} position={[0, 4.22, -0.85]}>
        <meshPhysicalMaterial color="#0b0b0b" metalness={0.62} roughness={0.24} clearcoat={1} clearcoatRoughness={0.14} />
      </RoundedBox>

      <RoundedBox args={[2.55, 4.08, 0.48]} radius={0.2} smoothness={4} position={[3.55, 2.2, 1.03]}>
        <meshPhysicalMaterial color="#0d0d0d" metalness={0.58} roughness={0.24} clearcoat={1} clearcoatRoughness={0.14} />
      </RoundedBox>
      {sign ? (
        <mesh position={[3.55, 2.31, 1.29]}>
          <planeGeometry args={[2.25, 3.42]} />
          <meshBasicMaterial map={sign} toneMapped={false} />
        </mesh>
      ) : null}
      <mesh position={[4.83, 2.22, 1.3]}>
        <boxGeometry args={[0.035, 4.08, 0.035]} />
        <meshBasicMaterial color={ORANGE} toneMapped={false} />
      </mesh>
      <mesh position={[3.55, 4.25, 1.3]}>
        <boxGeometry args={[2.55, 0.035, 0.035]} />
        <meshBasicMaterial color={ORANGE} toneMapped={false} />
      </mesh>

      <group position={[4.9, 2.1, -1.4]}>
        {Array.from({ length: 5 }).map((_, index) => (
          <mesh key={index} position={[index * 0.16, 0, 0]}>
            <boxGeometry args={[0.08, 3.5, 0.18]} />
            <meshStandardMaterial color="#15120f" roughness={0.5} metalness={0.24} />
          </mesh>
        ))}
      </group>

      <Reception />

      <Tree position={[-4.35, 0, 1.45]} scale={0.9} />
      <Tree position={[1.95, 0, 2.15]} scale={0.72} />

      <Table position={[-1.15, 0, 0.35]} />
      <Chair position={[-2.0, 0, 0.0]} rotation={0.55} />
      <Chair position={[-0.35, 0, -0.35]} rotation={2.75} />
      <Chair position={[-0.55, 0, 1.15]} rotation={-0.35} />
      <Chair position={[0.6, 0, 0.4]} rotation={-1.65} />

      <mesh position={[0, 4.05, -0.8]}>
        <boxGeometry args={[8.8, 0.04, 0.5]} />
        <meshStandardMaterial color="#151515" metalness={0.68} roughness={0.3} />
      </mesh>
      <Pendant position={[-1.65, 3.35, -0.15]} orange />
      <Pendant position={[0.35, 3.22, -0.5]} />
      <Pendant position={[1.65, 3.34, 0.0]} orange />

      <LedTube
        points={[
          [-3.0, 4.02, -0.5],
          [-1.9, 3.9, -0.8],
          [-0.7, 4.04, -0.55],
          [0.5, 3.9, -0.85],
          [1.6, 4.02, -0.5],
        ]}
        radius={0.02}
        reduced={reduced}
      />
      <LedTube
        points={[
          [-3.4, 3.86, -1.5],
          [-2.2, 3.74, -1.2],
          [-0.8, 3.9, -1.5],
          [0.6, 3.72, -1.2],
        ]}
        radius={0.016}
        reduced={reduced}
      />
    </group>
  );
}

function useFloorWash() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(256, 256, 12, 256, 256, 250);
      gradient.addColorStop(0, "rgba(255,106,0,0.65)");
      gradient.addColorStop(0.3, "rgba(255,106,0,0.24)");
      gradient.addColorStop(0.7, "rgba(255,90,0,0.05)");
      gradient.addColorStop(1, "rgba(255,90,0,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 512, 512);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

function FloorWash({
  position,
  scale,
  opacity,
}: {
  position: [number, number, number];
  scale: [number, number];
  opacity: number;
}) {
  const texture = useFloorWash();
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={scale} />
      <meshBasicMaterial
        map={texture}
        color={ORANGE}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

function Scene({ mobile, reduced }: { mobile: boolean; reduced: boolean }) {
  return (
    <>
      <color attach="background" args={["#060606"]} />
      <fog attach="fog" args={["#060606", 19, 36]} />
      <ambientLight intensity={0.28} color="#d7d4cf" />
      <hemisphereLight args={["#a7a19a", "#050505", 0.42]} />
      <directionalLight position={[7, 9, 12]} intensity={2.3} color="#fff2e5" />
      <directionalLight position={[1, 5, 15]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-8, 5, 1]} intensity={1.0} color="#ff7a33" />
      <spotLight
        position={[3, 9, 7]}
        angle={0.62}
        penumbra={0.9}
        intensity={58}
        color="#ffe2c4"
        distance={28}
        decay={2}
      />
      <spotLight
        position={[-5, 8, 5]}
        angle={0.7}
        penumbra={1}
        intensity={36}
        color="#ff8a45"
        distance={24}
        decay={2}
      />

      <BoothRig reduced={reduced}>
        <Booth reduced={reduced} />
      </BoothRig>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.015, 0]} receiveShadow>
        <planeGeometry args={[44, 34]} />
        {mobile ? (
          <meshStandardMaterial color="#080808" metalness={0.45} roughness={0.62} />
        ) : (
          <MeshReflectorMaterial
            blur={[280, 100]}
            resolution={768}
            mixBlur={1.05}
            mixStrength={66}
            roughness={0.82}
            depthScale={1.1}
            minDepthThreshold={0.35}
            maxDepthThreshold={1.35}
            color="#080808"
            metalness={0.55}
            mirror={0.4}
          />
        )}
      </mesh>

      <Environment resolution={mobile ? 64 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#ff6a00"
          position={[-8, 3.5, 5]}
          rotation={[0, -0.6, 0]}
          scale={[5, 2.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffffff"
          position={[7, 6, 5]}
          rotation={[0, 0.7, 0]}
          scale={[4, 3, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.1}
          color="#9aa6ab"
          position={[0, 8, -8]}
          scale={5}
        />
      </Environment>

      <CameraRig mobile={mobile} reduced={reduced} />
    </>
  );
}

type WebGLState = "checking" | "ready" | "unavailable";

function detectWebGL() {
  if (typeof window === "undefined") return false;

  try {
    const canvas = document.createElement("canvas");
    const options: WebGLContextAttributes = {
      failIfMajorPerformanceCaveat: false,
      powerPreference: "default",
    };
    const context =
      canvas.getContext("webgl2", options) ?? canvas.getContext("webgl", options);

    if (!context) return false;

    // Release the probe context immediately so it does not consume a GPU slot.
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function HeroScenePoster() {
  return (
    <div className="hero-scene-poster" aria-hidden="true">
      <Image
        src={withBasePath("/images/hero-fallback.jpg")}
        alt=""
        fill
        sizes="100vw"
        quality={75}
        preload
        className="hero-scene-poster-image"
      />
      <span className="hero-scene-poster-glow" />
    </div>
  );
}

class HeroSceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function HeroScene() {
  const [mobile, setMobile] = useState(false);
  const [webgl, setWebgl] = useState<WebGLState>("checking");
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const query = window.matchMedia("(max-width: 820px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const frame = requestAnimationFrame(() => {
      if (!cancelled) setWebgl(detectWebGL() ? "ready" : "unavailable");
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, []);

  if (webgl === "checking") {
    return <div className="hero-scene-fallback" aria-hidden="true" />;
  }

  if (webgl === "unavailable") {
    return <HeroScenePoster />;
  }

  return (
    <HeroSceneBoundary fallback={<HeroScenePoster />}>
      <Canvas
        className="hero-canvas"
        dpr={mobile ? [1, 1.3] : [1, 1.8]}
        camera={{
          position: mobile ? [7.8, 4.5, 22.5] : [6.8, 3.7, 15.4],
          fov: mobile ? 40 : 34,
          near: 0.1,
          far: 90,
        }}
        gl={{
          alpha: false,
          antialias: !mobile,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            "webglcontextlost",
            (event) => {
              event.preventDefault();
              setWebgl("unavailable");
            },
            { once: true },
          );
        }}
      >
        <Suspense fallback={null}>
          <Scene mobile={mobile} reduced={reduced} />
        </Suspense>
      </Canvas>
    </HeroSceneBoundary>
  );
}
