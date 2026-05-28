import React, { useState, useEffect, useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { Audio, AVPlaybackStatus } from 'expo-av';

interface Props {
  audioUrl: string;
}

type PlayerState = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export default function AudioPlayer({ audioUrl }: Props) {
  const soundRef = useRef<Audio.Sound | null>(null);
  const [state, setState] = useState<PlayerState>('idle');

  useEffect(() => {
    Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
    return () => {
      soundRef.current?.unloadAsync();
    };
  }, []);

  async function handlePress() {
    if (state === 'playing') {
      await soundRef.current?.pauseAsync();
      setState('paused');
      return;
    }

    if (state === 'paused') {
      await soundRef.current?.playAsync();
      setState('playing');
      return;
    }

    setState('loading');
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }

      const { sound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true },
        (status: AVPlaybackStatus) => {
          if (status.isLoaded && status.didJustFinish) {
            setState('idle');
            soundRef.current?.unloadAsync();
            soundRef.current = null;
          }
        }
      );

      soundRef.current = sound;
      setState('playing');
    } catch {
      setState('error');
    }
  }

  const label = {
    idle: 'Listen to this poem',
    loading: 'Loading...',
    playing: 'Pause',
    paused: 'Resume',
    error: 'Playback error — tap to retry',
  }[state];

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, state === 'error' && styles.buttonError]}
        onPress={handlePress}
        disabled={state === 'loading'}
        activeOpacity={0.8}
      >
        {state === 'loading' ? (
          <ActivityIndicator color="#1a1a2e" />
        ) : (
          <Text style={styles.label}>{label}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 32,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#e8d5b7',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 30,
    minWidth: 200,
    alignItems: 'center',
  },
  buttonError: {
    backgroundColor: '#f4c2c2',
  },
  label: {
    color: '#1a1a2e',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
