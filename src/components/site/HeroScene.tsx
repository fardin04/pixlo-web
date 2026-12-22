"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const C = {
  terra: "#C65D3B",
  cream: "#F7F1E8",
  sand: "#E3B778",
  char: "#2B2522",
  sage: "#7C9A82",
  paper: "#EFE6D8",
};

type V3 = [number, number, number];

const clay = (color: string, extra: Record<string, number> = {}) => (
  <meshPhysicalMaterial color={color} roughness={0.55} clearcoat={0.35} clearcoatRoughness={0.4} {...extra} />
);

// Scroll spreads objects outward from their base position; hover grows them a little.
function Piece({ base, spread = 1, children, speed = 1.4, rot = [0, 0, 0] }: { base: V3; spread?: number; children: ReactNode; speed?: number; rot?: V3 }) {
  const ref = useRef<THREE.Group>(null!);
  const [hover, setHover] = useState(false);
  const v = useRef(new THREE.Vector3());
  useFrame(() => {
    const s = Math.min(window.scrollY / window.innerHeight, 1.2);
    v.current.set(base[0] * (1 + s * 0.9 * spread), base[1] * (1 + s * 0.6 * spread) + s * 1.2, base[2] - s * 1.5);
    ref.current.position.lerp(v.current, 0.08);
    const k = hover ? 1.12 : 1;
    ref.current.scale.lerp(v.current.set(k, k, k), 0.12);
  });
  return (
    <group ref={ref} position={base} rotation={rot} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
      <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.8}>
        {children}
      </Float>
    </group>
  );
}

function Phone() {
  const tiles = [C.terra, C.sand, C.sage, C.paper, C.sand, C.terra];
  return (
    <group>
      <RoundedBox args={[1.35, 2.7, 0.14]} radius={0.16} smoothness={6}>
        {clay(C.char, { roughness: 0.35 })}
      </RoundedBox>
      <RoundedBox args={[1.2, 2.52, 0.02]} radius={0.12} position={[0, 0, 0.075]}>
        {clay(C.cream, { clearcoat: 0.8 })}
      </RoundedBox>
      {/* profile header */}
      <mesh position={[0, 0.95, 0.09]}>
        <boxGeometry args={[1.08, 0.42, 0.01]} />
        {clay(C.terra)}
      </mesh>
      <mesh position={[-0.32, 0.72, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.02, 32]} />
        {clay(C.cream)}
      </mesh>
      {/* post grid */}
      {tiles.map((c, i) => (
        <mesh key={i} position={[-0.36 + (i % 3) * 0.36, 0.25 - Math.floor(i / 3) * 0.37, 0.095]}>
          <boxGeometry args={[0.32, 0.32, 0.015]} />
          {clay(c)}
        </mesh>
      ))}
      <mesh position={[0, -0.95, 0.095]}>
        <boxGeometry args={[0.9, 0.18, 0.015]} />
        {clay(C.char)}
      </mesh>
    </group>
  );
}

function PostCard() {
  return (
    <group>
      <RoundedBox args={[1.5, 1.85, 0.08]} radius={0.06}>
        {clay(C.cream)}
      </RoundedBox>
      <mesh position={[0, 0.2, 0.05]}>
        <boxGeometry args={[1.3, 1.1, 0.02]} />
        {clay(C.sand)}
      </mesh>
      <mesh position={[0.05, 0.25, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.05, 40]} />
        {clay(C.terra)}
      </mesh>
      <mesh position={[-0.2, -0.55, 0.05]}>
        <boxGeometry args={[0.9, 0.08, 0.02]} />
        {clay(C.char)}
      </mesh>
      <mesh position={[-0.35, -0.72, 0.05]}>
        <boxGeometry args={[0.6, 0.06, 0.02]} />
        {clay(C.sage)}
      </mesh>
    </group>
  );
}

function PlayButton() {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.6, 0.6, 0.18, 48]} />
        {clay(C.terra)}
      </mesh>
      {/* a 3-sided cylinder is a triangular prism: the play icon */}
      <mesh position={[0.05, 0.1, 0]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.06, 3]} />
        {clay(C.cream)}
      </mesh>
    </group>
  );
}

