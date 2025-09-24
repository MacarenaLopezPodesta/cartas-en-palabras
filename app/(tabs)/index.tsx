import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function IndexScreen() {
  const router = useRouter();

  const decks = [
    { id: "icebreaker", title: "Icebreaker", desc: "Livianas y divertidas", colors: ["#0187fcff", "#033437ff"], icon: "❄️" },
    { id: "perspectiva", title: "Perspectiva", desc: "Reflexivas", colors: ["#5abc79ff", "#035344ff"], icon: "💭" },
    { id: "profundo", title: "Profundo", desc: "Intimas y emocionales.", colors: ["#667eea", "#764ba2"], icon: "❤️" },
    { id: "creativo", title: "Creativo", desc: "Dinámicas, tipo juego.", colors: ["#f7971e", "#b1b403ff"], icon: "🎨" },
    { id: "picante", title: "Picante", desc: "", colors: ["#f953c6", "#b91d73"], icon: "🔥" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Elegí tu mazo</Text>
      {decks.map((deck) => (
        <TouchableOpacity
          key={deck.id}
          style={styles.cardWrapper}
          onPress={() => router.push(`/cartas?deck=${deck.id}`)}
        >
          <LinearGradient
            colors={deck.colors as [string, string]} // 👈 evitar error de TS
            style={styles.card}
          >
            <Text style={styles.icon}>{deck.icon}</Text>
            <Text style={styles.cardTitle}>{deck.title}</Text>
            <Text style={styles.cardDesc}>{deck.desc}</Text>
          </LinearGradient>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
  title: {
    fontSize: 30,
    textAlign: "center",
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 40,
  },
  cardWrapper: {
    width: "40%",
    marginBottom: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  card: {
    borderRadius: 20,
    padding: 14,
    fontSize: 24,
    alignItems: "flex-start",
  },
  icon: {
    fontSize: 24,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffffff",
  },
  cardDesc: {
    fontSize: 14,
    color: "#ffffffff",
    marginTop: 2,
  },
});
