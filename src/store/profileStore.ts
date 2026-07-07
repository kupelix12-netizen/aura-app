import { create } from 'zustand';

export interface UserProfile {
  name: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM veya "Bilinmiyor"
  birthPlace: string;
  gender: string;
  currentStatus?: string; // İş değişikliği durumu vb. için
  partnerInfo?: { // İkili uyum için
    birthDate: string;
    birthTime: string;
    gender: string;
  };
}

interface ProfileState {
  profile: UserProfile | null;
  setProfile: (profile: Partial<UserProfile>) => void;
  clearProfile: () => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  setProfile: (updates) => set((state) => ({ 
    profile: { ...state.profile, ...updates } as UserProfile 
  })),
  clearProfile: () => set({ profile: null }),
}));
