import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { PoemOfTheDay } from '../services/api';
import AudioPlayer from './AudioPlayer';

interface Props {
  poem: PoemOfTheDay;
}

export default function PoemCard({ poem }: Props) {
  const formattedDate = new Date(poem.date + 'T00:00:00').toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.date}>{formattedDate}</Text>

      <View style={styles.divider} />

      <Text style={styles.title}>{poem.title}</Text>
      <Text style={styles.author}>{poem.author}</Text>

      <View style={styles.lines}>
        {poem.lines.map((line, index) => (
          <Text
            key={index}
            style={[styles.line, line === '' && styles.stanzaBreak]}
          >
            {line === '' ? ' ' : line}
          </Text>
        ))}
      </View>

      {poem.audioUrl && <AudioPlayer audioUrl={poem.audioUrl} />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 28,
    paddingTop: 60,
    paddingBottom: 60,
  },
  date: {
    color: '#a89070',
    fontSize: 13,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#3a3a5c',
    marginBottom: 24,
  },
  title: {
    color: '#f0e6d3',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 6,
    lineHeight: 34,
  },
  author: {
    color: '#a89070',
    fontSize: 15,
    fontStyle: 'italic',
    marginBottom: 32,
  },
  lines: {
    gap: 2,
  },
  line: {
    color: '#d4c4a8',
    fontSize: 16,
    lineHeight: 26,
    fontFamily: 'serif',
  },
  stanzaBreak: {
    marginBottom: 8,
  },
});
