import * as React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Spaceship } from "@/types/Spaceship";

type Props = {
  item: Spaceship;
  onPress: () => void;
};

export function SpaceshipItem({ item, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.row} accessibilityRole="button">
      <View style={styles.left}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.faction}>{item.faction}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
  },
  left: { gap: 4 },
  name: { fontSize: 16, fontWeight: "600" },
  faction: { fontSize: 13, color: "#666" },
});
