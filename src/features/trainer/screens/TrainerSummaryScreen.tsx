import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import TrainerCard from "../components/TrainerCard";
import Button from "../../../shared/components/Button";
import { useTrainerStore } from "../store/trainerStore";
import { COLORS } from "../../../shared/constants/colors";
import {
  TrainerStackParamList,
  TrainerScreens,
} from "../../../navigation/types";

type Navigation = NativeStackNavigationProp<
  TrainerStackParamList,
  TrainerScreens.TrainerSummary
>;

const TrainerSummaryScreen: React.FC = () => {
  const navigation = useNavigation<Navigation>();

  const profile = useTrainerStore((s) => s.profile);
  const resetTrainer = useTrainerStore((s) => s.resetTrainer);

  if (!profile) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>
          Aún no has registrado tu carnet de entrenador.
        </Text>
        <Button
          label="Registrar ahora"
          onPress={() => navigation.navigate(TrainerScreens.TrainerForm)}
        />
      </View>
    );
  }

  const handleEditAgain = () => {
    resetTrainer();
    navigation.navigate(TrainerScreens.TrainerForm);
  };

  return (
    <View style={styles.container}>
      <TrainerCard profile={profile} />
      <Button
        label="Registrar de nuevo"
        onPress={handleEditAgain}
        variant="outline"
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.background,
    justifyContent: "center",
  },
  button: { marginTop: 24 },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: 16,
  },
});

export default TrainerSummaryScreen;
