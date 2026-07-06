import React from "react";
import { View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import PersonalDataStep from "./steps/PersonalDataStep";
import PreferencesStep from "./steps/PreferencesStep";
import { useTrainerWizard } from "../hooks/useTrainerWizard";
import { COLORS } from "../../../shared/constants/colors";
import {
  TrainerScreens,
  TrainerStackParamList,
} from "../../../navigation/types";
import { stepTrainer } from "../types/trainer.types";

type Navigation = NativeStackNavigationProp<
  TrainerStackParamList,
  TrainerScreens.TrainerForm
>;

const TrainerFormScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();

  const {
    step,
    personalData,
    submitPersonalData,
    submitPreferences,
    goToPersonalStep,
  } = useTrainerWizard(() =>
    navigation.navigate(TrainerScreens.TrainerSummary as const),
  );

  return (
    <View style={styles.container}>
      {step === stepTrainer.PERSONAL ? (
        <PersonalDataStep
          defaultValues={personalData}
          onNext={submitPersonalData}
        />
      ) : (
        <PreferencesStep
          defaultValues={null}
          onBack={goToPersonalStep}
          onSubmit={submitPreferences}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
});

export default TrainerFormScreen;
