import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

interface CharacterRowProps {
  name: string;
  filmTitles: string[];
  onPress: () => void;
}

export function CharacterRow({ name, filmTitles, onPress }: CharacterRowProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
      <ThemedView type="backgroundElement" style={styles.row}>
        <ThemedText type="default">{name}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.films}>
          {filmTitles.length > 0 ? filmTitles.join(' · ') : '—'}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    gap: Spacing.one,
    marginBottom: 1,
  },
  films: {
    lineHeight: 18,
  },
  pressed: {
    opacity: 0.6,
  },
});
