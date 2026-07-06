import { useState } from "react";
import { useTrainerStore } from "../store/trainerStore";
import {
  TrainerPersonalData,
  TrainerPreferences,
} from "../types/trainer.types";

import { stepTrainer } from "../types/trainer.types";

type WizardStep = stepTrainer.PERSONAL | stepTrainer.PREFERENCES;

export const useTrainerWizard = (onComplete: () => void) => {
  const [step, setStep] = useState<WizardStep>(stepTrainer.PERSONAL);
  const setStorePersonalData = useTrainerStore((s) => s.setPersonalData);
  const setStorePreferences = useTrainerStore((s) => s.setPreferences);
  const completeProfile = useTrainerStore((s) => s.completeProfile);
  const personalData = useTrainerStore((s) => s.personalData);

  const submitPersonalData = (data: TrainerPersonalData) => {
    setStorePersonalData(data);
    setStep(stepTrainer.PREFERENCES);
  };

  const submitPreferences = (data: TrainerPreferences) => {
    setStorePreferences(data);
    completeProfile();
    onComplete();
    setStep(stepTrainer.PERSONAL);
  };

  const goToPersonalStep = () => {
    setStep(stepTrainer.PERSONAL);
  };

  return {
    step,
    personalData,
    submitPersonalData,
    submitPreferences,
    goToPersonalStep,
  };
};
