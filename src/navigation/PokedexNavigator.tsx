import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PokemonListScreen, PokemonDetailScreen } from "../features/pokedex";
import { PokedexScreens, PokedexStackParamList } from "./types";

const Stack = createNativeStackNavigator<PokedexStackParamList>();

const PokedexNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName={PokedexScreens.PokemonList}>
      <Stack.Screen
        name={PokedexScreens.PokemonList}
        component={PokemonListScreen}
        options={{ title: "Pokédex" }}
      />
      <Stack.Screen
        name={PokedexScreens.PokemonDetail}
        component={PokemonDetailScreen}
        options={({ route }) => ({
          title:
            route.params.name.charAt(0).toUpperCase() +
            route.params.name.slice(1),
        })}
      />
    </Stack.Navigator>
  );
};

export default PokedexNavigator;
