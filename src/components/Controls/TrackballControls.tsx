import React, { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TrackballControlsProps {
  enabled?: boolean;
  rotateSpeed?: number;
  zoomSpeed?: number;
  panSpeed?: number;
  minDistance?: number;
  maxDistance?: number;
  target?: [number, number, number];
}

/**
 * TrackballControls - Custom virtual trackball implementation
 * Mimics the Bryce 4.0 trackball interaction style
 */
export const TrackballControls: React.FC<TrackballControlsProps> = ({
  enabled = true,
  rotateSpeed = 1.0,
  zoomSpeed = 1.0,
  panSpeed = 1.0,
  minDistance = 5,
  maxDistance = 100,
  target = [0, 0, 0],
}) => {
  const { camera, gl } = useThree();
  const controlsRef = useRef<{
    isRotating: boolean;
    isPanning: boolean;
    isZooming: boolean;
    lastMouse: THREE.Vector2;
    spherical: THREE.Spherical;
    target: THREE.Vector3;
  }>();

  useEffect(() => {
    if (!controlsRef.current) {
      const spherical = new THREE.Spherical();
      spherical.setFromVector3(
        new THREE.Vector3().subVectors(camera.position, new THREE.Vector3(...target))
      );

      controlsRef.current = {
        isRotating: false,
        isPanning: false,
        isZooming: false,
        lastMouse: new THREE.Vector2(),
        spherical,
        target: new THREE.Vector3(...target),
      };
    }

    const handleMouseDown = (event: MouseEvent) => {
      if (!enabled || !controlsRef.current) return;

      const rect = gl.domElement.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );

      controlsRef.current.lastMouse = mouse;

      if (event.button === 0) {
        // Left click - rotate
        controlsRef.current.isRotating = true;
      } else if (event.button === 2) {
        // Right click - pan
        controlsRef.current.isPanning = true;
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!enabled || !controlsRef.current) return;

      const rect = gl.domElement.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );

      const delta = new THREE.Vector2().subVectors(mouse, controlsRef.current.lastMouse);

      if (controlsRef.current.isRotating) {
        // Rotate around target
        controlsRef.current.spherical.theta -= delta.x * rotateSpeed * 2;
        controlsRef.current.spherical.phi += delta.y * rotateSpeed * 2;
        controlsRef.current.spherical.phi = Math.max(0.1, Math.min(Math.PI - 0.1, controlsRef.current.spherical.phi));
      } else if (controlsRef.current.isPanning) {
        // Pan camera and target
        const panVector = new THREE.Vector3();
        const up = new THREE.Vector3(0, 1, 0);
        const right = new THREE.Vector3();
        right.crossVectors(camera.up, camera.getWorldDirection(new THREE.Vector3())).normalize();

        panVector.addScaledVector(right, -delta.x * panSpeed * 5);
        panVector.addScaledVector(up, delta.y * panSpeed * 5);

        controlsRef.current.target.add(panVector);
      }

      controlsRef.current.lastMouse = mouse;
    };

    const handleMouseUp = () => {
      if (!controlsRef.current) return;
      controlsRef.current.isRotating = false;
      controlsRef.current.isPanning = false;
    };

    const handleWheel = (event: WheelEvent) => {
      if (!enabled || !controlsRef.current) return;
      event.preventDefault();

      const delta = event.deltaY * 0.01 * zoomSpeed;
      controlsRef.current.spherical.radius += delta;
      controlsRef.current.spherical.radius = Math.max(minDistance, Math.min(maxDistance, controlsRef.current.spherical.radius));
    };

    const handleContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };

    gl.domElement.addEventListener('mousedown', handleMouseDown);
    gl.domElement.addEventListener('mousemove', handleMouseMove);
    gl.domElement.addEventListener('mouseup', handleMouseUp);
    gl.domElement.addEventListener('wheel', handleWheel);
    gl.domElement.addEventListener('contextmenu', handleContextMenu);

    return () => {
      gl.domElement.removeEventListener('mousedown', handleMouseDown);
      gl.domElement.removeEventListener('mousemove', handleMouseMove);
      gl.domElement.removeEventListener('mouseup', handleMouseUp);
      gl.domElement.removeEventListener('wheel', handleWheel);
      gl.domElement.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [camera, gl, enabled, rotateSpeed, zoomSpeed, panSpeed, minDistance, maxDistance, target]);

  useFrame(() => {
    if (!controlsRef.current) return;

    const offset = new THREE.Vector3();
    offset.setFromSpherical(controlsRef.current.spherical);
    camera.position.copy(controlsRef.current.target).add(offset);
    camera.lookAt(controlsRef.current.target);
  });

  return null;
};

