import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Input from "../../../../shared/components/Input";
import Button from "../../../../shared/components/Button";
import { COLORS } from "../../../../shared/constants/colors";
import { personalDataSchema } from "../../schemas/trainer.schemas";
import { TrainerPersonalData } from "../../types/trainer.types";
import { Nullable } from "../../../../shared/types/common.types";

interface Props {
  defaultValues: Nullable<TrainerPersonalData>;
  onNext: (data: TrainerPersonalData) => void;
}

const PersonalDataStep: React.FC<Props> = ({ defaultValues, onNext }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TrainerPersonalData>({
    resolver: yupResolver(personalDataSchema),
    defaultValues: defaultValues ?? { fullName: "", age: undefined, email: "" },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.stepTitle}>Paso 1: Datos Personales</Text>
      <Controller
        control={control}
        name="fullName"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input
            label="Nombre completo"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Ej. Ash Ketchum"
            error={errors.fullName?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="age"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input
            label="Edad"
            value={value !== undefined ? String(value) : ""}
            onChangeText={(text) => {
              const onlyNumbers = text.replace(/[^0-9]/g, "");
              onChange(onlyNumbers ? Number(onlyNumbers) : undefined);
            }}
            onBlur={onBlur}
            placeholder="Ej. 16"
            keyboardType="numeric"
            error={errors.age?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field: { value, onChange, onBlur } }) => (
          <Input
            label="Email"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Ej. ash@pokemon.com"
            keyboardType="email-address"
            error={errors.email?.message}
          />
        )}
      />

      <Button
        label="Siguiente"
        onPress={handleSubmit(onNext)}
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  stepTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 20,
    color: COLORS.textPrimary,
  },
  button: { marginTop: 12 },
});

export default PersonalDataStep;
