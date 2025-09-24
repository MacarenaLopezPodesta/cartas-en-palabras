import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Switch, StatusBar } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withRepeat,
  withTiming
} from 'react-native-reanimated';

import cartas from './cartas_en_palabras_completo.json';

export default function App() {
  const [carta, setCarta] = useState(null);
  const [barajando, setBarajando] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const offset1 = useSharedValue(0);
  const offset2 = useSharedValue(0);
  const offset3 = useSharedValue(0);
  const rotation = useSharedValue(0);

  // Colores para modo oscuro y claro
  const theme = isDarkMode ? {
    background: '#1E1E1E',
    card1: '#FFFFFF',
    card2: '#F3F3F3',
    card3: '#E0E0E0',
    text: '#000000',
    buttonBg: '#0A9396',
    buttonText: '#FFFFFF',
    toggleText: '#FFFFFF'
  } : {
    background: '#FFFFFF',
    card1: '#1E1E1E',
    card2: '#2D2D2D',
    card3: '#404040',
    text: '#FFFFFF',
    buttonBg: '#0A9396',
    buttonText: '#FFFFFF',
    toggleText: '#000000'
  };

  const estiloCarta = (offset, color) => useAnimatedStyle(() => ({
    transform: [
      { translateX: withSpring(offset.value) },
      { translateY: withSpring(Math.abs(offset.value) * 0.5) },
      { rotate: `${offset.value / 10}deg` }
    ],
    backgroundColor: color,
  }));

  const animarMezclar = () => {
    if (barajando) return;
    setBarajando(true);
    setCarta(null);

    const shuffleDuration = 1200;
    rotation.value = withRepeat(withTiming(360, { duration: 100 }), 4, false);

    const jumps = 6;
    const jumpDuration = shuffleDuration / jumps;
    for (let i = 0; i < jumps; i++) {
      setTimeout(() => {
        offset1.value = Math.random() * 80 - 40;
        offset2.value = Math.random() * 80 - 40;
        offset3.value = Math.random() * 80 - 40;
      }, i * jumpDuration);
    }

    setTimeout(() => {
      const idx = Math.floor(Math.random() * cartas.length);
      setCarta(cartas[idx]);
      offset1.value = withSpring(0, { damping: 20 });
      offset2.value = withSpring(0, { damping: 20 });
      offset3.value = withSpring(0, { damping: 20 });
      rotation.value = withSpring(0);
      setBarajando(false);
    }, shuffleDuration);
  };

  const c1 = estiloCarta(offset1, theme.card1);
  const c2 = estiloCarta(offset2, theme.card2);
  const c3 = estiloCarta(offset3, theme.card3);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={theme.background} />

      {/* Toggle para tema */}
      <View style={styles.themeToggle}>
        <Text style={[styles.toggleText, { color: theme.toggleText }]}>Modo Oscuro</Text>
        <Switch value={isDarkMode} onValueChange={() => setIsDarkMode(!isDarkMode)} trackColor={{ true: '#0A9396' }} />
      </View>

      <View style={styles.deck}>
        <Animated.View style={[styles.card, c3]} />
        <Animated.View style={[styles.card, c2]} />
        <Animated.View style={[styles.card, c1]}>
          {barajando ? (
            <Text style={[styles.shuffleText, { color: theme.text }]}>🃏</Text>
          ) : carta ? (
            <Text style={[styles.text, { color: theme.text }]}>{carta.text}</Text>
          ) : (
            <Text style={[styles.placeholder, { color: theme.text + '80' }]}>Toca "Mezclar" para empezar</Text>
          )}
        </Animated.View>
      </View>

      <Pressable style={[styles.button, { backgroundColor: theme.buttonBg }]} onPress={animarMezclar} disabled={barajando}>
        <Text style={styles.buttonText}>{barajando ? "Mezclando..." : "Mezclar"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 50 },
  themeToggle: { position: 'absolute', top: 50, right: 20, flexDirection: 'row', alignItems: 'center', zIndex: 1 },
  toggleText: { fontSize: 14, marginRight: 8 },
  deck: { width: 300, height: 400, justifyContent: 'center', alignItems: 'center' },
  card: { position: 'absolute', width: 280, height: 380, borderRadius: 20, justifyContent: 'center', alignItems: 'center', shadowOpacity: 0.3, shadowRadius: 8, elevation: 8 },
  text: { fontSize: 20, textAlign: 'center', padding: 24, lineHeight: 28, fontWeight: '500' },
  placeholder: { fontSize: 18, textAlign: 'center', padding: 24, fontStyle: 'italic' },
  button: { marginTop: 40, paddingHorizontal: 32, paddingVertical: 16, borderRadius: 12, minWidth: 200 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '600', textAlign: 'center' },
  shuffleText: { fontSize: 50 }
});
