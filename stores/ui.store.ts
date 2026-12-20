'use client';
import { create } from 'zustand';

interface UIStore {
  mobileOpen: boolean;
  toggle: () => void;
  close: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  mobileOpen: false,
  toggle: () => set((s) => ({ mobileOpen: !s.mobileOpen })),
  close:  () => set({ mobileOpen: false }),
}));
