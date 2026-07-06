import { httpClient } from "../../../shared/services/httpClient";
import { PokemonDetail, PokemonListResponse } from "../types/pokemon.types";

export const getPokemonList = async (
  limit: number,
  offset: number,
): Promise<PokemonListResponse> => {
  const { data } = await httpClient.get<PokemonListResponse>("/pokemon", {
    params: { limit, offset },
  });
  return data;
};

export const getPokemonDetail = async (
  nameOrUrl: string,
): Promise<PokemonDetail> => {
  const url = nameOrUrl.startsWith("http")
    ? nameOrUrl
    : `/pokemon/${nameOrUrl}`;
  const { data } = await httpClient.get<PokemonDetail>(url);
  return data;
};
