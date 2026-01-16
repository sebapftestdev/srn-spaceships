import * as React from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSpaceships } from "@/hooks/useSpaceships";
import { filterByFaction } from "@/utils/filterByFaction";
import { SpaceshipItem } from "@/components/SpaceshipItem";
import { FactionFilter } from "@/components/FactionFilter";
import type { RootStackParamList } from "@/navigation/RootNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "List">;

export function SpaceshipsListScreen({ navigation }: Props) {
  const { status, data, error, reload } = useSpaceships();
  const [faction, setFaction] = React.useState<string>("ALL");

  const factions = React.useMemo(() => {
    const set = new Set<string>();
    data.forEach((s) => set.add(s.faction));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [data]);

  const filtered = React.useMemo(() => filterByFaction(data, faction), [data, faction]);

  if (status === "loading" || status === "idle") {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={styles.helper}>Cargando catálogo...</Text>
      </View>
    );
  }

  if (status === "error") {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Error de red</Text>
        <Text style={styles.helper}>{error}</Text>
        <Text style={styles.link} onPress={() => void reload()}>
          Reintentar
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FactionFilter factions={factions} value={faction} onChange={setFaction} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <SpaceshipItem
            item={item}
            onPress={() => navigation.navigate("Detail", { spaceship: item })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.helper}>Sin resultados para esa facción.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10, padding: 16 },
  helper: { color: "#666", textAlign: "center" },
  errorTitle: { fontSize: 16, fontWeight: "700" },
  link: { marginTop: 10, color: "#0a66c2", fontWeight: "600" },
  empty: { padding: 16 },
});
