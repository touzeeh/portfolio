'use client';

import React, { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

interface AmbientWorldProps {
  isMobile: boolean;
  reducedMotion: boolean;
  scrollRef: React.MutableRefObject<number>;
  pointerPos: React.MutableRefObject<{ x: number; y: number }>;
}

const emptySub = () => () => {};

const AmbientSpatialWorld: React.FC<AmbientWorldProps> = ({
  isMobile,
  reducedMotion,
  scrollRef,
  pointerPos,
}) => {
  const lookTargetRef = useRef(new THREE.Vector3(0, 0, 0));

  const particleCount = isMobile ? 120 : 260;
  const [dustPositions, dustColors] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const cCyan = new THREE.Color('#22d3ee');
    const cSlate = new THREE.Color('#64748b');
    const cWhite = new THREE.Color('#e2e8f0');

    for (let i = 0; i < particleCount; i++) {
      const p1 = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
      const p2 = Math.abs(Math.sin(i * 93.9898 + 67.345) * 24634.6345) % 1;
      const p3 = Math.abs(Math.sin(i * 45.1234 + 12.987) * 58923.1234) % 1;

      pos[i * 3] = (p1 - 0.5) * 28;
      pos[i * 3 + 1] = 5 - p2 * 36;
      pos[i * 3 + 2] = -9 + p3 * 10;

      const c = i % 4 === 0 ? cCyan : i % 3 === 0 ? cWhite : cSlate;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [particleCount]);

  const floorGridGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const extent = 22;
    const step = 2.2;
    for (let x = -extent; x <= extent; x += step) {
      pts.push(new THREE.Vector3(x, 0, -extent), new THREE.Vector3(x, 0, extent));
    }
    for (let z = -extent; z <= extent; z += step) {
      pts.push(new THREE.Vector3(-extent, 0, z), new THREE.Vector3(extent, 0, z));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame((state) => {
    const cam = state.camera;
    const s = Math.min(Math.max(scrollRef.current, 0), 1);

    const targetCamY = -s * 24;
    const parallaxX = isMobile || reducedMotion ? 0 : pointerPos.current.x * 0.45;
    const parallaxY = isMobile || reducedMotion ? 0 : -pointerPos.current.y * 0.28;

    cam.position.x = THREE.MathUtils.lerp(cam.position.x, parallaxX, 0.08);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetCamY + parallaxY, 0.08);
    cam.position.z = isMobile ? 8.8 : 7.6;

    lookTargetRef.current.y = THREE.MathUtils.lerp(lookTargetRef.current.y, targetCamY, 0.08);
    cam.lookAt(lookTargetRef.current);
  });

  const gridLevels = [-3.1, -11.5, -20.0, -28.0];

  return (
    <>
      <fog attach="fog" args={['#050811', 9, 26]} />
      <ambientLight intensity={0.75} />

      {gridLevels.map((y) => (
        <lineSegments key={y} geometry={floorGridGeometry} position={[0, y, -4]}>
          <lineBasicMaterial
            color="#0e7490"
            transparent
            opacity={0.2}
            depthWrite={false}
          />
        </lineSegments>
      ))}

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[dustColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.042 : 0.052}
          vertexColors
          transparent
          opacity={0.62}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
};

export const Scene3D: React.FC<{ isMobile?: boolean }> = ({ isMobile = false }) => {
  const mounted = useSyncExternalStore(emptySub, () => true, () => false);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const scrollRef = useRef(0);
  const pointerPos = useRef({ x: 0, y: 0 });
  const glRef = useRef<THREE.WebGLRenderer | null>(null);

  const webGlSupported = useSyncExternalStore(
    emptySub,
    () => {
      if (typeof window === 'undefined') return true;
      try {
        const canvas = document.createElement('canvas');
        return Boolean(
          canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl')
        );
      } catch {
        return false;
      }
    },
    () => true
  );

  const isHidden = useSyncExternalStore(
    (cb) => {
      if (typeof document === 'undefined') return () => {};
      document.addEventListener('visibilitychange', cb);
      return () => document.removeEventListener('visibilitychange', cb);
    },
    () => (typeof document !== 'undefined' ? document.hidden : false),
    () => false
  );

  const isViewportMobile = useSyncExternalStore(
    (cb) => {
      if (typeof window === 'undefined') return () => {};
      window.addEventListener('resize', cb);
      return () => window.removeEventListener('resize', cb);
    },
    () => (typeof window !== 'undefined' ? window.innerWidth < 768 : isMobile),
    () => isMobile
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const handlePointerMove = (e: MouseEvent) => {
      pointerPos.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = docHeight > 0 ? window.scrollY / docHeight : 0;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      try {
        glRef.current?.getContext()?.getExtension('WEBGL_lose_context')?.loseContext();
        glRef.current?.dispose();
        glRef.current = null;
      } catch {}
    };
  }, []);

  if (!mounted || !webGlSupported || shouldReduceMotion) {
    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_65%_50%_at_70%_30%,rgba(34,211,238,0.12),transparent_75%)]"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none w-full h-full overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, isViewportMobile ? 8.8 : 7.6], fov: isViewportMobile ? 52 : 45 }}
        dpr={isViewportMobile ? [1, 1.35] : [1, 1.75]}
        frameloop={isHidden ? 'never' : 'always'}
        gl={{
          antialias: !isViewportMobile,
          alpha: true,
          powerPreference: isViewportMobile ? 'low-power' : 'high-performance',
          depth: true,
        }}
        onCreated={({ gl }) => {
          glRef.current = gl;
        }}
      >
        <AmbientSpatialWorld
          isMobile={isViewportMobile}
          reducedMotion={shouldReduceMotion}
          scrollRef={scrollRef}
          pointerPos={pointerPos}
        />
      </Canvas>
    </div>
  );
};
