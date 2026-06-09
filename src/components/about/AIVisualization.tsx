"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { motion } from "framer-motion";

const NODE_LAYERS = [
  { count: 3, x: -2.5 },
  { count: 5, x: -1.2 },
  { count: 4, x: 0.2 },
  { count: 5, x: 1.5 },
  { count: 2, x: 2.8 },
];

function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);

  const { nodes, connections } = useMemo(() => {
    const nodes: { pos: THREE.Vector3; layer: number; idx: number }[] = [];
    NODE_LAYERS.forEach((layer, li) => {
      for (let i = 0; i < layer.count; i++) {
        const y = (i - (layer.count - 1) / 2) * 0.9;
        nodes.push({ pos: new THREE.Vector3(layer.x, y, 0), layer: li, idx: i });
      }
    });

    const connections: { from: THREE.Vector3; to: THREE.Vector3; delay: number }[] = [];
    for (let li = 0; li < NODE_LAYERS.length - 1; li++) {
      const fromNodes = nodes.filter(n => n.layer === li);
      const toNodes = nodes.filter(n => n.layer === li + 1);
      fromNodes.forEach((fn, fi) => {
        toNodes.forEach((tn, ti) => {
          connections.push({ from: fn.pos.clone(), to: tn.pos.clone(), delay: (fi + ti) * 0.3 });
        });
      });
    }
    return { nodes, connections };
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Connection lines — brighter */}
      {connections.map((conn, i) => (
        <PulsingLine key={`conn-${i}`} from={conn.from} to={conn.to} delay={conn.delay} />
      ))}
      {/* Nodes */}
      {nodes.map((node, i) => (
        <PulsingNode key={`node-${i}`} position={node.pos} delay={i * 0.2} />
      ))}
    </group>
  );
}

function PulsingLine({ from, to, delay }: { from: THREE.Vector3; to: THREE.Vector3; delay: number }) {
  const lineRef = useRef<THREE.Line>(null);
  const points = useMemo(() => [from, to], [from, to]);
  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  useFrame((state) => {
    if (lineRef.current) {
      const mat = lineRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.15 + 0.2 * Math.abs(Math.sin(state.clock.elapsedTime * 1.2 + delay));
    }
  });

  return (
    <primitive object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: "#f0b429", transparent: true, opacity: 0.2 }))} ref={lineRef} />
  );
}

function PulsingNode({ position, delay }: { position: THREE.Vector3; delay: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const pulse = 0.06 * Math.sin(state.clock.elapsedTime * 2 + delay);
      meshRef.current.scale.setScalar(1 + pulse);
    }
    if (glowRef.current) {
      const mat = glowRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.08 + 0.1 * Math.abs(Math.sin(state.clock.elapsedTime * 1.5 + delay));
    }
  });

  return (
    <group position={position}>
      {/* Glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshBasicMaterial color="#f0b429" transparent opacity={0.12} />
      </mesh>
      {/* Core node */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color="#f0b429" />
      </mesh>
    </group>
  );
}

function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 60;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#f0b429" transparent opacity={0.25} sizeAttenuation />
    </points>
  );
}

const dataCards = [
  { label: "WSI Input", value: "224×224px", top: "8%", left: "5%", delay: 0 },
  { label: "CNN Features", value: "512-dim", top: "30%", right: "5%", delay: 0.3 },
  { label: "Clinical Data", value: "42 features", bottom: "32%", left: "5%", delay: 0.6 },
  { label: "Recurrence Risk", value: "52.2%", bottom: "8%", right: "5%", delay: 0.9 },
];

export default function AIVisualization() {
  return (
    <div style={{
      width: "100%", aspectRatio: "4/5",
      borderRadius: "12px", overflow: "hidden",
      borderTop: "2px solid #f0b429",
      borderRight: "1px solid #2a2a2a",
      borderBottom: "1px solid #2a2a2a",
      borderLeft: "1px solid #2a2a2a",
      background: "linear-gradient(135deg, #08080f 0%, #0c0c1a 100%)",
      position: "relative",
    }}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 58 }}
        style={{ position: "absolute", inset: 0 }}
        gl={{ alpha: true }}
      >
        <FloatingParticles />
        <NeuralNetwork />
      </Canvas>

      {dataCards.map((card) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: card.delay + 0.5 }}
          style={{
            position: "absolute",
            top: card.top, bottom: card.bottom,
            left: card.left, right: card.right,
            padding: "0.5rem 0.85rem",
            background: "rgba(8,8,18,0.92)",
            border: "1px solid rgba(240,180,41,0.35)",
            borderRadius: "8px",
            backdropFilter: "blur(10px)",
            zIndex: 10,
          }}
        >
          <div style={{ fontFamily: "monospace", fontSize: "0.6rem", color: "#f0b429", letterSpacing: "0.1em", marginBottom: "0.25rem" }}>
            {card.label}
          </div>
          <div style={{ fontFamily: "monospace", fontSize: "0.8rem", color: "#ffffff", fontWeight: 700 }}>
            {card.value}
          </div>
        </motion.div>
      ))}

      <div style={{
        position: "absolute", bottom: "1rem", left: "50%", transform: "translateX(-50%)",
        fontFamily: "monospace", fontSize: "0.58rem", color: "#3f3f46",
        letterSpacing: "0.15em", textTransform: "uppercase", zIndex: 10, whiteSpace: "nowrap",
      }}>
        Multimodal AI · NSCLC Prediction
      </div>

      <div style={{ position: "absolute", bottom: 0, right: 0, width: "80px", height: "80px", background: "linear-gradient(135deg, transparent 50%, rgba(240,180,41,0.06) 50%)" }} />
    </div>
  );
}
