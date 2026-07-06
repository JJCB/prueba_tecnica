import { useQuery } from "@tanstack/react-query";
import { getPokemonDetail } from "../api/pokemonApi";

export const usePokemonDetail = (nameOrUrl: string) => {
  return useQuery({
    queryKey: ["pokemon-detail", nameOrUrl],
    queryFn: () => getPokemonDetail(nameOrUrl),
    enabled: Boolean(nameOrUrl),
  });
};
