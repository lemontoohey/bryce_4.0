import React from 'react';
import { useBryceStore } from '../../store/useBryceStore';
import * as THREE from 'three';

/**
 * SceneObjectRenderer - Renders all objects from the store
 * Handles different object types (primitives, terrain, lights, etc.)
 */
export const SceneObjectRenderer: React.FC = () => {
  const sceneObjects = useBryceStore((state) => state.sceneObjects);
  const selectedObjectId = useBryceStore((state) => state.selectedObjectId);
  const selectObject = useBryceStore((state) => state.selectObject);

  const handleObjectClick = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    selectObject(id);
  };

  const handleBackgroundClick = () => {
    selectObject(null);
  };

  const renderPrimitive = (obj: typeof sceneObjects[0]) => {
    const isSelected = selectedObjectId === obj.id;
    const primitiveType = obj.primitiveType || 'box';

    let geometry;
    switch (primitiveType) {
      case 'box':
        geometry = <boxGeometry args={[1, 1, 1]} />;
        break;
      case 'sphere':
        geometry = <sphereGeometry args={[0.5, 32, 32]} />;
        break;
      case 'cylinder':
        geometry = <cylinderGeometry args={[0.5, 0.5, 1, 32]} />;
        break;
      case 'plane':
        geometry = <planeGeometry args={[1, 1]} />;
        break;
      default:
        geometry = <boxGeometry args={[1, 1, 1]} />;
    }

    return (
      <group key={obj.id}>
        <mesh
          position={obj.position}
          rotation={obj.rotation}
          scale={obj.scale}
          onClick={(e) => handleObjectClick(obj.id, e)}
          castShadow
          receiveShadow
        >
          {geometry}
          <meshStandardMaterial
            color={isSelected ? '#00c8c8' : '#666666'}
            metalness={0.3}
            roughness={0.7}
            emissive={isSelected ? '#004444' : '#000000'}
            emissiveIntensity={isSelected ? 0.3 : 0}
          />
        </mesh>
        
        {/* Selection outline */}
        {isSelected && (
          <mesh
            position={obj.position}
            rotation={obj.rotation}
            scale={[obj.scale[0] * 1.05, obj.scale[1] * 1.05, obj.scale[2] * 1.05]}
          >
            {geometry}
            <meshBasicMaterial
              color="#00c8c8"
              transparent
              opacity={0.3}
              side={THREE.BackSide}
            />
          </mesh>
        )}
      </group>
    );
  };

  return (
    <>
      {/* Clickable background to deselect */}
      <mesh onClick={handleBackgroundClick} position={[0, -1000, 0]}>
        <planeGeometry args={[10000, 10000]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {sceneObjects.map((obj) => {
        if (obj.type === 'primitive') {
          return renderPrimitive(obj);
        }
        return null;
      })}
    </>
  );
};

