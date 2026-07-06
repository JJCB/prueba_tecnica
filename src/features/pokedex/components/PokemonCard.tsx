import React from 'react';
import { Pressable, Image, Text, StyleSheet } from 'react-native';
import Card from '../../../shared/components/Card';
import { COLORS } from '../../../shared/constants/colors';
import { capitalize, getIdFromUrl, getPokemonArtworkUrl } from '../../../shared/utils/formatters';
import { PokemonListItem } from '../types/pokemon.types';

interface PokemonCardProps {
  pokemon: PokemonListItem;
  onPress: () => void;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onPress }) => {
  const id = getIdFromUrl(pokemon.url);
  const imageUrl = getPokemonArtworkUrl(id);

  return (
    <Pressable
      style={({ pressed }) => [styles.wrapper, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Card style={styles.card}>
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
        <Text style={styles.name}>{capitalize(pokemon.name)}</Text>
      </Card>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrapper: { flex: 1, margin: 6 },
  pressed: { opacity: 0.7 },
  card: { alignItems: 'center' },
  image: { width: 80, height: 80 },
  name: { marginTop: 8, fontSize: 14, fontWeight: '600', color: COLORS.textPrimary },
});

export default PokemonCard;
