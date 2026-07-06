import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { usePokemonDetail } from "../hooks/usePokemonDetail";
import Loading from "../../../shared/components/Loading";
import ErrorView from "../../../shared/components/ErrorView";
import Card from "../../../shared/components/Card";
import { COLORS, POKEMON_TYPE_COLORS } from "../../../shared/constants/colors";
import {
  capitalize,
  formatHeight,
  formatPokedexNumber,
  formatStatName,
  formatWeight,
} from "../../../shared/utils/formatters";
import { PokedexScreens, PokedexStackParamList } from "../../../navigation/types";

type Props = NativeStackScreenProps<PokedexStackParamList, PokedexScreens.PokemonDetail>;

const PokemonDetailScreen: React.FC<Props> = ({ route }) => {
  const { name, url } = route.params;
  const { data, isLoading, isError, error, refetch } = usePokemonDetail(
    url ?? name,
  );

  if (isLoading) {
    return <Loading message="Cargando detalle..." />;
  }

  if (isError || !data) {
    return (
      <ErrorView
        message={
          (error as Error)?.message ??
          "No se pudo cargar el detalle del Pokémon"
        }
        onRetry={refetch}
      />
    );
  }

  const artwork =
    data.sprites.other?.["official-artwork"]?.front_default ??
    data.sprites.front_default;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: artwork }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.name}>{capitalize(data.name)}</Text>
      <Text style={styles.id}>{formatPokedexNumber(data.id)}</Text>

      <View style={styles.typesRow}>
        {data.types.map((t) => (
          <View
            key={t.slot}
            style={[
              styles.typeBadge,
              { backgroundColor: POKEMON_TYPE_COLORS[t.type.name] ?? "#999" },
            ]}
          >
            <Text style={styles.typeText}>{t.type.name}</Text>
          </View>
        ))}
      </View>

      <Card style={styles.measuresCard}>
        <View style={styles.measureItem}>
          <Text style={styles.measureLabel}>Altura</Text>
          <Text style={styles.measureValue}>{formatHeight(data.height)}</Text>
        </View>
        <View style={styles.measureDivider} />
        <View style={styles.measureItem}>
          <Text style={styles.measureLabel}>Peso</Text>
          <Text style={styles.measureValue}>{formatWeight(data.weight)}</Text>
        </View>
      </Card>

      <Card style={styles.statsCard}>
        <Text style={styles.sectionTitle}>Estadísticas base</Text>
        {data.stats.map((stat) => (
          <View key={stat.stat.name} style={styles.statRow}>
            <Text style={styles.statName}>
              {formatStatName(stat.stat.name)}
            </Text>
            <View style={styles.statBarBackground}>
              <View
                style={[
                  styles.statBarFill,
                  { width: `${Math.min(stat.base_stat, 150) / 1.5}%` },
                ]}
              />
            </View>
            <Text style={styles.statValue}>{stat.base_stat}</Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  image: { width: 200, height: 200 },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginTop: 8,
  },
  id: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 12 },
  typesRow: { flexDirection: "row", marginBottom: 16 },
  typeBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    marginHorizontal: 4,
  },
  typeText: {
    color: COLORS.white,
    fontWeight: "600",
    textTransform: "capitalize",
    fontSize: 13,
  },
  measuresCard: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  measureItem: { alignItems: "center" },
  measureLabel: { fontSize: 12, color: COLORS.textSecondary, marginBottom: 4 },
  measureValue: { fontSize: 16, fontWeight: "700", color: COLORS.textPrimary },
  measureDivider: { width: 1, backgroundColor: COLORS.divider },
  statsCard: { width: "100%" },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
    color: COLORS.textPrimary,
  },
  statRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  statName: {
    width: 100,
    fontSize: 12,
    textTransform: "capitalize",
    color: COLORS.textSecondary,
  },
  statBarBackground: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.divider,
    borderRadius: 4,
    marginHorizontal: 8,
    overflow: "hidden",
  },
  statBarFill: { height: 8, backgroundColor: COLORS.primary, borderRadius: 4 },
  statValue: {
    width: 30,
    fontSize: 12,
    textAlign: "right",
    color: COLORS.textPrimary,
    fontWeight: "600",
  },
});

export default PokemonDetailScreen;
