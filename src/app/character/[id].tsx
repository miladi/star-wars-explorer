import { ActivityIndicator, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Stack } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useCharacterDetail } from '@/hooks/use-character-detail';

export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { character, homeworldName, loading, error } = useCharacterDetail(id);

  if (loading) {
    return (
      <ThemedView style={styles.centered}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  if (error || !character) {
    return (
      <ThemedView style={styles.centered}>
        <ThemedText themeColor="textSecondary">{error ?? 'Character not found.'}</ThemedText>
      </ThemedView>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: character.name }} />
      <ScrollView>
        <ThemedView style={styles.container}>
          <ThemedText type="subtitle" style={styles.name}>
            {character.name}
          </ThemedText>

          <ThemedView style={styles.fields}>
            <Field label="Gender" value={character.gender} />
            <Field label="Birth year" value={character.birth_year} />
            <Field label="Height" value={character.height !== 'unknown' ? `${character.height} cm` : 'Unknown'} />
            <Field
              label="Homeworld"
              value={homeworldName}
              loading={homeworldName === null}
            />
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </>
  );
}

interface FieldProps {
  label: string;
  value: string | null;
  loading?: boolean;
}

function Field({ label, value, loading = false }: FieldProps) {
  return (
    <ThemedView style={styles.field}>
      <ThemedText type="small" themeColor="textSecondary" style={styles.label}>
        {label}
      </ThemedText>
      {loading ? (
        <ActivityIndicator size="small" style={styles.inlineSpinner} />
      ) : (
        <ThemedText type="default">{value ?? '—'}</ThemedText>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    padding: Spacing.three,
    gap: Spacing.four,
  },
  name: {
    marginTop: Spacing.two,
  },
  fields: {
    gap: Spacing.three,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  label: {
    width: 90,
  },
  inlineSpinner: {
    alignSelf: 'flex-start',
  },
});
