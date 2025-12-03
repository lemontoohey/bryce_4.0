import { create } from 'zustand';

export interface SceneObject {
  id: string;
  type: 'terrain' | 'primitive' | 'light' | 'camera';
  primitiveType?: 'box' | 'sphere' | 'cylinder' | 'plane';
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

interface CameraSettings {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

interface BryceState {
  // Scene state
  sceneObjects: SceneObject[];
  selectedObjectId: string | null;
  cameraSettings: CameraSettings;
  
  // UI state
  isPlaying: boolean;
  
  // Actions
  addSceneObject: (object: SceneObject) => void;
  removeSceneObject: (id: string) => void;
  updateSceneObject: (id: string, updates: Partial<SceneObject>) => void;
  selectObject: (id: string | null) => void;
  updateCameraSettings: (settings: Partial<CameraSettings>) => void;
  togglePlay: () => void;
}

export const useBryceStore = create<BryceState>((set) => ({
  // Initial state
  sceneObjects: [],
  selectedObjectId: null,
  cameraSettings: {
    position: [0, 5, 10],
    target: [0, 0, 0],
    fov: 50,
  },
  isPlaying: false,

  // Actions
  addSceneObject: (object) =>
    set((state) => ({
      sceneObjects: [...state.sceneObjects, object],
    })),

  removeSceneObject: (id) =>
    set((state) => ({
      sceneObjects: state.sceneObjects.filter((obj) => obj.id !== id),
      selectedObjectId:
        state.selectedObjectId === id ? null : state.selectedObjectId,
    })),

  updateSceneObject: (id, updates) =>
    set((state) => ({
      sceneObjects: state.sceneObjects.map((obj) =>
        obj.id === id ? { ...obj, ...updates } : obj
      ),
    })),

  selectObject: (id) =>
    set({
      selectedObjectId: id,
    }),

  updateCameraSettings: (settings) =>
    set((state) => ({
      cameraSettings: { ...state.cameraSettings, ...settings },
    })),

  togglePlay: () =>
    set((state) => ({
      isPlaying: !state.isPlaying,
    })),
}));

