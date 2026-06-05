import { ActivityIndicator, FlatList, Pressable, StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { CharacterRow } from '@/components/character-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useCharacters } from '@/hooks/use-characters';
import { useTheme } from '@/hooks/use-theme';
import { CharacterListItem } from '@/types/swapi';

export default function CharacterListScreen() {
  const { characters, loading, loadingMore, error, search, setSearch, loadMore, hasMore, retry } =
    useCharacters();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  function handlePress(item: CharacterListItem): void {
    router.push({ pathname: '/character/[id]', params: { id: item.id } });
  }

  if (loading) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText themeColor="textSecondary">{error}</ThemedText>
        <Pressable onPress={retry} style={styles.retryButton}>
          <ThemedText type="small">Try again</ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedView type="backgroundElement" style={styles.searchBar}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search characters..."
          placeholderTextColor={theme.textSecondary}
          returnKeyType="search"
          clearButtonMode="while-editing"
          style={[styles.input, { color: theme.text }]}
        />
      </ThemedView>

      <FlatList
        data={characters}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CharacterRow
            name={item.name}
            filmTitles={item.filmTitles}
            onPress={() => handlePress(item)}
          />
        )}
        ListEmptyComponent={
          <ThemedView style={styles.emptyState}>
            <ThemedText themeColor="textSecondary">No characters found.</ThemedText>
          </ThemedView>
        }
        ListFooterComponent={
          loadingMore ? (
            <ThemedView style={styles.footer}>
              <ActivityIndicator />
            </ThemedView>
          ) : hasMore ? (
            <Pressable onPress={loadMore} style={({ pressed }) => pressed && styles.pressed}>
              <ThemedView style={styles.footer}>
                <ThemedText type="small" themeColor="textSecondary">
                  Load more
                </ThemedText>
              </ThemedView>
            </Pressable>
          ) : null
        }
        contentContainerStyle={{ paddingBottom: insets.bottom + Spacing.three }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  searchBar: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  input: {
    fontSize: 16,
    paddingVertical: Spacing.two,
  },
  emptyState: {
    paddingTop: Spacing.five,
    alignItems: 'center',
  },
  footer: {
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
  retryButton: {
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  pressed: {
    opacity: 0.6,
  },
});
