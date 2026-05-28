import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text, StyleSheet, RefreshControl, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchPoemOfTheDay, PoemOfTheDay } from '../services/api';
import PoemCard from '../components/PoemCard';

type LoadState =
  | { status: 'loading' }
  | { status: 'success'; poem: PoemOfTheDay }
  | { status: 'error'; message: string };

export default function HomeScreen() {
  const [loadState, setLoadState] = useState<LoadState>({ status: 'loading' });
  const [refreshing, setRefreshing] = useState(false);

  async function load() {
    try {
      const poem = await fetchPoemOfTheDay();
      setLoadState({ status: 'success', poem });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong';
      setLoadState({ status: 'error', message });
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onRefresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  if (loadState.status === 'loading') {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#e8d5b7" />
        <Text style={styles.loadingText}>Finding today's poem…</Text>
      </SafeAreaView>
    );
  }

  if (loadState.status === 'error') {
    return (
      <SafeAreaView style={styles.centered}>
        <ScrollView
          contentContainerStyle={styles.centered}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#e8d5b7" />
          }
        >
          <Text style={styles.errorIcon}>✦</Text>
          <Text style={styles.errorText}>{loadState.message}</Text>
          <Text style={styles.errorHint}>Pull down to try again</Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <PoemCard
        poem={loadState.poem}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  centered: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loadingText: {
    color: '#a89070',
    marginTop: 16,
    fontSize: 15,
    fontStyle: 'italic',
  },
  errorIcon: {
    color: '#a89070',
    fontSize: 32,
    marginBottom: 16,
  },
  errorText: {
    color: '#f0e6d3',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 8,
  },
  errorHint: {
    color: '#a89070',
    fontSize: 13,
    fontStyle: 'italic',
  },
});
