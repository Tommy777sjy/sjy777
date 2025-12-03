import * as THREE from 'three';

export type ParticleData = {
  // The current active position
  currentPos: THREE.Vector3;
  // The calculated position in the Tree formation
  treePos: THREE.Vector3;
  // The calculated position in the Heart formation
  heartPos: THREE.Vector3;
  // Rotation speed for individual particle sparkle
  rotationSpeed: THREE.Vector3;
  // Initial rotation
  initialRotation: THREE.Euler;
  // Scale of the particle
  scale: number;
  // Color of the particle
  color: THREE.Color;
  // Shape type for visual variety
  type: 'cube' | 'sphere' | 'ornament' | 'ruby' | 'emerald' | 'diamond' | 'hat_red' | 'hat_white';
};

export interface ParticleSystemProps {
  count: number;
  isHovered: boolean;
}