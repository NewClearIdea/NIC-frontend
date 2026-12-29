"use client";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { ErrorBoundary } from "./ErrorBoundary";

/** Values written by the hero ScrollTrigger (0 at the top of the page, 1 once the hero has left). */
export type AtomScroll = {
  scale: number; // multiplier on the base size
  rotY: number; // extra Y rotation in radians
  shiftX: number; // 0..1 of the way toward the top-right corner
  shiftY: number;
  spread: number; // 0 = rings together, 1 = fully apart
};

type Pointer = { x: number; y: number };

const ORANGE = "#FE885C";
const PERIWINKLE = "#99A6F9";
const MAX_TILT = THREE.MathUtils.degToRad(12);
const TUBE = 0.055;
const ELECTRON = 0.085;

// Three rings at 0, 60 and 120 degrees, like the logo mark, each tilted into an ellipse.
const RINGS = [0, 60, 120].map((deg, i) => {
  const z = THREE.MathUtils.degToRad(deg);
  // Each ring has its own radius around the same centre, so the rings lie on separate nested
  // spheres and can never touch. The 0.29 step clears the closest case, an electron on one ring
  // passing an electron on the next (2 × 0.085 = 0.17), with room to spare.
  const radius = 1.18 + i * 0.29;
  // On scroll each ring grows outward; outer rings grow more, so the gaps only widen
  const grow = 0.2 + i * 0.25;
  return { z, speed: 0.9 + i * 0.25, phase: i * 2.1, radius, grow };
});

/** Soft radial sprite used as the core's glow. */
function useGlowTexture() {
  return useMemo(() => {
    const size = 128;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,170,130,1)");
    g.addColorStop(0.35, "rgba(254,136,92,0.45)");
    g.addColorStop(1, "rgba(254,136,92,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

function Ring({ index, scroll, backdrop }: { index: number; scroll: AtomScroll; backdrop: THREE.Color }) {
  const { z, speed, phase, radius, grow } = RINGS[index];
  const group = useRef<THREE.Group>(null);
  const electron = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!group.current || !electron.current) return;
    group.current.scale.setScalar(1 + scroll.spread * grow);
    const t = clock.elapsedTime * speed + phase;
    electron.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius, 0);
  });

  return (
    // Outer rotation spins the ellipse in the screen plane, inner tilt turns the circle into an ellipse
    <group ref={group} rotation={[0, 0, z]}>
      <group rotation={[THREE.MathUtils.degToRad(70), 0, 0]}>
        <mesh>
          <torusGeometry args={[radius, TUBE, 32, 160]} />
          {/* Own buffer, refracting the hero colour, so the glass reads clear rather than grey */}
          <MeshTransmissionMaterial
            background={backdrop}
            resolution={512}
            samples={6}
            backside={false}
            transmission={1}
            roughness={0.15}
            thickness={0.5}
            ior={1.35}
            chromaticAberration={0.06}
            anisotropicBlur={0.1}
            distortion={0}
            color="#ffffff"
            attenuationColor={PERIWINKLE}
            attenuationDistance={1.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
        <mesh ref={electron}>
          <sphereGeometry args={[ELECTRON, 32, 32]} />
          <meshPhysicalMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.6} roughness={0.15} clearcoat={1} />
        </mesh>
      </group>
    </group>
  );
}

function Atom({
  scroll,
  pointer,
  reduced,
  backdrop,
}: {
  scroll: AtomScroll;
  pointer: Pointer;
  reduced: boolean;
  backdrop: THREE.Color;
}) {
  const root = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const glow = useGlowTexture();
  const { viewport, size } = useThree();

  const portrait = size.width < 768;
  // Desktop: right of the copy. Phones: tucked top right behind the heading.
  const base = portrait
    ? { x: viewport.width * 0.26, y: viewport.height * 0.3, s: 0.5 }
    : { x: viewport.width * 0.27, y: 0, s: 0.78 };
  const corner = { x: viewport.width * 0.42, y: viewport.height * 0.42 };

  useFrame((_, delta) => {
    if (!root.current || !tilt.current || !spin.current) return;

    root.current.scale.setScalar(base.s * scroll.scale);
    root.current.position.set(
      THREE.MathUtils.lerp(base.x, corner.x, scroll.shiftX),
      THREE.MathUtils.lerp(base.y, corner.y, scroll.shiftY),
      0,
    );
    root.current.rotation.y = scroll.rotY;

    // Damped tilt toward the cursor
    const k = 4;
    tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, pointer.y * MAX_TILT, k, delta);
    tilt.current.rotation.y = THREE.MathUtils.damp(tilt.current.rotation.y, pointer.x * MAX_TILT, k, delta);

    if (!reduced) {
      spin.current.rotation.y += delta * 0.18;
      spin.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <group ref={root}>
      <group ref={tilt}>
        <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.25} floatIntensity={0.6} floatingRange={[-0.08, 0.08]}>
          <group ref={spin}>
            <mesh>
              <sphereGeometry args={[0.42, 64, 64]} />
              <meshPhysicalMaterial
                color={ORANGE}
                emissive="#ff6a2e"
                emissiveIntensity={1.6}
                roughness={0.18}
                clearcoat={1}
                clearcoatRoughness={0.08}
              />
            </mesh>
            <sprite scale={3}>
              <spriteMaterial map={glow} blending={THREE.AdditiveBlending} depthWrite={false} transparent />
            </sprite>
            <pointLight color={ORANGE} intensity={6} distance={4} decay={2} />
            {RINGS.map((_, i) => (
              <Ring key={i} index={i} scroll={scroll} backdrop={backdrop} />
            ))}
          </group>
        </Float>
      </group>
    </group>
  );
}

/** The hero colour for the current theme, kept in sync with the theme toggle and the OS setting. */
function useHeroColor() {
  const color = useMemo(() => new THREE.Color("#e4e7fe"), []);
  useEffect(() => {
    const read = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--sec-hero").trim();
      if (v) color.set(v);
    };
    read();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    window.addEventListener("themechange", read);
    mq.addEventListener("change", read);
    return () => {
      window.removeEventListener("themechange", read);
      mq.removeEventListener("change", read);
    };
  }, [color]);
  return color;
}

export default function AtomCanvas({ scroll, active }: { scroll: AtomScroll; active: boolean }) {
  const backdrop = useHeroColor();
  const pointer = useRef<Pointer>({ x: 0, y: 0 }).current;
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );

  // The canvas ignores pointer events so the page stays clickable; track the cursor on the window instead
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointer]);

  return (
    <Canvas
      frameloop={active ? "always" : "demand"}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 7], fov: 35 }}
      style={{ background: "transparent" }}
    >
      {/* The HDR comes from a CDN; without it (blocked, offline) the lights below still carry the scene */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <Environment preset="city" environmentIntensity={0.35} />
        </Suspense>
      </ErrorBoundary>
      <ambientLight intensity={0.15} />
      {/* Warm key from the top right */}
      <directionalLight position={[4, 5, 3]} intensity={2.2} color="#fff0e2" />
      {/* Periwinkle rim from behind */}
      <directionalLight position={[-2, 1.5, -5]} intensity={3.5} color={PERIWINKLE} />
      <Atom scroll={scroll} pointer={pointer} reduced={reduced} backdrop={backdrop} />
    </Canvas>
  );
}
