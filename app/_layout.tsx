import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <ImageBackground
        source={require('../assets/images/partial-react-logo.png')}
        style={styles.bg}
        imageStyle={{ opacity: 0.03, resizeMode: 'cover' }}
      >
        <View style={styles.overlay}>
          <Slot />
          <StatusBar style="auto" />
        </View>
      </ImageBackground>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(2,6,20,0.7)' },
});
