/**
 * Animation Configuration Flags
 */
export const ANIMATION_FLAGS = {
  condensedHeader: true,
  sectionReveals: true,
  magneticButtons: true,
  modalTransitions: true,
  microInteractions: true,
  audioReactiveRing: true,
} as const;

export type AnimationFlagKey = keyof typeof ANIMATION_FLAGS;
