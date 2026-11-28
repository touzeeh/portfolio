'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import type { BuildingFloor } from '@/context/SpatialContext';

export interface SpatialModelProps {
  wireframe?: boolean;
  reducedMotion?: boolean;
  isMobile?: boolean;
  activeFloor?: BuildingFloor;
  rotationSpeed?: number;
}

/**
 * 1. InnerSight Architectural Atrium (3-floor WebGL hospital + live A* pathfinding)
 */
export const InnerSightModel: React.FC<SpatialModelProps> = ({
  wireframe = false,
  reducedMotion = false,
  activeFloor = 'all',
  rotationSpeed = 0.14,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const waypoints = useMemo(
    () => [
      new THREE.Vector3(-1.45, -1.25, 0.95),
      new THREE.Vector3(-0.55, -1.25, 0.95),
      new THREE.Vector3(-0.55, -1.25, -0.35),
      new THREE.Vector3(-0.08, -1.25, -0.35), // L1 Lift
      new THREE.Vector3(-0.08, 0.0, -0.35),   // L2 Lift
      new THREE.Vector3(0.75, 0.0, -0.35),
      new THREE.Vector3(0.75, 0.0, 0.55),
      new THREE.Vector3(1.05, 0.0, 0.55),     // L2 Stair
      new THREE.Vector3(1.05, 1.25, 0.55),    // L3 Stair
      new THREE.Vector3(0.25, 1.25, 0.55),
      new THREE.Vector3(-0.85, 1.25, -0.55),  // Destination Wing
    ],
    []
  );

  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(waypoints, false, 'catmullrom', 0.15),
    [waypoints]
  );

  const pathGeometry = useMemo(
    () => new THREE.TubeGeometry(curve, 96, 0.024, 8, false),
    [curve]
  );

  const gridLinesGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const floors = [-1.25, 0.0, 1.25];
    const halfW = 1.85;
    const halfD = 1.35;

    floors.forEach((y) => {
      pts.push(new THREE.Vector3(-halfW, y, 0), new THREE.Vector3(halfW, y, 0));
      pts.push(new THREE.Vector3(0, y, -halfD), new THREE.Vector3(0, y, halfD));
      pts.push(new THREE.Vector3(-halfW * 0.5, y, -halfD), new THREE.Vector3(-halfW * 0.5, y, halfD));
      pts.push(new THREE.Vector3(halfW * 0.5, y, -halfD), new THREE.Vector3(halfW * 0.5, y, halfD));
    });

    const columns: [number, number][] = [
      [-halfW, -halfD],
      [halfW, -halfD],
      [halfW, halfD],
      [-halfW, halfD],
      [-0.08, -0.35],
      [1.05, 0.55],
    ];
    columns.forEach(([x, z]) => {
      pts.push(new THREE.Vector3(x, -1.25, z), new THREE.Vector3(x, 1.25, z));
    });

    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (pulseRef.current) {
      const progress = (t * 0.18) % 1;
      const pos = curve.getPointAt(progress);
      pulseRef.current.position.copy(pos);
    }

    if (groupRef.current && rotationSpeed !== 0) {
      groupRef.current.rotation.y = -0.58 + Math.sin(t * rotationSpeed) * 0.14;
    }
  });

  const floorHeights = [-1.25, 0.0, 1.25] as const;

  return (
    <group ref={groupRef} rotation={[0.42, -0.58, 0]}>
      {/* 3 Floor Slabs with Specular Glass Edges */}
      {floorHeights.map((y, index) => {
        const isHighlighted = activeFloor === 'all' || activeFloor === index;
        const opacity = wireframe ? 0.05 : isHighlighted ? 0.34 : 0.09;
        const edgeColor = activeFloor === index ? '#22d3ee' : isHighlighted ? '#38bdf8' : '#334155';

        return (
          <group key={y} position={[0, y, 0]}>
            <mesh>
              <boxGeometry args={[3.7, 0.06, 2.7]} />
              <meshStandardMaterial
                color={isHighlighted ? '#0d263d' : '#0b1222'}
                metalness={0.45}
                roughness={0.28}
                transparent
                opacity={opacity}
                wireframe={wireframe}
                depthWrite={false}
              />
              <Edges color={edgeColor} threshold={15} />
            </mesh>
          </group>
        );
      })}

      {/* Architectural Sub-Grid & Elevator Core Columns */}
      <lineSegments geometry={gridLinesGeometry}>
        <lineBasicMaterial color="#0ea5e9" transparent opacity={0.35} />
      </lineSegments>

      {/* Active 3D A* Route Spline Tube */}
      <mesh geometry={pathGeometry}>
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.9}
          roughness={0.2}
          wireframe={wireframe}
        />
      </mesh>

      {/* Junction Waypoint Nodes */}
      {waypoints.map((pt, idx) => {
        const isDestination = idx === waypoints.length - 1;
        return (
          <mesh key={idx} position={pt}>
            <sphereGeometry args={[isDestination ? 0.095 : 0.048, 14, 14]} />
            <meshStandardMaterial
              color={isDestination ? '#fbbf24' : '#22d3ee'}
              emissive={isDestination ? '#fbbf24' : '#22d3ee'}
              emissiveIntensity={isDestination ? 1.4 : 0.7}
            />
          </mesh>
        );
      })}

      {/* Live Traveling Packet along A* Route */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#22d3ee" emissiveIntensity={1.8} />
      </mesh>
    </group>
  );
};

/**
 * 2. KarigarKart 8-Table Relational PostgreSQL & FastAPI 3D Graph Cluster
 */
