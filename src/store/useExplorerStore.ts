import { create } from 'zustand';

interface ExplorerState {
  selectedId: string;
  explode: number;
  setSelected: (id: string) => void;
  setExplode: (value: number) => void;
}

export const useExplorerStore = create<ExplorerState>((set) => ({
  selectedId: 'package',
  explode: 0,
  setSelected: (selectedId) => set({ selectedId }),
  setExplode: (explode) => set({ explode }),
}));