import { create } from 'zustand';

interface ExplorerState {
  selectedId: string;
  explode: number;
  xray: boolean;
  isolateSelected: boolean;
  autoRotate: boolean;
  cameraResetKey: number;
  setSelected: (id: string) => void;
  setExplode: (value: number) => void;
  setXray: (value: boolean) => void;
  setIsolateSelected: (value: boolean) => void;
  setAutoRotate: (value: boolean) => void;
  resetCamera: () => void;
}

export const useExplorerStore = create<ExplorerState>((set) => ({
  selectedId: 'package',
  explode: 0,
  xray: false,
  isolateSelected: false,
  autoRotate: false,
  cameraResetKey: 0,
  setSelected: (selectedId) => set({ selectedId }),
  setExplode: (value) => set({ explode: Math.min(1, Math.max(0, value)) }),
  setXray: (xray) => set({ xray }),
  setIsolateSelected: (isolateSelected) => set({ isolateSelected }),
  setAutoRotate: (autoRotate) => set({ autoRotate }),
  resetCamera: () => set((state) => ({ cameraResetKey: state.cameraResetKey + 1 })),
}));
