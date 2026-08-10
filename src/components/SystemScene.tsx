import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, Html } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { SYSTEM_NODES, SYSTEM_EDGES, type Node3D } from "./system-graph";

const ACCENT = "#f0a860";
const DIM = "#8b8f96";

function NodeMesh({
  node,
  active,
  onHover,
}: {
  node: Node3D;
  active: boolean;
  onHover: (id: string | null) => void;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const target = active ? 1.55 : 1;
    if (ref.current) {
      ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.12);
      ref.current.position.y = node.position[1] + Math.sin(t * 0.8 + node.position[0]) * 0.06;
    }
    if (halo.current) {
      halo.current.position.y = ref.current ? ref.current.position.y : node.position[1];
      const m = halo.current.material as THREE.MeshBasicMaterial;
      m.opacity = THREE.MathUtils.lerp(m.opacity, active ? 0.22 : 0.07, 0.1);
    }
  });

  return (
    <group>
      <mesh
        ref={ref}
        position={node.position}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(node.id);
        }}
        onPointerOut={() => onHover(null)}
      >
        <icosahedronGeometry args={[0.15, 1]} />
        <meshStandardMaterial
          color={active ? ACCENT : "#e8e9ec"}
          emissive={active ? ACCENT : "#000000"}
          emissiveIntensity={active ? 0.6 : 0}
          roughness={0.3}
          metalness={0.35}
        />
      </mesh>
      <mesh ref={halo} position={node.position}>
        <sphereGeometry args={[0.42, 16, 16]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.07} depthWrite={false} />
      </mesh>
      {active ? (
        <Html position={node.position} center distanceFactor={7} zIndexRange={[10, 0]}>
          <div className="pointer-events-none -translate-y-12 whitespace-nowrap rounded-md border border-border bg-card/90 px-3 py-1.5 text-center backdrop-blur">
            <span className="block text-[13px] font-medium text-foreground">{node.label}</span>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {node.caption}
            </span>
          </div>
        </Html>
      ) : null}
    </group>
  );
}

function Edge({
  from,
  to,
  active,
}: {
  from: [number, number, number];
  to: [number, number, number];
  active: boolean;
}) {
  const pulse = useRef<THREE.Mesh>(null);
  const a = useMemo(() => new THREE.Vector3(...from), [from]);
  const b = useMemo(() => new THREE.Vector3(...to), [to]);
  const offset = useMemo(() => Math.random(), []);

  useFrame((state) => {
    if (!pulse.current) return;
    const t = (state.clock.elapsedTime * (active ? 0.55 : 0.18) + offset) % 1;
    pulse.current.position.lerpVectors(a, b, t);
    const m = pulse.current.material as THREE.MeshBasicMaterial;
    m.opacity = active ? 0.95 : 0.4;
  });

  return (
    <group>
      <Line
        points={[from, to]}
        color={active ? ACCENT : DIM}
        transparent
        opacity={active ? 0.55 : 0.16}
        lineWidth={active ? 1.4 : 1}
      />
      <mesh ref={pulse}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function Graph({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const { camera } = useThree();
  const byId = useMemo(
    () => Object.fromEntries(SYSTEM_NODES.map((n) => [n.id, n])),
    [],
  );

  useFrame((state, delta) => {
    if (group.current && !reduced) {
      group.current.rotation.y += delta * (hovered ? 0.03 : 0.09);
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.06;
    }
    const px = state.pointer.x * 1.1;
    const py = state.pointer.y * 0.7;
    camera.position.x += (px - camera.position.x) * 0.045;
    camera.position.y += (py - camera.position.y) * 0.045;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={group}>
      {SYSTEM_EDGES.map(([a, b]) => {
        const na = byId[a];
        const nb = byId[b];
        if (!na || !nb) return null;
        return (
          <Edge
            key={`${a}-${b}`}
            from={na.position}
            to={nb.position}
            active={hovered === a || hovered === b}
          />
        );
      })}
      {SYSTEM_NODES.map((n) => (
        <NodeMesh key={n.id} node={n} active={hovered === n.id} onHover={setHovered} />
      ))}
    </group>
  );
}

export default function SystemScene({ reduced = false }: { reduced?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 8.5], fov: 42 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <pointLight position={[-5, -3, 2]} intensity={18} color={ACCENT} distance={14} />
      <Graph reduced={reduced} />
    </Canvas>
  );
}
