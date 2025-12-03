import React from 'react';
import { BryceButton } from './BryceButton';
import { useBryceStore } from '../../store/useBryceStore';
import './CreatePalette.css';

/**
 * CreatePalette - Left sidebar for creating new objects
 * Mimics the Bryce 4.0 Create Palette
 */
export const CreatePalette: React.FC = () => {
  const addSceneObject = useBryceStore((state) => state.addSceneObject);

  const createPrimitive = (type: 'box' | 'sphere' | 'cylinder' | 'plane') => {
    const id = `primitive-${Date.now()}`;
    addSceneObject({
      id,
      type: 'primitive',
      primitiveType: type,
      position: [0, 2, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
    });
  };

  return (
    <div className="create-palette">
      <div className="palette-header">
        <h3 className="palette-title">Create</h3>
      </div>
      
      <div className="palette-content">
        <div className="palette-section">
          <h4 className="palette-section-title">Primitives</h4>
          <div className="palette-buttons">
            <BryceButton onClick={() => createPrimitive('box')} variant="secondary">
              Box
            </BryceButton>
            <BryceButton onClick={() => createPrimitive('sphere')} variant="secondary">
              Sphere
            </BryceButton>
            <BryceButton onClick={() => createPrimitive('cylinder')} variant="secondary">
              Cylinder
            </BryceButton>
            <BryceButton onClick={() => createPrimitive('plane')} variant="secondary">
              Plane
            </BryceButton>
          </div>
        </div>

        <div className="palette-section">
          <h4 className="palette-section-title">Terrain</h4>
          <div className="palette-buttons">
            <BryceButton onClick={() => {}} variant="secondary">
              New Terrain
            </BryceButton>
            <BryceButton onClick={() => {}} variant="secondary">
              Load Heightmap
            </BryceButton>
          </div>
        </div>

        <div className="palette-section">
          <h4 className="palette-section-title">Lights</h4>
          <div className="palette-buttons">
            <BryceButton onClick={() => {}} variant="secondary">
              Sun
            </BryceButton>
            <BryceButton onClick={() => {}} variant="secondary">
              Point Light
            </BryceButton>
          </div>
        </div>
      </div>
    </div>
  );
};

