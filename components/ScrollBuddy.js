"use client";
import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";

const clay = (color, extra = {}) => (
  <meshPhysicalMaterial color={color} roughness={0.5} clearcoat={0.5} clearcoatRoughness={0.35} {...extra} />
);

// The brand "pixel": a clay cube in the poster colours with the terracotta logo dot orbiting it.
function Pixel({ prog }) {
  const g = useRef();
  const dot = useRef();
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    g.current.rotation.x = prog.current * Math.PI * 4 + t * 0.25;
    g.current.rotation.y = prog.current * Math.PI * 7 + t * 0.4;
    dot.current.position.set(Math.cos(t * 1.6) * 1.05, Math.sin(t * 1.1) * 0.35, Math.sin(t * 1.6) * 1.05);
  });
  return (
    <>
      <group ref={g}>
        <RoundedBox args={[1, 1, 1]} radius={0.2} smoothness={5}>
          {clay("#E3B778")}
        </RoundedBox>
        {/* coloured "tiles" on two faces, like the post grid in the hero phone */}
        {[["#C65D3B", [0, 0, 0.5]], ["#7C9A82", [0.5, 0, 0]]].map(([c, p], i) => (
          <mesh key={i} position={p} rotation={[0, i ? Math.PI / 2 : 0, 0]}>
            <boxGeometry args={[0.6, 0.6, 0.04]} />
            {clay(c)}
          </mesh>
        ))}
      </group>
      <mesh ref={dot}>
        <sphereGeometry args={[0.17, 32, 32]} />
        {clay("#C65D3B", { clearcoat: 1, roughness: 0.25 })}
      </mesh>
    </>
  );
}

// Travels with the scroll from the hero down to the footer, weaving between the page edges.
export default function ScrollBuddy() {
  const box = useRef();
  const prog = useRef(0);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    let raf;
    const cur = { x: 1, y: 0.5 };
    const loop = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
      prog.current += (p - prog.current) * 0.08;
      const q = prog.current;
      // right → left → right …, ending on the right of the footer
      const tx = 0.5 + 0.5 * Math.sin(q * Math.PI * 4 + Math.PI / 2);
      const ty = 0.42 + 0.22 * Math.sin(q * Math.PI * 7);
      cur.x += (tx - cur.x) * 0.1;
      cur.y += (ty - cur.y) * 0.1;
      const el = box.current;
      if (el) {
        const s = el.offsetWidth;
        el.style.transform = `translate3d(${cur.x * (innerWidth - s - 16) + 8}px, ${cur.y * (innerHeight - s)}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!on) return null;
  return (
    <div ref={box} className="buddy" aria-hidden="true">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 4.2], fov: 40 }} gl={{ antialias: true, alpha: true }}>
        <hemisphereLight args={["#F7F1E8", "#E3B778", 1.2]} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} color="#fff4e6" />
        <Pixel prog={prog} />
      </Canvas>
    </div>
  );
}
