import { useInfiniteQuery } from '@tanstack/react-query';
import { getPokemonList } from '../api/pokemonApi';
import { PokemonListItem } from '../types/pokemon.types';

const PAGE_SIZE = 20;

export const usePokemonList = () => {
  const query = useInfiniteQuery({
    queryKey: ['pokemon-list'],
    queryFn: ({ pageParam = 0 }) => getPokemonList(PAGE_SIZE, pageParam),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.next ? allPages.length * PAGE_SIZE : undefined,
    initialPageParam: 0,
  });

  const pokemonItems: PokemonListItem[] = query.data?.pages.flatMap((page) => page.results) ?? [];

  return { ...query, pokemonItems };
};
