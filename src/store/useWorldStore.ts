import { create } from 'zustand';

interface WorldState {
  /** 0..1 progress through the whole horizontal world. */
  progress: number;
  /** Index of the scene currently framed by the camera. */
  activeScene: number;
  /** Whether the command-palette assistant is open. */
  assistantOpen: boolean;
  /** Set once the boot sequence has finished. */
  booted: boolean;
  /** True when the user prefers reduced motion. */
  reducedMotion: boolean;
  /** Normalized pointer position (-1..1) for mouse parallax. */
  pointer: { x: number; y: number };

  setProgress: (p: number) => void;
  setPointer: (x: number, y: number) => void;
  setActiveScene: (i: number) => void;
  setAssistant: (open: boolean) => void;
  toggleAssistant: () => void;
  setBooted: (b: boolean) => void;
  setReducedMotion: (r: boolean) => void;
  /** Imperative jump to a scene; wired by the world component. */
  scrollToScene: (index: number) => void;
  registerScrollToScene: (fn: (index: number) => void) => void;
}

export const useWorldStore = create<WorldState>((set) => ({
  progress: 0,
  activeScene: 0,
  assistantOpen: false,
  booted: false,
  reducedMotion: false,
  pointer: { x: 0, y: 0 },

  setProgress: (p) => set({ progress: p }),
  setPointer: (x, y) => set({ pointer: { x, y } }),
  setActiveScene: (i) => set({ activeScene: i }),
  setAssistant: (open) => set({ assistantOpen: open }),
  toggleAssistant: () => set((s) => ({ assistantOpen: !s.assistantOpen })),
  setBooted: (b) => set({ booted: b }),
  setReducedMotion: (r) => set({ reducedMotion: r }),

  scrollToScene: () => {},
  registerScrollToScene: (fn) => set({ scrollToScene: fn }),
}));
