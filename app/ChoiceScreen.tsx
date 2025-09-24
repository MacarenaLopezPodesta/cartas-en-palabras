// app/choice.tsx
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

const OPTIONS = [
  { id: "icebreaker", label: "Icebreaker → livianas y divertidas" },
  { id: "perspectiva", label: "Perspectiva → reflexivas" },
  { id: "profundo", label: "Profundo → íntimas y emocionales" },
  { id: "creativo", label: "Creativo → dinámicas tipo juego" },
  { id: "picante", label: "Picante → 🔥 sexual" },
];

export default function ChoiceScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Elegí tus mazos 🎴
      </Text>

      {OPTIONS.map((opt) => (
        <TouchableOpacity
          key={opt.id}
          onPress={() => toggle(opt.id)}
          style={{
            marginVertical: 8,
            padding: 15,
            borderRadius: 10,
            backgroundColor: selected.includes(opt.id) ? "#0A9396" : "#ccc",
          }}
        >
          <Text style={{ color: "white" }}>{opt.label}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        onPress={() => router.push({ pathname: "/cartas", params: { decks: selected.join(",") } })}
        style={{
          marginTop: 20,
          padding: 15,
          borderRadius: 10,
          backgroundColor: "#005F73",
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Comenzar</Text>
      </TouchableOpacity>
    </View>
  );
}
