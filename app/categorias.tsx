import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CategoriasScreen() {
  const router = useRouter();

  const categorias = [
    { id: "icebreaker", nombre: "Icebreaker", desc: "Livianas y divertidas para romper el hielo." },
    { id: "perspectiva", nombre: "Perspectiva", desc: "Reflexivas pero accesibles." },
    { id: "profundo", nombre: "Profundo", desc: "Más íntimas y emocionales." },
    { id: "creativo", nombre: "Creativo", desc: "Dinámicas, tipo juego." },
    { id: "picante", nombre: "Picante", desc: "Preguntas sexuales y más serias 🔥" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Elegí tu mazo</Text>
      {categorias.map(cat => (
        <Pressable 
          key={cat.id} 
          style={styles.card} 
          onPress={() => router.push({ pathname: "/cartas", params: { deckId: cat.id } })}
        >
          <Text style={styles.nombre}>{cat.nombre}</Text>
          <Text style={styles.desc}>{cat.desc}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  card: { 
    width: "100%", 
    backgroundColor: "#0A9396", 
    padding: 20, 
    borderRadius: 12, 
    marginBottom: 12 
  },
  nombre: { fontSize: 20, fontWeight: "600", color: "#fff" },
  desc: { fontSize: 14, color: "#e0e0e0", marginTop: 4 }
});
