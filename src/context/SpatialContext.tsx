/* oxlint-disable react/only-export-components */
'use client';

import React, { createContext, useContext, useRef, useState, useCallback, ReactNode } from 'react';
import type { SiteProject } from '@/data/site';

export type SpatialSection = 'hero' | 'work' | 'proof' | 'contact';
export type ProjectId = 'innersight' | 'karigarkart' | 'routeguard';
export type BuildingFloor = 'all' | 0 | 1 | 2;

interface SpatialContextType {
  activeSection: SpatialSection;
  setActiveSection: (section: SpatialSection) => void;
  selectedProject: ProjectId;
  setSelectedProject: (id: ProjectId) => void;
  activeFloor: BuildingFloor;
  setActiveFloor: (floor: BuildingFloor) => void;
  wireframeMode: boolean;
  toggleWireframeMode: () => void;
  inspectProject: SiteProject | null;
  setInspectProject: (project: SiteProject | null) => void;
  dragYawRef: React.MutableRefObject<number>;
  dragPitchRef: React.MutableRefObject<number>;
  resetDragAngles: () => void;
}

const SpatialContext = createContext<SpatialContextType | null>(null);

export const SpatialProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeSection, setActiveSection] = useState<SpatialSection>('hero');
  const [selectedProject, setSelectedProject] = useState<ProjectId>('innersight');
  const [activeFloor, setActiveFloor] = useState<BuildingFloor>('all');
  const [wireframeMode, setWireframeMode] = useState<boolean>(false);
  const [inspectProject, setInspectProject] = useState<SiteProject | null>(null);

  const dragYawRef = useRef(0);
  const dragPitchRef = useRef(0);

  const toggleWireframeMode = useCallback(() => {
    setWireframeMode((prev) => !prev);
  }, []);

  const resetDragAngles = useCallback(() => {
    dragYawRef.current = 0;
    dragPitchRef.current = 0;
  }, []);

  return (
    <SpatialContext.Provider
      value={{
        activeSection,
        setActiveSection,
        selectedProject,
        setSelectedProject,
        activeFloor,
        setActiveFloor,
        wireframeMode,
        toggleWireframeMode,
        inspectProject,
        setInspectProject,
        dragYawRef,
        dragPitchRef,
        resetDragAngles,
      }}
    >
      {children}
    </SpatialContext.Provider>
  );
};

export const useSpatial = (): SpatialContextType => {
  const ctx = useContext(SpatialContext);
  if (!ctx) {
    throw new Error('useSpatial must be used inside SpatialProvider');
  }
  return ctx;
};
