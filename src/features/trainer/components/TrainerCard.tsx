import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Card from '../../../shared/components/Card';
import { COLORS } from '../../../shared/constants/colors';
import { TrainerProfile } from '../types/trainer.types';

interface TrainerCardProps {
  profile: TrainerProfile;
}

const TrainerCard: React.FC<TrainerCardProps> = ({ profile }) => (
  <Card style={styles.card}>
    <Image
      source={{
        uri: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      }}
      style={styles.avatar}
      resizeMode="contain"
    />
    <Text style={styles.title}>Carnet de Entrenador</Text>

    <InfoRow label="Nombre" value={profile.fullName} />
    <InfoRow label="Edad" value={String(profile.age)} />
    <InfoRow label="Email" value={profile.email} />
    <InfoRow label="Distrito" value={profile.district} />
    <InfoRow label="Tipo favorito" value={profile.favoriteType} last />
  </Card>
);

const InfoRow: React.FC<{ label: string; value: string; last?: boolean }> = ({
  label,
  value,
  last,
}) => (
  <View style={[styles.row, last && styles.rowLast]}>
    <Text style={styles.rowLabel}>{label}:</Text>
    <Text style={styles.rowValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: { alignItems: 'center', padding: 24 },
  avatar: { width: 90, height: 90, marginBottom: 8 },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.primary, marginBottom: 16 },
  row: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    paddingBottom: 6,
  },
  rowLast: { borderBottomWidth: 0, marginBottom: 0 },
  rowLabel: { fontSize: 14, color: COLORS.textSecondary, fontWeight: '600' },
  rowValue: { fontSize: 14, color: COLORS.textPrimary },
});

export default TrainerCard;
