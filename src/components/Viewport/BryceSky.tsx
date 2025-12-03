import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';

// Import shader code
import skyVertexShader from '../../shaders/bryceSky.vert?raw';
import skyFragmentShader from '../../shaders/bryceSky.frag?raw';

// Create the shader material
const BryceSkyMaterial = shaderMaterial(
  {
    uTopColor: new THREE.Color(0.1, 0.2, 0.4),        // Dark blue at top
    uHorizonColor: new THREE.Color(0.3, 0.5, 0.7),     // Teal-blue at horizon
    uGroundColor: new THREE.Color(0.1, 0.1, 0.15),    // Dark grey below horizon
    uHorizonHeight: 0.0,                                // Horizon line
    uGlowIntensity: 0.5,                                // Glow strength
    uTime: 0.0,
  },
  skyVertexShader,
  skyFragmentShader
);

// Extend R3F to recognize the material
extend({ BryceSkyMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      bryceSkyMaterial: any;
    }
  }
}

interface BryceSkyProps {
  radius?: number;
  topColor?: THREE.Color;
  horizonColor?: THREE.Color;
  groundColor?: THREE.Color;
  horizonHeight?: number;
  glowIntensity?: number;
}

/**
 * BryceSky - Atmospheric sky sphere with custom shader
 * Mimics the signature Bryce 4.0 "Sky Lab" gradients
 */
export const BryceSky: React.FC<BryceSkyProps> = ({
  radius = 500,
  topColor,
  horizonColor,
  groundColor,
  horizonHeight = 0.0,
  glowIntensity = 0.5,
}) => {
  const skyGeometry = useMemo(() => {
    return new THREE.SphereGeometry(radius, 32, 16);
  }, [radius]);

  // Animate time for potential effects
  useFrame((state) => {
    // Optional: animate sky over time
    // This can be used for day/night cycles or atmospheric effects
  });

  return (
    <mesh geometry={skyGeometry} scale={[1, 1, 1]} frustumCulled={false}>
      <bryceSkyMaterial
        uTopColor={topColor || new THREE.Color(0.1, 0.2, 0.4)}
        uHorizonColor={horizonColor || new THREE.Color(0.3, 0.5, 0.7)}
        uGroundColor={groundColor || new THREE.Color(0.1, 0.1, 0.15)}
        uHorizonHeight={horizonHeight}
        uGlowIntensity={glowIntensity}
        side={THREE.BackSide}
      />
    </mesh>
  );
};

