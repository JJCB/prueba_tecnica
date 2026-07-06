import { create } from "zustand";
import {
  TrainerPersonalData,
  TrainerPreferences,
  TrainerProfile,
} from "../types/trainer.types";
import { Nullable } from "../../../shared/types/common.types";

interface TrainerState {
  personalData: Nullable<TrainerPersonalData>;
  preferences: Nullable<TrainerPreferences>;
  profile: Nullable<TrainerProfile>;
  setPersonalData: (data: TrainerPersonalData) => void;
  setPreferences: (data: TrainerPreferences) => void;
  completeProfile: () => void;
  resetTrainer: () => void;
}

export const useTrainerStore = create<TrainerState>((set, get) => ({
  personalData: null,
  preferences: null,
  profile: null,

  setPersonalData: (data) => set({ personalData: data }),

  setPreferences: (data) => set({ preferences: data }),

  completeProfile: () => {
    const { personalData, preferences } = get();
    if (personalData && preferences) {
      set({
        profile: { ...personalData, ...preferences },
        personalData: null,
        preferences: null,
      });
    }
  },

  resetTrainer: () =>
    set({ personalData: null, preferences: null, profile: null }),
}));
