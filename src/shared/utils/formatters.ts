export const capitalize = (text: string): string =>
  text.length ? text.charAt(0).toUpperCase() + text.slice(1) : text;

export const getIdFromUrl = (url: string): string => {
  const segments = url.split("/").filter(Boolean);
  return segments[segments.length - 1];
};

export const getPokemonArtworkUrl = (id: string | number): string =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

export const formatStatName = (name: string): string => name.replace(/-/g, " ");

export const formatHeight = (decimetres: number): string =>
  `${(decimetres / 10).toFixed(1)} m`;

export const formatWeight = (hectograms: number): string =>
  `${(hectograms / 10).toFixed(1)} kg`;

export const formatPokedexNumber = (id: number): string =>
  `#${String(id).padStart(3, "0")}`;
