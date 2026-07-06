export enum TrainerScreens {
  TrainerForm = "TrainerForm",
  TrainerSummary = "TrainerSummary",
}

export enum PokedexScreens {
  PokemonList = "PokemonList",
  PokemonDetail = "PokemonDetail",
}

export type PokedexStackParamList = {
  [PokedexScreens.PokemonList]: undefined;
  [PokedexScreens.PokemonDetail]: { name: string; url: string };
};

export type TrainerStackParamList = {
  [TrainerScreens.TrainerForm]: undefined;
  [TrainerScreens.TrainerSummary]: undefined;
};

export type RootTabParamList = {
  PokedexTab: undefined;
  TrainerTab: undefined;
};
