import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../theme/colors";

type CategoryPillProps = {
  label: string;
  icon: string;
  background?: string;
};

export function CategoryPill({ label, icon, background }: CategoryPillProps) {
  return (
    <View style={[styles.container, background ? { backgroundColor: background } : null]}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceAlt,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
    marginRight: 8,
  },
  icon: {
    marginRight: 6,
  },
  label: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: "600",
  },
});
