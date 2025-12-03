import React, { useMemo } from 'react';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';
import * as THREE from 'three';

// Import shader code
import terrainVertexShader from '../../shaders/terrain.vert?raw';
import terrainFragmentShader from '../../shaders/terrain.frag?raw';

// Create the shader material
const TerrainMaterial = shaderMaterial(
  {
    uTime: 0.0,
    uDisplacementScale: 2.0,
    uNoiseScale: 0.1,
    uNoiseFrequency: 1.0,
    uBaseColor: new THREE.Color(0.2, 0.3, 0.2),
    uHighColor: new THREE.Color(0.4, 0.5, 0.4),
    uLowColor: new THREE.Color(0.15, 0.2, 0.15),
    uColorBlend: 0.5,
  },
  terrainVertexShader,
  terrainFragmentShader
);

// Extend R3F to recognize the material
extend({ TerrainMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      terrainMaterial: any;
    }
  }
}

interface TerrainProps {
  size?: number;
  segments?: number;
  displacementScale?: number;
  noiseScale?: number;
  noiseFrequency?: number;
}

/**
 * Terrain - Procedurally generated terrain using noise displacement
 * Creates natural-looking landscapes in the Bryce style
 */
export const Terrain: React.FC<TerrainProps> = ({
  size = 50,
  segments = 64,
  displacementScale = 2.0,
  noiseScale = 0.1,
  noiseFrequency = 1.0,
}) => {
  const terrainGeometry = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(size, size, segments, segments);
    // Rotate to be horizontal
    geometry.rotateX(-Math.PI / 2);
    return geometry;
  }, [size, segments]);

  return (
    <mesh geometry={terrainGeometry} receiveShadow castShadow>
      <terrainMaterial
        uDisplacementScale={displacementScale}
        uNoiseScale={noiseScale}
        uNoiseFrequency={noiseFrequency}
      />
    </mesh>
  );
};

