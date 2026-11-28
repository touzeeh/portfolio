'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import { useSpatial } from '@/context/SpatialContext';
import {
  InnerSightModel,
  KarigarKartModel,
  RouteGuardModel,
  CredentialsPrismModel,
  SignalBeaconModel,
} from './ProjectModels3D';

export type StageModelType = 'innersight' | 'karigarkart' | 'routeguard' | 'credentials' | 'signal';

interface InteractiveStageGroupProps {
  modelType: StageModelType;
  wireframe: boolean;
  reducedMotion: boolean;
  dragYawRef: React.MutableRefObject<number>;
  dragPitchRef: React.MutableRefObject<number>;
  activeFloor: 'all' | 0 | 1 | 2;
  interactiveDrag: boolean;
}

const InteractiveStageGroup: React.FC<InteractiveStageGroupProps> = ({
  modelType,
  wireframe,
  reducedMotion,
  dragYawRef,
  dragPitchRef,
  activeFloor,
  interactiveDrag,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current || !interactiveDrag) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      dragYawRef.current,
      0.12
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      dragPitchRef.current,
      0.12
    );
  });

  return (
    <group ref={groupRef}>
      {modelType === 'innersight' && (
        <InnerSightModel
          wireframe={wireframe}
          reducedMotion={reducedMotion}
          activeFloor={activeFloor}
          rotationSpeed={0.18}
        />
      )}
      {modelType === 'karigarkart' && (
        <KarigarKartModel
          wireframe={wireframe}
          reducedMotion={reducedMotion}
          rotationSpeed={0.28}
        />
      )}
      {modelType === 'routeguard' && (
        <RouteGuardModel
          wireframe={wireframe}
          reducedMotion={reducedMotion}
        />
      )}
      {modelType === 'credentials' && (
        <CredentialsPrismModel reducedMotion={reducedMotion} />
      )}
      {modelType === 'signal' && (
        <SignalBeaconModel reducedMotion={reducedMotion} />
      )}
    </group>
  );
};

interface StageViewport3DProps {
  projectId: StageModelType;
  className?: string;
  cameraZ?: number;
  interactiveDrag?: boolean;
}

const emptySub = () => () => {};

export const StageViewport3D: React.FC<StageViewport3DProps> = ({
  projectId,
  className = '',
  cameraZ = 6.2,
  interactiveDrag = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const glRef = useRef<THREE.WebGLRenderer | null>(null);
  const [inView, setInView] = useState(projectId === 'innersight');
  const mounted = useSyncExternalStore(emptySub, () => true, () => false);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const { wireframeMode, activeFloor, dragYawRef, dragPitchRef, inspectProject } = useSpatial();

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

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '60px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Synchronously free WebGL context whenever canvas leaves viewport or unmounts
  const shouldRenderCanvas = mounted && webGlSupported && inView && !inspectProject;

  useEffect(() => {
    if (!shouldRenderCanvas && glRef.current) {
      try {
        glRef.current.getContext()?.getExtension('WEBGL_lose_context')?.loseContext();
        glRef.current.dispose();
        glRef.current = null;
      } catch {}
    }
  }, [shouldRenderCanvas]);

  useEffect(() => {
    return () => {
      try {
        glRef.current?.getContext()?.getExtension('WEBGL_lose_context')?.loseContext();
        glRef.current?.dispose();
        glRef.current = null;
      } catch {}
    };
  }, []);

  if (!webGlSupported) {
    return (
      <div
        ref={containerRef}
        className={`w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.14),transparent_70%)] ${className}`}
      />
    );
  }

  return (
    <div ref={containerRef} className={`w-full h-full pointer-events-none ${className}`}>
      {shouldRenderCanvas && (
        <Canvas
          camera={{ position: [0, 0.25, cameraZ], fov: 42 }}
          dpr={[1, 1.5]}
          frameloop={isHidden ? 'never' : 'always'}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            glRef.current = gl;
          }}
        >
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 6, 7]} intensity={2.1} color="#f8fafc" />
          <directionalLight position={[-6, -3, 5]} intensity={1.2} color="#22d3ee" />
          <InteractiveStageGroup
            modelType={projectId}
            wireframe={interactiveDrag ? wireframeMode : false}
            reducedMotion={shouldReduceMotion}
            dragYawRef={dragYawRef}
            dragPitchRef={dragPitchRef}
            activeFloor={projectId === 'innersight' ? activeFloor : 'all'}
            interactiveDrag={interactiveDrag}
          />
        </Canvas>
      )}
    </div>
  );
};
