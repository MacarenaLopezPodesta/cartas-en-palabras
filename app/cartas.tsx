import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from "react-native";
import Animated, { FadeInUp, FadeOutDown } from "react-native-reanimated";
import data from "../cartas_en_palabras_completo.json";

type Carta = { id: string; deckId: string; text: string };
const ALL: Carta[] = Array.isArray(data) ? (data as Carta[]) : [];

const categoryColors: Record<string, string> = {
  icebreaker: "#FFD700",
  perspectiva: "#00CED1",
  profundo: "#9370DB",
  creativo: "#FF8C00",
  picante: "#FF1744",
};

export default function CartasScreen() {
  const { deckId, deck, decks } = useLocalSearchParams<{
    deckId?: string | string[];
    deck?: string | string[];
    decks?: string | string[]; // coma-separado
  }>();

  const darkMode = useColorScheme() === "dark";
  const [current, setCurrent] = useState<Carta | null>(null);

  // Normalizar params → array de ids
  const selectedDecks: string[] = useMemo(() => {
    const pickOne = (v?: string | string[]) =>
      Array.isArray(v) ? v[0] : v;

    const single = pickOne(deckId) ?? pickOne(deck);
    const multi = pickOne(decks);

    if (multi) {
      return multi.split(",").map(s => s.trim()).filter(Boolean);
    }
    if (single) return [single.trim()];
    return []; // sin filtro
  }, [deckId, deck, decks]);

  // Filtrar por los mazos elegidos (si no hay selección, usa ALL)
  const cartasFiltradas = useMemo(() => {
    if (!selectedDecks.length) return ALL;
    return ALL.filter(c => selectedDecks.includes(c.deckId));
  }, [selectedDecks]);

  const mezclar = () => {
    if (cartasFiltradas.length === 0) {
      setCurrent(null);
      return;
    }
    const random = cartasFiltradas[Math.floor(Math.random() * cartasFiltradas.length)];
    setCurrent(random);
  };

  return (
    <LinearGradient
      colors={darkMode ? ["#0f0c29", "#302b63", "#24243e"] : ["#e0eafc", "#cfdef3"]}
      style={styles.container}
    >
      {/* Cabecera con info del filtro */}
      <View style={{ marginBottom: 16, alignItems: "center" }}>
        
        {selectedDecks.length > 0 && cartasFiltradas.length === 0 && (
          <Text style={{ color: "#ff5a5f", marginTop: 6 }}>
            No hay cartas para ese filtro.
          </Text>
        )}
      </View>

      {current ? (
        <Animated.View
          key={current.id}
          entering={FadeInUp}
          exiting={FadeOutDown}
          style={[styles.card, { borderColor: categoryColors[current.deckId] || "#666" }]}
        >
          <Text style={[styles.category, { color: categoryColors[current.deckId] || "#fff" }]}>
            {current.deckId.toUpperCase()}
          </Text>
          <Text style={styles.cardText}>{current.text}</Text>
        </Animated.View>
      ) : (
        <Text style={styles.startText}>
          {cartasFiltradas.length === 0
            ? "No hay cartas para mostrar con este filtro."
            : "🔀 Tocá el botón para empezar"}
        </Text>
      )}

      <TouchableOpacity style={styles.fab} onPress={mezclar}>
        <Text style={styles.fabText}>🔀</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  card: {
    width: "85%",
    minHeight: 220,
    borderRadius: 20,
    padding: 24,
    backgroundColor: "#1E1E1E",
    borderWidth: 2,
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: { fontSize: 20, color: "#fff", textAlign: "center", fontWeight: "500", marginTop: 8 },
  category: { fontSize: 14, fontWeight: "bold", marginBottom: 10, letterSpacing: 1 },
  startText: { fontSize: 18, color: "#000000ff", marginBottom: 40, textAlign: "center" },
  fab: {
    marginTop: 40,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#6a11cb",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  fabText: { fontSize: 26, color: "#fff" },
});