function AdsChart() {
  const bars: [number, string][] = [
    [0.4, C.sand],
    [0.7, C.sage],
    [1.05, C.terra],
  ];
  return (
    <group>
      <RoundedBox args={[1.2, 0.12, 0.6]} radius={0.05} position={[0, -0.06, 0]}>
        {clay(C.char)}
      </RoundedBox>
      {bars.map(([h, c], i) => (
        <RoundedBox key={i} args={[0.26, h, 0.26]} radius={0.06} position={[-0.36 + i * 0.36, h / 2, 0]}>
          {clay(c)}
        </RoundedBox>
      ))}
    </group>
  );
}

function Bubble() {
  return (
    <group>
      <RoundedBox args={[1.1, 0.7, 0.22]} radius={0.2} smoothness={6}>
        {clay(C.sage)}
      </RoundedBox>
      <mesh position={[-0.35, -0.42, 0]} rotation={[0, 0, Math.PI / 5]}>
        <coneGeometry args={[0.12, 0.3, 16]} />
        {clay(C.sage)}
      </mesh>
      {[-0.25, 0, 0.25].map((x) => (
        <mesh key={x} position={[x, 0, 0.12]}>
          <sphereGeometry args={[0.07, 20, 20]} />
          {clay(C.cream)}
        </mesh>
      ))}
    </group>
  );
}

function Rig({ children, still }: { children: ReactNode; still: boolean }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state, dt) => {
    const g = ref.current;
    const idle = still ? 0 : state.clock.elapsedTime * 0.08;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * 0.35 + Math.sin(idle) * 0.15, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.2, 0.05);
  });
  return <group ref={ref}>{children}</group>;
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null!);
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Stop rendering when the hero is off screen to save battery.
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  const sp = still ? 0 : 1;

  return (
    <div ref={wrap} className="hero-canvas" aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 9.5], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <hemisphereLight args={[C.cream, C.sand, 1.1]} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#fff4e6" />
        <directionalLight position={[-5, -2, 3]} intensity={0.6} color={C.sand} />
        <Rig still={still}>
          <Piece base={[0.2, 0.1, 0]} spread={0.3} speed={1.2 * sp} rot={[0.05, -0.35, 0.06]}>
            <Phone />
          </Piece>
          <Piece base={[-1.5, 1.0, -0.8]} speed={1.6 * sp} rot={[0.1, 0.45, -0.12]}>
            <PostCard />
          </Piece>
          <Piece base={[1.9, 1.35, -0.4]} speed={2 * sp} rot={[0.3, -0.4, 0.1]}>
            <PlayButton />
          </Piece>
          <Piece base={[1.8, -1.4, 0.3]} speed={1.5 * sp} rot={[0.35, -0.6, 0]}>
            <AdsChart />
          </Piece>
          <Piece base={[-1.3, -1.45, 0.6]} speed={1.8 * sp} rot={[0, 0.3, 0.08]}>
            <Bubble />
          </Piece>
          <Piece base={[0.8, 1.8, 0.8]} speed={2.4 * sp}>
            <mesh>
              <sphereGeometry args={[0.32, 48, 48]} />
              {clay(C.terra, { clearcoat: 1, roughness: 0.3 })}
            </mesh>
          </Piece>
          <Piece base={[-0.6, -2.1, 1]} speed={2.2 * sp}>
            <mesh>
              <sphereGeometry args={[0.16, 32, 32]} />
              {clay(C.sand)}
            </mesh>
          </Piece>
          <Piece base={[-2.0, -0.1, 0.4]} speed={2.6 * sp}>
            <mesh>
              <torusGeometry args={[0.2, 0.07, 20, 40]} />
              {clay(C.terra)}
            </mesh>
          </Piece>
        </Rig>
        <ContactShadows position={[0, -2.9, 0]} opacity={0.28} scale={12} blur={2.8} far={5} color={C.char} />
      </Canvas>
    </div>
  );
}
