import React, { useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { BryceSky } from './BryceSky';
import { Terrain } from './Terrain';
import { TrackballControls } from '../Controls/TrackballControls';
import { SceneObjectRenderer } from './SceneObjectRenderer';
import { useBryceStore } from '../../store/useBryceStore';
import * as THREE from 'three';

/**
 * CameraController - Updates camera FOV when store changes
 */
const CameraController: React.FC = () => {
  const { camera } = useThree();
  const cameraSettings = useBryceStore((state) => state.cameraSettings);

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = cameraSettings.fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, cameraSettings.fov]);

  return null;
};

/**
 * BryceViewport - The central 3D rendering canvas
 * This will contain the scene, camera, and all 3D objects
 */
export const BryceViewport: React.FC = () => {
  const cameraSettings = useBryceStore((state) => state.cameraSettings);

  return (
    <Canvas
      camera={{ position: [0, 8, 15], fov: cameraSettings.fov }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 2]}
    >
      <CameraController />
      {/* Atmospheric Sky */}
      <BryceSky 
        radius={500}
        horizonHeight={0.0}
        glowIntensity={0.6}
      />
      
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} castShadow />
      <directionalLight position={[-5, 5, -5]} intensity={0.3} />
      
      {/* Procedural Terrain */}
      <Terrain 
        size={100}
        segments={128}
        displacementScale={3.0}
        noiseScale={0.08}
        noiseFrequency={1.2}
      />
      
      {/* Render all scene objects */}
      <SceneObjectRenderer />
      
      {/* Grid helper (temporary, for reference) - can be removed later */}
      <gridHelper args={[100, 50, '#333333', '#222222']} />
      
      {/* Custom Trackball Controls - Bryce-style interaction */}
      <TrackballControls
        enabled={true}
        rotateSpeed={1.0}
        zoomSpeed={1.0}
        panSpeed={1.0}
        minDistance={5}
        maxDistance={100}
        target={[0, 0, 0]}
      />
    </Canvas>
  );
};