export const KarigarKartModel: React.FC<SpatialModelProps> = ({
  wireframe = false,
  reducedMotion = false,
  rotationSpeed = 0.22,
}) => {
  const clusterRef = useRef<THREE.Group>(null);
  const packetARef = useRef<THREE.Mesh>(null);
  const packetBRef = useRef<THREE.Mesh>(null);

  const tableNodes = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const radius = i % 2 === 0 ? 1.55 : 1.15;
      const y = i % 2 === 0 ? 0.52 : -0.52;
      nodes.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    }
    return nodes;
  }, []);

  const edgeGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const origin = new THREE.Vector3(0, 0, 0);
    tableNodes.forEach((n, idx) => {
      pts.push(origin, n);
      const next = tableNodes[(idx + 1) % tableNodes.length];
      pts.push(n, next);
      const jump = tableNodes[(idx + 3) % tableNodes.length];
      pts.push(n, jump);
    });
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [tableNodes]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (clusterRef.current && rotationSpeed !== 0) {
      clusterRef.current.rotation.y = t * rotationSpeed;
      clusterRef.current.rotation.x = Math.sin(t * 0.35) * 0.14;
    }
    if (packetARef.current) {
      const a = t * 1.4;
      packetARef.current.position.set(Math.cos(a) * 1.4, Math.sin(a * 0.7) * 0.45, Math.sin(a) * 1.4);
    }
    if (packetBRef.current) {
      const b = -t * 1.1 + 2.1;
      packetBRef.current.position.set(Math.cos(b) * 1.1, Math.cos(b) * 0.5, Math.sin(b) * 1.1);
    }
  });

  return (
    <group ref={clusterRef}>
      {/* Central FastAPI Gateway Core */}
      <mesh>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial
          color="#0f2538"
          metalness={0.55}
          roughness={0.22}
          transparent
          opacity={wireframe ? 0.15 : 0.78}
          wireframe={wireframe}
        />
        <Edges color="#22d3ee" />
      </mesh>

      {/* 8 Relational Schema Table Nodes */}
      {tableNodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <boxGeometry args={[0.32, 0.32, 0.32]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#112240' : '#16294a'}
            metalness={0.4}
            roughness={0.3}
            transparent
            opacity={wireframe ? 0.2 : 0.85}
            wireframe={wireframe}
          />
          <Edges color={idx === 0 ? '#fbbf24' : '#38bdf8'} />
        </mesh>
      ))}

      {/* Foreign-Key Topology Vectors */}
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color="#22d3ee" transparent opacity={0.45} />
      </lineSegments>

      {/* Live API Telemetry Packets */}
      <mesh ref={packetARef}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#ffffff" emissive="#22d3ee" emissiveIntensity={1.6} />
      </mesh>
      <mesh ref={packetBRef}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshStandardMaterial color="#ffffff" emissive="#fbbf24" emissiveIntensity={1.3} />
      </mesh>
    </group>
  );
};

/**
 * 3. RouteGuard Concentric Token-Bucket Gimbal Shield (<2ms middleware)
 */
export const RouteGuardModel: React.FC<SpatialModelProps> = ({
  wireframe = false,
  reducedMotion = false,
}) => {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = t * 0.25;
      outerRingRef.current.rotation.y = t * 0.18;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y = -t * 0.32;
      midRingRef.current.rotation.z = t * 0.21;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.42;
      innerRingRef.current.rotation.x = Math.sin(t * 0.5) * 0.6;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.45;
    }
  });

  return (
    <group>
      {/* Protected Route Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial
          color="#0f283e"
          metalness={0.6}
          roughness={0.2}
          transparent
          opacity={wireframe ? 0.18 : 0.88}
          wireframe={wireframe}
        />
        <Edges color="#22d3ee" />
      </mesh>

      {/* Outer Token Bucket Ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.55, 0.045, 12, 48]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.65}
          roughness={0.25}
          wireframe={wireframe}
        />
        <Edges color="#94a3b8" threshold={25} />
      </mesh>

      {/* Middle Rate-Limit Gimbal */}
      <mesh ref={midRingRef}>
        <torusGeometry args={[1.22, 0.04, 12, 42]} />
        <meshStandardMaterial
          color="#0e7490"
          emissive="#22d3ee"
          emissiveIntensity={0.45}
          wireframe={wireframe}
        />
      </mesh>

      {/* Inner Enforcement Loop */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[0.88, 0.032, 10, 36]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#22d3ee"
          emissiveIntensity={0.65}
          wireframe={wireframe}
        />
      </mesh>
    </group>
  );
};

/**
 * 4. Credentials Award & Stack Prism (Section #proof)
 */
export const CredentialsPrismModel: React.FC<{ reducedMotion?: boolean }> = ({
  reducedMotion = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.24;
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <octahedronGeometry args={[0.82, 0]} />
        <meshStandardMaterial color="#1f1708" metalness={0.55} roughness={0.24} transparent opacity={0.78} />
        <Edges color="#fbbf24" />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.38, 0.025, 10, 48]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.55} />
      </mesh>
    </group>
  );
};

/**
 * 5. Signal Transceiver Halo (Section #contact)
 */
export const SignalBeaconModel: React.FC<{ reducedMotion?: boolean }> = ({
  reducedMotion = false,
}) => {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.z = t * 0.14;
      outerRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.08;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = -t * 0.22;
      innerRef.current.rotation.y = Math.cos(t * 0.35) * 0.15;
    }
  });

  return (
    <group>
      <mesh ref={outerRef}>
        <torusGeometry args={[1.6, 0.022, 10, 64]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.3} />
        <Edges color="#38bdf8" threshold={25} />
      </mesh>
      <mesh ref={innerRef} rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.05, 0.02, 10, 48]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.6} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#22d3ee" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
};
