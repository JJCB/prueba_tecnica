import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Button from '../../../../shared/components/Button';
import { COLORS } from '../../../../shared/constants/colors';
import { DISTRICTS, FAVORITE_TYPES } from '../../../../shared/constants/trainerOptions';
import { preferencesSchema } from '../../schemas/trainer.schemas';
import { TrainerPreferences } from '../../types/trainer.types';
import { Nullable } from '../../../../shared/types/common.types';

interface Props {
  defaultValues: Nullable<TrainerPreferences>;
  onBack: () => void;
  onSubmit: (data: TrainerPreferences) => void;
}

const PreferencesStep: React.FC<Props> = ({ defaultValues, onBack, onSubmit }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TrainerPreferences>({
    resolver: yupResolver(preferencesSchema),
    defaultValues: defaultValues ?? { district: undefined, favoriteType: undefined },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.stepTitle}>Paso 2: Preferencias</Text>

      <Text style={styles.label}>Distrito de origen</Text>
      <Controller
        control={control}
        name="district"
        render={({ field: { value, onChange } }) => (
          <View style={styles.chipsRow}>
            {DISTRICTS.map((d) => (
              <Pressable
                key={d}
                style={[styles.chip, value === d && styles.chipSelected]}
                onPress={() => onChange(d)}
              >
                <Text style={[styles.chipText, value === d && styles.chipTextSelected]}>{d}</Text>
              </Pressable>
            ))}
          </View>
        )}
      />
      {errors.district ? <Text style={styles.errorText}>{errors.district.message}</Text> : null}

      <Text style={styles.label}>Tipo de Pokémon favorito</Text>
      <Controller
        control={control}
        name="favoriteType"
        render={({ field: { value, onChange } }) => (
          <View style={styles.chipsRow}>
            {FAVORITE_TYPES.map((t) => (
              <Pressable
                key={t}
                style={[styles.chip, value === t && styles.chipSelected]}
                onPress={() => onChange(t)}
              >
                <Text style={[styles.chipText, value === t && styles.chipTextSelected]}>{t}</Text>
              </Pressable>
            ))}
          </View>
        )}
      />
      {errors.favoriteType ? (
        <Text style={styles.errorText}>{errors.favoriteType.message}</Text>
      ) : null}

      <View style={styles.buttonsRow}>
        <Button label="Atrás" onPress={onBack} variant="outline" style={styles.flexButton} />
        <Button
          label="Finalizar"
          onPress={handleSubmit(onSubmit)}
          style={styles.flexButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  stepTitle: { fontSize: 18, fontWeight: '700', marginBottom: 20, color: COLORS.textPrimary },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 10, marginTop: 8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: COLORS.white,
  },
  chipSelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 13, color: COLORS.textPrimary },
  chipTextSelected: { color: COLORS.white, fontWeight: '600' },
  errorText: { color: COLORS.error, fontSize: 12, marginBottom: 8 },
  buttonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, gap: 8 },
  flexButton: { flex: 1 },
});

export default PreferencesStep;
