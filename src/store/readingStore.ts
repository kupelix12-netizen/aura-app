import { create } from 'zustand';

interface ReadingState {
  currentReading: {
    title: string;
    text: string;
    audioUrl?: string;
    persona: string;
    date: string;
  } | null;
  setReading: (reading: ReadingState['currentReading']) => void;
  clearReading: () => void;
}

export const useReadingStore = create<ReadingState>((set) => ({
  currentReading: null,
  setReading: (reading) => set({ currentReading: reading }),
  clearReading: () => set({ currentReading: null }),
}));
