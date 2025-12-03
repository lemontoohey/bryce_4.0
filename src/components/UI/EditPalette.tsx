import React from 'react';
import { BryceSlider } from './BryceSlider';
import { BryceButton } from './BryceButton';
import { useBryceStore } from '../../store/useBryceStore';
import './EditPalette.css';

/**
 * EditPalette - Right sidebar for editing selected objects
 * Mimics the Bryce 4.0 Edit Palette
 */
export const EditPalette: React.FC = () => {
  const selectedObjectId = useBryceStore((state) => state.selectedObjectId);
  const sceneObjects = useBryceStore((state) => state.sceneObjects);
  const removeSceneObject = useBryceStore((state) => state.removeSceneObject);
  const updateSceneObject = useBryceStore((state) => state.updateSceneObject);
  const updateCameraSettings = useBryceStore((state) => state.updateCameraSettings);
  const cameraSettings = useBryceStore((state) => state.cameraSettings);

  const selectedObject = sceneObjects.find((obj) => obj.id === selectedObjectId);

  return (
    <div className="edit-palette">
      <div className="palette-header">
        <h3 className="palette-title">Edit</h3>
      </div>

      <div className="palette-content">
        {selectedObject ? (
          <>
            <div className="palette-section">
              <h4 className="palette-section-title">Transform</h4>
              <BryceSlider
                label="Position X"
                value={selectedObject.position[0]}
                min={-50}
                max={50}
                step={0.1}
                onChange={(value) => {
                  updateSceneObject(selectedObject.id, {
                    position: [value, selectedObject.position[1], selectedObject.position[2]],
                  });
                }}
              />
              <BryceSlider
                label="Position Y"
                value={selectedObject.position[1]}
                min={-50}
                max={50}
                step={0.1}
                onChange={(value) => {
                  updateSceneObject(selectedObject.id, {
                    position: [selectedObject.position[0], value, selectedObject.position[2]],
                  });
                }}
              />
              <BryceSlider
                label="Position Z"
                value={selectedObject.position[2]}
                min={-50}
                max={50}
                step={0.1}
                onChange={(value) => {
                  updateSceneObject(selectedObject.id, {
                    position: [selectedObject.position[0], selectedObject.position[1], value],
                  });
                }}
              />
            </div>

            <div className="palette-section">
              <h4 className="palette-section-title">Rotation</h4>
              <BryceSlider
                label="Rotate X"
                value={selectedObject.rotation[0]}
                min={-Math.PI}
                max={Math.PI}
                step={0.1}
                onChange={(value) => {
                  updateSceneObject(selectedObject.id, {
                    rotation: [value, selectedObject.rotation[1], selectedObject.rotation[2]],
                  });
                }}
              />
              <BryceSlider
                label="Rotate Y"
                value={selectedObject.rotation[1]}
                min={-Math.PI}
                max={Math.PI}
                step={0.1}
                onChange={(value) => {
                  updateSceneObject(selectedObject.id, {
                    rotation: [selectedObject.rotation[0], value, selectedObject.rotation[2]],
                  });
                }}
              />
              <BryceSlider
                label="Rotate Z"
                value={selectedObject.rotation[2]}
                min={-Math.PI}
                max={Math.PI}
                step={0.1}
                onChange={(value) => {
                  updateSceneObject(selectedObject.id, {
                    rotation: [selectedObject.rotation[0], selectedObject.rotation[1], value],
                  });
                }}
              />
            </div>

            <div className="palette-section">
              <BryceButton
                onClick={() => selectedObjectId && removeSceneObject(selectedObjectId)}
                variant="danger"
              >
                Delete Object
              </BryceButton>
            </div>
          </>
        ) : (
          <div className="palette-empty">
            <p className="palette-empty-text">No object selected</p>
            <p className="palette-empty-hint">Click an object in the viewport to edit</p>
          </div>
        )}

        <div className="palette-section">
          <h4 className="palette-section-title">Camera</h4>
          <BryceSlider
            label="FOV"
            value={cameraSettings.fov}
            min={10}
            max={120}
            step={1}
            onChange={(value) => updateCameraSettings({ fov: value })}
          />
        </div>
      </div>
    </div>
  );
};

