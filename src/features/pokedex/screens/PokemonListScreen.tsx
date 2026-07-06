import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { usePokemonList } from "../hooks/usePokemonList";
import PokemonCard from "../components/PokemonCard";
import Loading from "../../../shared/components/Loading";
import ErrorView from "../../../shared/components/ErrorView";
import { COLORS } from "../../../shared/constants/colors";
import { PokedexStackParamList } from "../../../navigation/types";
import { PokemonListItem } from "../types/pokemon.types";

import { PokedexScreens } from "../../../navigation/types";
type Props = NativeStackScreenProps<
  PokedexStackParamList,
  PokedexScreens.PokemonList
>;

const PokemonListScreen: React.FC<Props> = ({ navigation }) => {
  const {
    pokemonItems,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = usePokemonList();

  if (isLoading) {
    return <Loading message="Cargando Pokédex..." />;
  }

  if (isError) {
    return (
      <ErrorView
        message={
          (error as Error)?.message ?? "Ocurrió un error al cargar los Pokémon"
        }
        onRetry={refetch}
      />
    );
  }

  const renderItem = ({ item }: { item: PokemonListItem }) => (
    <PokemonCard
      pokemon={item}
      onPress={() =>
        navigation.navigate(PokedexScreens.PokemonDetail, {
          name: item.name,
          url: item.url,
        })
      }
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemonItems}
        keyExtractor={(item) => item.name}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        onEndReached={() => {
          if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.5}
        refreshing={isRefetching}
        onRefresh={refetch}
        ListFooterComponent={
          isFetchingNextPage ? <Loading message="Cargando más..." /> : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  listContent: { padding: 8 },
});

export default PokemonListScreen;
