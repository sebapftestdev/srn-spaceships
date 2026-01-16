import * as React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "@/navigation/RootNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

export function SpaceshipDetailScreen({ route }: Props) {
  const { spaceship } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{spaceship.name}</Text>
      <Text style={styles.faction}>{spaceship.faction}</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Descripción</Text>
        <Text style={styles.description}>{spaceship.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  title: { fontSize: 22, fontWeight: "800" },
  faction: { color: "#666" },
  card: {
    marginTop: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#ddd",
    backgroundColor: "white",
  },
  sectionTitle: { fontSize: 14, fontWeight: "700", marginBottom: 8 },
  description: { fontSize: 15, lineHeight: 21 },
});
