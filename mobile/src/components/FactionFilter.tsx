import * as React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

type Props = {
  factions: string[];
  value: string;
  onChange: (value: string) => void;
};

export function FactionFilter({ factions, value, onChange }: Props) {
  const options = React.useMemo(() => ["ALL", ...factions], [factions]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Filtrar por facción</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
        {options.map((opt) => {
          const active = opt === value;
          return (
            <Pressable
              key={opt}
              onPress={() => onChange(opt)}
              style={[styles.pill, active && styles.pillActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <Text style={[styles.pillText, active && styles.pillTextActive]}>
                {opt}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 8 },
  label: { fontSize: 12, color: "#666", marginBottom: 8 },
  pills: { gap: 8, paddingRight: 14 },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "white",
  },
  pillActive: {
    borderColor: "#111",
    backgroundColor: "#111",
  },
  pillText: { fontSize: 13, color: "#111" },
  pillTextActive: { color: "white" },
});
